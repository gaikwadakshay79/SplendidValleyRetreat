import { useEffect, useRef, useState } from 'react';
import { Picture } from '@/components/common/Picture';
import { direction, loadViewScene, MESH_STRIDE, POINT_STRIDE, type ViewScene } from './viewScene';

const PROJECT = `
uniform vec3 eye; uniform float yaw; uniform vec2 focal; uniform vec2 shift;
vec4 project(vec3 p, out float bearing) {
  vec3 d = p - eye;
  float s = sin(yaw), k = cos(yaw);
  vec2 q = vec2(k * d.x - s * d.z, s * d.x + k * d.z);
  bearing = atan(q.x, q.y);
  return vec4(q.x * focal.x + shift.x * q.y, d.y * focal.y + shift.y * q.y, 0.0, q.y);
}`;

const SHEET_VERTEX = `
attribute vec3 p; attribute vec2 uv; attribute float sky;
${PROJECT}
varying vec2 t; varying float s; varying float b;
void main() { t = uv; s = sky; gl_Position = project(p, b); }`;

const SHEET_FRAGMENT = `
precision mediump float;
uniform sampler2D picture; uniform vec3 paper; uniform vec3 gold; uniform float sweep;
varying vec2 t; varying float s; varying float b;
void main() {
  vec3 c = texture2D(picture, t).rgb;
  float l = dot(c, vec3(0.3, 0.55, 0.15));
  // Sky seen between leaves, which the depth map is too coarse to mark.
  float gap = smoothstep(0.01, 0.06, c.b - c.r) * smoothstep(0.42, 0.56, l) * step(t.y, 0.4);
  // Late light: the greens deepen, pale things stay cream, the sky sinks into the page.
  c = mix(vec3(l), c, 0.9) * vec3(0.94, 0.97, 0.86);
  c = mix(c * c * 1.1, c, 0.66) * 1.08;
  c = mix(c, paper + c * 0.26, max(smoothstep(0.2, 1.0, s), gap));
  c += gold * exp(-abs(b - sweep) * 11.0) * 0.12 * (1.0 - s);
  gl_FragColor = vec4(c, 1.0);
}`;

const POINT_VERTEX = `
attribute vec3 p; uniform float px; uniform float sweep;
${PROJECT}
varying float a;
void main() {
  float b;
  gl_Position = project(p, b);
  gl_PointSize = px;
  a = exp(-abs(b - sweep) * 13.0);
}`;

const POINT_FRAGMENT = `
precision mediump float; uniform vec3 hi; varying float a;
void main() {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  gl_FragColor = vec4(hi, 1.0) * a * 0.75;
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

function compile(gl: WebGLRenderingContext, vertex: string, fragment: string): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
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

const SWEEP_SECONDS = 8;
/** The ridge of the right-hand small cottage, where the callout's leader ends. */
const RIDGE = { azimuth: -37.9, elevation: -13.4, metres: 35 } as const;

/**
 * The home hero's scene: one of the retreat's own 360° views, bent to its
 * estimated depth, so near and far move apart as the view drifts, as the pointer
 * moves and as the page scrolls. A band of light scans it as points. It stops off
 * screen, holds one still frame under reduced motion, and without WebGL shows a
 * photograph.
 */
export function ViewCloud({ callout }: { callout?: { label: string; figure: string; unit: string } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const calloutRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
    const sheet = gl ? compile(gl, SHEET_VERTEX, SHEET_FRAGMENT) : null;
    const dots = gl ? compile(gl, POINT_VERTEX, POINT_FRAGMENT) : null;
    if (!gl || !sheet || !dots) {
      setFailed(true);
      return;
    }

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    let stop = () => {};

    const start = ({ picture, vertices, triangles, points }: ViewScene) => {
      const vertexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
      const indexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triangles, gl.STATIC_DRAW);
      const pointBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);

      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const locate = (program: WebGLProgram) => {
        const at = (name: string) => gl.getUniformLocation(program, name);
        return { eye: at('eye'), yaw: at('yaw'), focal: at('focal'), shift: at('shift'), sweep: at('sweep'), px: at('px') };
      };
      const sheetAt = locate(sheet);
      const dotsAt = locate(dots);
      gl.useProgram(sheet);
      gl.uniform3fv(gl.getUniformLocation(sheet, 'paper'), readColour('--color-paper'));
      gl.uniform3fv(gl.getUniformLocation(sheet, 'gold'), readColour('--color-accent'));
      gl.useProgram(dots);
      gl.uniform3fv(gl.getUniformLocation(dots, 'hi'), readColour('--point-hi'));

      const attribute = (program: WebGLProgram, name: string, size: number, stride: number, offset: number) => {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4);
      };
      const [rx, ry, rz] = direction(RIDGE.azimuth, RIDGE.elevation);
      let frame = 0;
      let visible = true;
      let pointerX = 0;
      let pointerY = 0;
      let easedX = 0;
      let easedY = 0;
      let started = 0;

      const draw = (now: number) => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (!width || !height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
          gl.viewport(0, 0, canvas.width, canvas.height);
        }
        if (!started) started = now;
        const seconds = (now - started) / 1000;
        const aspect = width / height;
        const wide = aspect > 1.15;
        // On a wide screen the cottages sit right of the words; on a phone they are centred.
        const focalY = wide ? 1.85 : 1.75;
        const focalX = focalY / aspect;
        const shiftX = wide ? 0.2 : 0;
        const shiftY = wide ? 0.4 : 0.5;
        const yaw = ((wide ? -53 : -40) * Math.PI) / 180;
        easedX += (pointerX - easedX) * 0.045;
        easedY += (pointerY - easedY) * 0.045;
        const scrolled = Math.min(1, window.scrollY / height);
        // The eye moves a few metres; the cottages are 35 away and the hills hundreds.
        const along = still ? 0 : Math.sin(seconds * 0.22) * 0.9 + easedX * 1.5;
        const eyeY = still ? 0 : Math.sin(seconds * 0.17) * 0.4 - easedY * 0.7 + scrolled * 2.2;
        const eyeX = Math.cos(yaw) * along;
        const eyeZ = -Math.sin(yaw) * along;
        const phase = still ? 0.62 : (seconds / SWEEP_SECONDS) % 1;

        const sweep = -1.3 + phase * phase * (3 - 2 * phase) * 2.8;
        const set = (where: ReturnType<typeof locate>) => {
          gl.uniform3f(where.eye, eyeX, eyeY, eyeZ);
          gl.uniform1f(where.yaw, yaw);
          gl.uniform2f(where.focal, focalX, focalY);
          gl.uniform2f(where.shift, shiftX, shiftY);
          gl.uniform1f(where.sweep, sweep);
        };
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.useProgram(sheet);
        set(sheetAt);
        gl.disable(gl.BLEND);
        gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
        attribute(sheet, 'p', 3, MESH_STRIDE, 0);
        attribute(sheet, 'uv', 2, MESH_STRIDE, 3);
        attribute(sheet, 'sky', 1, MESH_STRIDE, 5);
        gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);

        gl.useProgram(dots);
        set(dotsAt);
        gl.uniform1f(dotsAt.px, dpr * 1.6);
        gl.enable(gl.BLEND);
        gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
        attribute(dots, 'p', 3, POINT_STRIDE, 0);
        gl.drawArrays(gl.POINTS, 0, points.length / POINT_STRIDE);

        const pin = calloutRef.current;
        if (pin) {
          const dx = rx * RIDGE.metres - eyeX;
          const dy = ry * RIDGE.metres - eyeY;
          const dz = rz * RIDGE.metres - eyeZ;
          const x = Math.cos(yaw) * dx - Math.sin(yaw) * dz;
          const z = Math.sin(yaw) * dx + Math.cos(yaw) * dz;
          const sx = ((x * focalX) / z + shiftX + 1) * 0.5 * width;
          const sy = (1 - ((dy * focalY) / z + shiftY)) * 0.5 * height;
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
        if (event.pointerType !== 'mouse') return;
        pointerX = (event.clientX / window.innerWidth) * 2 - 1;
        pointerY = (event.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener('pointermove', onPointer, { passive: true });
      canvas.dataset.ready = 'true';
      wake();

      stop = () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', onPointer);
        watcher.disconnect();
        resize.disconnect();
        gl.deleteBuffer(vertexBuffer);
        gl.deleteBuffer(indexBuffer);
        gl.deleteBuffer(pointBuffer);
        gl.deleteTexture(texture);
      };
    };

    loadViewScene()
      .then((scene) => {
        if (!cancelled) start(scene);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      stop();
      gl.deleteProgram(sheet);
      gl.deleteProgram(dots);
    };
  }, []);

  if (failed) {
    return (
      <div className="cloud cloud--photo" aria-hidden="true">
        <Picture media="small-cottage" sizes="100vw" alt="" priority />
      </div>
    );
  }

  return (
    <div className="cloud">
      {/* The same cottages as a still photograph: seen at once, and kept while the scene loads or under reduced data. */}
      <Picture media="small-cottage" sizes="(min-width: 60rem) 70vw, 100vw" alt="" priority className="cloud__still" />
      <canvas
        ref={canvasRef}
        className="cloud__canvas"
        role="img"
        aria-label="The retreat from the air: two A-frame cottages on the slope, the café and duplexes above them, and forested hills"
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
