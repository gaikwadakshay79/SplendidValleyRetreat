import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Picture } from '@/components/common/Picture';
import { AZ, direction, loadViewScene, MESH_STRIDE, POINT_STRIDE, type ViewScene } from './viewScene';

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
attribute vec3 p; attribute vec2 uv;
${PROJECT}
varying vec2 t; varying float b;
void main() { t = uv; gl_Position = project(p, b); }`;

const SHEET_FRAGMENT = `
precision mediump float;
uniform sampler2D picture; uniform vec3 paper; uniform vec3 gold; uniform float sweep;
varying vec2 t; varying float b;
void main() {
  vec4 texel = texture2D(picture, t);
  vec3 c = texel.rgb;
  // The picture's alpha is a pixel-sharp sky matte (scripts/hero-view.py): 1 is land, 0.5 is sky.
  float sky = clamp((1.0 - texel.a) * 2.008, 0.0, 1.0);
  float l = dot(c, vec3(0.3, 0.55, 0.15));
  // Late light: the greens deepen, pale things stay cream, the sky sinks into the page.
  c = mix(vec3(l), c, 0.9) * vec3(0.94, 0.97, 0.86);
  c = mix(c * c * 1.1, c, 0.66) * 1.08;
  c = mix(c, paper + c * 0.26, sky);
  c += gold * exp(-abs(b - sweep) * 11.0) * 0.12 * (1.0 - sky);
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
/** Degrees kept clear of the slice's edges, for the widening of the frame above and below the horizon. */
const MARGIN = 5;
const RAD = Math.PI / 180;
const clamp = (value: number) => Math.max(-1, Math.min(1, value));
/** The ridge of the right-hand small cottage, where the callout's leader ends. */
const RIDGE = { azimuth: -37.9, elevation: -13.4 } as const;

/**
 * The home hero's scene: a 150° slice of one of the retreat's own 360° views.
 * The camera stays where the drone was and only turns, as in the tour, so the
 * photograph is never pulled out of shape. It looks slowly left and right, never
 * up or down, and follows the mouse, a sideways drag on a phone and the
 * phone's tilt where the browser allows it without asking. It never turns past
 * the slice's edges. A band of light scans it as points. It stops off screen,
 * holds one still frame under reduced motion or when the visitor pauses it,
 * and without WebGL shows a photograph.
 */
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export function ViewCloud({ callout }: { callout?: { label: string; figure: string; unit: string } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const calloutRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  // Read by the draw loop, which runs outside React.
  const stillRef = useRef(paused || reduced);
  const wakeRef = useRef(() => {});

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    stillRef.current = paused || reduced;
    wakeRef.current();
  }, [paused, reduced]);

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
      // Straight alpha: the matte is read as a number, not as transparency.
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const locate = (program: WebGLProgram) => {
        const at = (name: string) => gl.getUniformLocation(program, name);
        return { eye: at('eye'), yaw: at('yaw'), focal: at('focal'), shift: at('shift'), sweep: at('sweep'), px: at('px') };
      };
      const sheetAt = locate(sheet);
      const dotsAt = locate(dots);
      // The colours follow the theme: they are read again whenever it switches.
      const paint = () => {
        gl.useProgram(sheet);
        gl.uniform3fv(gl.getUniformLocation(sheet, 'paper'), readColour('--color-paper'));
        gl.uniform3fv(gl.getUniformLocation(sheet, 'gold'), readColour('--color-accent'));
        gl.useProgram(dots);
        gl.uniform3fv(gl.getUniformLocation(dots, 'hi'), readColour('--point-hi'));
      };
      paint();

      const attribute = (program: WebGLProgram, name: string, size: number, stride: number, offset: number) => {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4);
      };
      const [rx, ry, rz] = direction(RIDGE.azimuth, RIDGE.elevation);
      let frame = 0;
      let visible = true;
      const hero = canvas.closest<HTMLElement>('.stage-hero') ?? canvas;
      // Each input is -1..1, left to right; they add up and ease together. The view only turns sideways.
      const input = { mouseX: 0, dragX: 0, tiltX: 0 };
      let easedX = 0;
      let started = 0;
      let last = 0;
      /** Where the cottages' ridge lands on screen, before the lens shift. */
      const project = (yaw: number, focalX: number, focalY: number) => {
        const x = Math.cos(yaw) * rx - Math.sin(yaw) * rz;
        const z = Math.sin(yaw) * rx + Math.cos(yaw) * rz;
        return [(x * focalX) / z, (ry * focalY) / z] as const;
      };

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
        // Eased by time, not by frame, so a 120 Hz screen moves like a 60 Hz one.
        const step = Math.min(0.1, last ? (now - last) / 1000 : 0);
        last = now;
        const ease = 1 - Math.exp(-step * 3);
        const aspect = width / height;
        const wide = aspect > 1.15;
        // On a wide screen the cottages sit right of the words; on a phone they are centred.
        const focalY = wide ? 1.85 : 1.75;
        const focalX = focalY / aspect;
        const shiftX = wide ? 0.2 : 0;
        const shiftY = wide ? 0.4 : 0.5;
        const home = (wide ? -53 : -40) * RAD;
        // The bearings at the screen's left and right edges, measured from where the camera faces.
        const left = Math.atan((-1 - shiftX) / focalX);
        const right = Math.atan((1 - shiftX) / focalX);
        // How far it may turn each way before an edge of the slice comes into view.
        const lowest = (AZ[0] + MARGIN) * RAD - left;
        const highest = (AZ[1] - MARGIN) * RAD - right;
        // A gentle look round: about a tenth of what the screen shows, less on a narrow phone.
        const reach = (right - left) * 0.08 + 1.5 * RAD;
        easedX += (clamp(input.mouseX + input.dragX + input.tiltX) - easedX) * ease;
        // A slow look left and right. It quietens while someone steers.
        const t = seconds * 0.12;
        const calm = 1 - 0.7 * Math.min(1, Math.abs(easedX));
        const still = stillRef.current;
        const turn = still ? 0 : clamp(Math.sin(t) * 0.6 * calm + easedX * 0.9) * reach;
        const yaw = Math.max(lowest, Math.min(highest, home + turn));
        const [movedX, movedY] = project(yaw, focalX, focalY);
        const phase = still ? 0.62 : (seconds / SWEEP_SECONDS) % 1;

        const sweep = -1.3 + phase * phase * (3 - 2 * phase) * 2.8;
        const set = (where: ReturnType<typeof locate>) => {
          gl.uniform3f(where.eye, 0, 0, 0);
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
          const sx = (movedX + shiftX + 1) * 0.5 * width;
          const sy = (1 - (movedY + shiftY)) * 0.5 * height;
          pin.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
          pin.style.opacity = '1';
        }
      };

      const loop = (now: number) => {
        draw(now);
        frame = visible && !stillRef.current ? window.requestAnimationFrame(loop) : 0;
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
      const themeWatch = new MutationObserver(() => {
        paint();
        wake();
      });
      themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      // Mouse: where it is over the hero. It settles back to the centre when it leaves the page.
      const onMouse = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const box = hero.getBoundingClientRect();
        input.mouseX = clamp(((event.clientX - box.left) / box.width) * 2 - 1);
      };
      const onMouseLeave = () => {
        input.mouseX = 0;
      };
      // Touch: a sideways drag on the hero turns the view and springs back on release.
      // The hero allows only vertical panning (CSS), so the page still scrolls.
      let dragFrom: { x: number; y: number; id: number } | null = null;
      const onDown = (event: PointerEvent) => {
        if (event.pointerType === 'mouse' || dragFrom) return;
        dragFrom = { x: event.clientX, y: event.clientY, id: event.pointerId };
      };
      const onDrag = (event: PointerEvent) => {
        if (!dragFrom || event.pointerId !== dragFrom.id) return;
        input.dragX = clamp(((event.clientX - dragFrom.x) / hero.clientWidth) * -2.5);
      };
      const onUp = (event: PointerEvent) => {
        if (!dragFrom || event.pointerId !== dragFrom.id) return;
        dragFrom = null;
        input.dragX = 0;
      };
      // Tilt: only where the browser gives it without a permission prompt (not Safari on iPhone).
      // The resting angle follows slowly, so however the phone is held becomes the centre.
      let rest: number | null = null;
      const onTilt = (event: DeviceOrientationEvent) => {
        if (event.gamma === null) return;
        rest ??= event.gamma;
        rest += (event.gamma - rest) * 0.01;
        input.tiltX = clamp((event.gamma - rest) / 18);
      };
      const askless =
        typeof DeviceOrientationEvent !== 'undefined' &&
        typeof (DeviceOrientationEvent as unknown as { requestPermission?: unknown }).requestPermission !== 'function';
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      window.addEventListener('pointermove', onMouse, { passive: true });
      document.documentElement.addEventListener('pointerleave', onMouseLeave);
      hero.addEventListener('pointerdown', onDown, { passive: true });
      window.addEventListener('pointermove', onDrag, { passive: true });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      if (askless && coarse) window.addEventListener('deviceorientation', onTilt);
      canvas.dataset.ready = 'true';
      wakeRef.current = wake;
      setReady(true);
      wake();

      stop = () => {
        wakeRef.current = () => {};
        window.cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', onMouse);
        document.documentElement.removeEventListener('pointerleave', onMouseLeave);
        hero.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onDrag);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        window.removeEventListener('deviceorientation', onTilt);
        watcher.disconnect();
        resize.disconnect();
        themeWatch.disconnect();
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
      {ready && !reduced ? (
        <button
          type="button"
          className="icon-btn cloud__pause"
          aria-pressed={paused}
          aria-label={paused ? 'Play the moving view' : 'Pause the moving view'}
          title={paused ? 'Play' : 'Pause'}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      ) : null}
    </div>
  );
}
