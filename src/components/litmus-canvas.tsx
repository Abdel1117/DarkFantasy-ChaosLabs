"use client";

import { useEffect, useRef } from "react";

/**
 * The hero is photographed twice: once on blue paper, once on red.
 * The blue photo is a normal <img> underneath. This canvas paints the red photo on top,
 * but only where the pointer has left acid. A tiny simulation lets the acid spread
 * through the paper and fade, so the edge creeps the way a real litmus strip does.
 *
 * Without WebGL2, or with reduced motion, nothing is drawn and the blue photo stands alone.
 */

const VERTEX = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

const SPREAD = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D field; uniform vec2 px, from, to; uniform float aspect, keep, radius, dose;
float stroke(vec2 q, vec2 a, vec2 b){
  vec2 d = b - a; float h = clamp(dot(q - a, d) / max(dot(d, d), 1e-6), 0., 1.);
  return length(q - a - d * h);
}
void main(){
  float c = texture(field, uv).r;
  float n = texture(field, uv + vec2(px.x, 0.)).r + texture(field, uv - vec2(px.x, 0.)).r
          + texture(field, uv + vec2(0., px.y)).r + texture(field, uv - vec2(0., px.y)).r;
  c = mix(c, n * .25, .55) * keep;
  vec2 s = vec2(aspect, 1.);
  float d = stroke(uv * s, from * s, to * s);
  c += dose * exp(-d * d / (radius * radius));
  o = vec4(min(c, 1.3), 0., 0., 1.);
}`;

const SHOW = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D field, red; uniform vec2 scale, offset; uniform float aspect;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
void main(){
  float c = texture(field, uv).r;
  vec2 q = uv * vec2(aspect, 1.);
  float fibre = noise(q * 26.) * .5 + noise(q * 64.) * .3 + noise(q * 150.) * .2;
  float t = c + (fibre - .5) * .3 * smoothstep(.02, .3, c);
  float wet = smoothstep(.19, .28, t);
  float tide = smoothstep(.19, .28, t) * (1. - smoothstep(.28, .5, t));
  vec3 rgb = texture(red, uv * scale + offset).rgb;
  // The darker tide line belongs to the paper, so leave cloth and ink alone.
  float paper = smoothstep(.06, .2, rgb.r - rgb.b);
  rgb *= 1. - tide * .26 * paper;
  o = vec4(rgb * wet, wet);
}`;

type Props = { wide: string; tall: string };

/** Sets up WebGL and pours the first drop. Returns the cleanup, or nothing when WebGL2 is missing. */
function start(canvas: HTMLCanvasElement, stage: HTMLElement, image: HTMLImageElement, large: boolean) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl || !gl.getExtension("EXT_color_buffer_float")) return;
  gl.getExtension("OES_texture_float_linear");

  const program = (fragment: string) => {
    const p = gl.createProgram();
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, "p");
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  };
  const spread = program(SPREAD);
  const show = program(SHOW);
  if (!spread || !show) return;
  const at = (p: WebGLProgram, name: string) => gl.getUniformLocation(p, name);
  const u = {
    px: at(spread, "px"),
    from: at(spread, "from"),
    to: at(spread, "to"),
    aspect: at(spread, "aspect"),
    keep: at(spread, "keep"),
    radius: at(spread, "radius"),
    dose: at(spread, "dose"),
    scale: at(show, "scale"),
    offset: at(show, "offset"),
    showAspect: at(show, "aspect"),
    field: at(show, "field"),
    red: at(show, "red"),
  };

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const makeTexture = () => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  };

  const photo = makeTexture();
  const photoAspect = image.naturalWidth / image.naturalHeight;
  let fields: { tex: WebGLTexture; fbo: WebGLFramebuffer }[] = [];
  let fw = 0;
  let fh = 0;

  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    // Coming back to the page finds the canvas already sized, but with no fields yet.
    if (fields.length && canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
    fields.forEach((f) => {
      gl.deleteTexture(f.tex);
      gl.deleteFramebuffer(f.fbo);
    });
    fh = 220;
    fw = Math.max(1, Math.round((fh * w) / h));
    fields = [0, 1].map(() => {
      const tex = makeTexture()!;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, fw, fh, 0, gl.RED, gl.HALF_FLOAT, null);
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { tex, fbo };
    });
  };

  type Point = [number, number];
  let pointer: Point | null = null;
  let last: Point | null = null;
  let firstDrop = 0; // seconds of the opening drop still to pour
  let wetUntil = 0;
  let previous = 0;
  let frame = 0;
  let visible = true;
  const DROP: Point = large ? [0.47, 0.15] : [0.2, 0.84];

  const step = (from: Point, to: Point, dose: number, radius: number) => {
    const [src, dst] = fields;
    gl.useProgram(spread);
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
    gl.viewport(0, 0, fw, fh);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, src.tex);
    gl.uniform2f(u.px, 1 / fw, 1 / fh);
    gl.uniform2f(u.from, ...from);
    gl.uniform2f(u.to, ...to);
    gl.uniform1f(u.aspect, fw / fh);
    gl.uniform1f(u.keep, 0.9915);
    gl.uniform1f(u.radius, radius);
    gl.uniform1f(u.dose, dose);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    fields = [dst, src];
  };

  const paint = () => {
    const ca = canvas.width / canvas.height;
    // Match CSS object-fit: cover with object-position: 30% 50%.
    const sx = ca > photoAspect ? 1 : ca / photoAspect;
    const sy = ca > photoAspect ? photoAspect / ca : 1;
    gl.useProgram(show);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fields[0].tex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, photo);
    gl.uniform1i(u.field, 0);
    gl.uniform1i(u.red, 1);
    gl.uniform2f(u.scale, sx, sy);
    gl.uniform2f(u.offset, (1 - sx) * 0.3, (1 - sy) * 0.5);
    gl.uniform1f(u.showAspect, ca);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    frame = 0;
    const dt = Math.min(0.05, (now - previous) / 1000 || 0.016);
    previous = now;
    const steps = Math.max(1, Math.min(3, Math.round(dt * 60)));
    for (let i = 0; i < steps; i++) {
      if (firstDrop > 0) {
        firstDrop -= 1 / 60;
        step(DROP, DROP, 0.045, 0.11);
      } else if (pointer && last && (pointer[0] !== last[0] || pointer[1] !== last[1])) {
        step(last, pointer, 0.3, 0.05);
        last = pointer;
      } else step([0, 0], [0, 0], 0, 1);
    }
    paint();
    if (visible && now < wetUntil) frame = requestAnimationFrame(tick);
    else canvas.dataset.idle = "true";
  };

  const wake = () => {
    wetUntil = performance.now() + 7000;
    if (frame || !photoAspect || !visible) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const p: Point = [(e.clientX - box.left) / box.width, 1 - (e.clientY - box.top) / box.height];
    if (!last || e.type === "pointerdown" || e.type === "pointerenter") last = [p[0], p[1] + 0.0001];
    pointer = p;
    wake();
  };

  const sizer = new ResizeObserver(() => {
    size();
    wake();
  });
  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.bindTexture(gl.TEXTURE_2D, photo);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  size();
  firstDrop = 0.9;
  stage.addEventListener("pointerenter", move, { passive: true });
  stage.addEventListener("pointerdown", move, { passive: true });
  stage.addEventListener("pointermove", move, { passive: true });
  sizer.observe(canvas);
  watcher.observe(canvas);
  wake();

  return () => {
    cancelAnimationFrame(frame);
    sizer.disconnect();
    watcher.disconnect();
    stage.removeEventListener("pointerenter", move);
    stage.removeEventListener("pointerdown", move);
    stage.removeEventListener("pointermove", move);
    fields.forEach((f) => {
      gl.deleteTexture(f.tex);
      gl.deleteFramebuffer(f.fbo);
    });
    gl.deleteTexture(photo);
    gl.deleteProgram(spread);
    gl.deleteProgram(show);
  };
}

export function LitmusCanvas({ wide, tall }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas?.closest<HTMLElement>("[data-litmus]");
    if (!canvas || !stage) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Making a WebGL context while the page is still loading held up everything else for over
    // half a second, so it waits for the red photo and for a quiet moment.
    const large = matchMedia("(min-width: 64rem)").matches;
    let cancelled = false;
    let stopWaiting = () => {};
    let stop: (() => void) | undefined;
    const image = new Image();
    image.decoding = "async";
    image.src = large ? wide : tall;
    const begin = () => {
      if (!cancelled) stop = start(canvas, stage, image, large);
    };
    image
      .decode()
      .then(() => {
        if (cancelled) return;
        if (typeof requestIdleCallback === "function") {
          const id = requestIdleCallback(begin, { timeout: 1500 });
          stopWaiting = () => cancelIdleCallback(id);
        } else {
          const id = setTimeout(begin, 200);
          stopWaiting = () => clearTimeout(id);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      stopWaiting();
      stop?.();
    };
  }, [wide, tall]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-canvas size-full"
    />
  );
}
