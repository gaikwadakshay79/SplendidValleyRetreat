import { useEffect, useRef, useState } from 'react';
import { Picture } from '@/components/common/Picture';
import { buildValley, CABIN, EYE, heightAt, STRIDE } from './valleyScene';

const VERTEX = `
attribute vec3 p; attribute float tone; attribute float gold;
uniform vec2 shift; uniform vec2 focal; uniform float yaw; uniform float px; uniform float sweep;
uniform vec3 lo; uniform vec3 mid; uniform vec3 hi; uniform vec3 lamp;
varying vec4 c;
void main() {
  vec3 d = p - vec3(${EYE.x.toFixed(1)}, ${EYE.y.toFixed(1)}, ${EYE.z.toFixed(1)});
  float pivot = 52.0;
  float s = sin(yaw), k = cos(yaw);
  d.xz = vec2(k * d.x + s * (d.z - pivot), -s * d.x + k * (d.z - pivot) + pivot);
  float z = max(d.z, 0.1);
  gl_Position = vec4(d.x * focal.x / z + shift.x, d.y * focal.y / z + shift.y, 0.0, 1.0);
  gl_PointSize = clamp(px * (gold > 0.5 ? 42.0 : 36.0) / z, px * 1.25, px * 2.4);
  vec3 ground = tone < 0.5 ? mix(lo, mid, tone * 2.0) : mix(mid, hi, tone * 2.0 - 1.0);
  float lit = exp(-abs(atan(d.x, z) - sweep) * 14.0);
  ground = mix(ground, hi, lit * 0.75);
  float far = 1.0 - smoothstep(160.0, 520.0, z) * 0.35;
  float nearFade = smoothstep(8.0, 22.0, z);
  c = vec4(mix(ground, lamp, gold), mix(0.9 * far, 0.95, gold) * nearFade);
}`;

const FRAGMENT = `
precision mediump float; varying vec4 c;
void main() {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  gl_FragColor = vec4(c.rgb * c.a, c.a);
}`;

/** Resolves a CSS colour token to 0..1 RGB, whatever colour space it is written in. */
function readColour(name: string): [number, number, number] {
  const probe = document.createElement('canvas');
  probe.width = 1;
  probe.height = 1;
  const context = probe.getContext('2d');
  if (!context) return [1, 1, 1];
  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  context.fillRect(0, 0, 1, 1);
  const [r = 255, g = 255, b = 255] = context.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

function compile(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

const SWEEP_SECONDS = 7;

/**
 * The home hero's scene. It sways a few degrees, follows the pointer slightly,
 * and a band of light crosses it every few seconds. It stops off screen, holds
 * one still frame under reduced motion, and without WebGL shows a photograph.
 */
export function ValleyCloud({ callout }: { callout?: { label: string; figure: string; unit: string } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const calloutRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
    const program = gl ? compile(gl) : null;
    if (!gl || !program) {
      setFailed(true);
      return;
    }

    const data = buildValley();
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.useProgram(program);
    const bytes = STRIDE * 4;
    for (const [name, size, offset] of [
      ['p', 3, 0],
      ['tone', 1, 12],
      ['gold', 1, 16],
    ] as const) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, bytes, offset);
    }
    const at = (name: string) => gl.getUniformLocation(program, name);
    for (const [uniform, token] of [
      ['lo', '--point-lo'],
      ['mid', '--point-mid'],
      ['hi', '--point-hi'],
      ['lamp', '--color-accent'],
    ] as const) {
      gl.uniform3fv(at(uniform), readColour(token));
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const uniforms = { shift: at('shift'), focal: at('focal'), yaw: at('yaw'), px: at('px'), sweep: at('sweep') };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cabinTop = heightAt(CABIN.x, CABIN.z) + 10;
    let frame = 0;
    let visible = true;
    let pointer = 0;
    let eased = 0;
    let started = 0;

    const draw = (now: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      if (!started) started = now;
      const seconds = (now - started) / 1000;
      const wide = width / height > 1.15;
      const aspect = width / height;
      const focalY = wide ? 1.95 : 1.5;
      const focalX = focalY / aspect;
      // On a wide screen the scene sits right of the words; on a phone it is centred on the cabin.
      const shiftX = wide ? 0.2 : -0.32 * focalX;
      const shiftY = wide ? 0.06 : 0.3;
      eased += (pointer - eased) * 0.05;
      const yaw = still ? 0.02 : Math.sin(seconds * 0.13) * 0.045 + eased * 0.05;
      const phase = still ? 0.62 : (seconds / SWEEP_SECONDS) % 1;
      const s = phase * phase * (3 - 2 * phase);

      gl.uniform2f(uniforms.shift, shiftX, shiftY);
      gl.uniform2f(uniforms.focal, focalX, focalY);
      gl.uniform1f(uniforms.yaw, yaw);
      gl.uniform1f(uniforms.px, dpr * Math.min(1.25, Math.max(0.85, height / 760)));
      gl.uniform1f(uniforms.sweep, -1.2 + s * 2.6);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, data.length / STRIDE);

      const pin = calloutRef.current;
      if (pin) {
        const dx = CABIN.x - EYE.x;
        const dz = CABIN.z - 6.6 - EYE.z - 52;
        const x = Math.cos(yaw) * dx + Math.sin(yaw) * dz;
        const z = -Math.sin(yaw) * dx + Math.cos(yaw) * dz + 52;
        const sx = ((x * focalX) / z + shiftX + 1) * 0.5 * width;
        const sy = (1 - (((cabinTop - EYE.y) * focalY) / z + shiftY)) * 0.5 * height;
        pin.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
        pin.style.opacity = '1';
      }
    };

    const loop = (now: number) => {
      draw(now);
      frame = visible && !still ? window.requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (!frame) frame = window.requestAnimationFrame(loop);
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) wake();
    });
    watcher.observe(canvas);
    const resize = new ResizeObserver(wake);
    resize.observe(canvas);
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') pointer = (event.clientX / window.innerWidth) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    wake();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      watcher.disconnect();
      resize.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  if (failed) {
    return (
      <div className="cloud cloud--photo" aria-hidden="true">
        <Picture media="valley" sizes="100vw" alt="" priority />
      </div>
    );
  }

  return (
    <div className="cloud">
      <canvas
        ref={canvasRef}
        className="cloud__canvas"
        role="img"
        aria-label="A valley drawn in points: hills and water at sunset, and a lit cabin above a stepped path"
      />
      {callout ? (
        <div ref={calloutRef} className="callout" aria-hidden="true">
          <div className="callout__box">
            <span className="label">{callout.label}</span>
            <span className="callout__figure num">
              {callout.figure} <span className="u">{callout.unit}</span>
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
