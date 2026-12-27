import {
  DirectionalLight, ExtrudeGeometry, Group, MathUtils, Mesh, MeshPhysicalMaterial, NoToneMapping, PerspectiveCamera,
  PMREMGenerator, Scene, Shape, SphereGeometry, WebGLRenderer, type BufferGeometry, type Material,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/* The mark in brand/g2mex-mark.svg (100 × 100), as solid pieces: 24 of its units are 1 here, centred on 0. */
const U = 24, R = 38 / U, HALF = 6 / U;
const DOTS = [[27.7, 19.3], [13.9, 38.3], [13.9, 61.7], [27.7, 80.7]].map(([x, y]) => [(x - 50) / U, (50 - y) / U] as const);
const REST = { x: 0.1, y: -0.5 };
const settle = (t: number) => 1 - Math.pow(1 - MathUtils.clamp(t, 0, 1), 4);

function upperArc() {
  const s = new Shape(), end = Math.atan2(24.4, 29.1);
  s.absarc(0, 0, R + HALF, Math.PI / 2, end, true);
  s.absarc(0, 0, R - HALF, end, Math.PI / 2, false);
  s.closePath();
  return s;
}
function lowerArc() {
  const s = new Shape(), inner = -Math.asin(HALF / (R - HALF)), bar = 6 / U;
  s.absarc(0, 0, R + HALF, -Math.PI / 2, 0, false);
  s.lineTo(R + HALF, HALF);
  s.lineTo(bar, HALF);
  s.lineTo(bar, -HALF);
  s.absarc(0, 0, R - HALF, inner, -Math.PI / 2, true);
  s.closePath();
  return s;
}

/**
 * The G2MEX mark as an object: drag to turn it, tap to spin it once. It puts itself together the first time it's
 * seen, then sways. Draws only while on screen. Returns its clean-up; throws when WebGL isn't there.
 */
export function startLogo(host: HTMLElement, { still, onReady }: { still: boolean; onReady: () => void }) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = NoToneMapping;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  host.append(renderer.domElement);

  const scene = new Scene(), camera = new PerspectiveCamera(32, 1, 0.1, 40);
  camera.position.set(0, 0, 7.6);
  const pmrem = new PMREMGenerator(renderer), room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.34;
  const key = new DirectionalLight("#ffffff", 1.35), rim = new DirectionalLight("#8e9cff", 1.8);
  key.position.set(3, 5, 6);
  rim.position.set(-5, -2, -3);
  scene.add(key, rim);

  const coat = { roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2 };
  const bone = new MeshPhysicalMaterial({ color: "#f2f3f5", ...coat }), blue = new MeshPhysicalMaterial({ color: "#0a2bff", emissive: "#0022ff", emissiveIntensity: 0.35, ...coat });
  const solid = { depth: 0.36, bevelEnabled: true, bevelSize: 0.045, bevelOffset: -0.045, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 56 };
  const mark = new Group();
  const add = (g: BufferGeometry, m: Material) => { const o = new Mesh(g, m); mark.add(o); return o; };
  const top = add(new ExtrudeGeometry(upperArc(), solid).translate(0, 0, -0.18), bone);
  const low = add(new ExtrudeGeometry(lowerArc(), solid).translate(0, 0, -0.18), bone);
  const ball = new SphereGeometry(6 / U, 40, 32);
  const dots = DOTS.map(() => add(ball, bone));
  const core = add(new SphereGeometry(7 / U, 48, 40), blue);
  scene.add(mark);

  let rx = REST.x, ry = REST.y, spin = 0, clock = still ? 9 : 0, last = 0, moved = 0, turn = 0;
  let down: { x: number; y: number } | null = null;

  const pose = () => {
    dots.forEach((d, i) => {
      const p = settle((clock - i * 0.12) / 1), [x, y] = DOTS[i];
      d.position.set(x - (1 - p) * 3, y, (1 - p) * 1.6);
      d.scale.setScalar(Math.max(0.001, p));
    });
    const a = settle((clock - 0.55) / 1.1);
    top.position.set(0, (1 - a) * 2.4, 0);
    low.position.set(0, -(1 - a) * 2.4, 0);
    top.scale.setScalar(Math.max(0.001, a));
    low.scale.setScalar(Math.max(0.001, a));
    core.scale.setScalar(Math.max(0.001, settle((clock - 1.15) / 0.7)));
  };
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    if (!down) {
      spin *= Math.pow(0.04, dt); // a flick keeps turning, then settles
      ry += spin * dt;
      if (turn > 0) { const step = Math.min(turn, dt * (1.2 + turn * 2.2)); ry += step; turn -= step; }
      if (!still) { ry += Math.sin(clock * 0.7) * 0.16 * dt; rx += (REST.x - rx) * (1 - Math.pow(0.4, dt)); }
    }
    mark.rotation.set(rx, ry, 0);
    pose();
    renderer.render(scene, camera);
  };

  const size = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(size);
  ro.observe(host);
  const io = new IntersectionObserver(([e]) => { last = performance.now(); renderer.setAnimationLoop(e.isIntersecting ? frame : null); }, { threshold: 0.15 });
  io.observe(host);

  const on = new AbortController(), opt = { signal: on.signal };
  let t = 0;
  host.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY }; moved = 0; spin = 0; t = e.timeStamp; host.setPointerCapture(e.pointerId); }, opt);
  host.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y, dt = Math.max(8, e.timeStamp - t) / 1000;
    ry += dx * 0.009;
    rx = MathUtils.clamp(rx + dy * 0.006, -0.8, 0.8);
    if (!still) spin = MathUtils.clamp((dx * 0.009) / dt, -9, 9);
    moved += Math.abs(dx) + Math.abs(dy);
    down = { x: e.clientX, y: e.clientY };
    t = e.timeStamp;
  }, opt);
  // dragging isn't the only way: a tap turns it once all the way round
  host.addEventListener("pointerup", (e) => { if (down && moved < 6) turn = Math.PI * 2; if (e.timeStamp - t > 80) spin = 0; down = null; }, opt);
  host.addEventListener("pointercancel", () => { down = null; }, opt);

  pose();
  size();
  onReady();

  return () => {
    on.abort();
    ro.disconnect();
    io.disconnect();
    renderer.setAnimationLoop(null);
    [top, low, dots[0], core].forEach((m) => m.geometry.dispose());
    bone.dispose();
    blue.dispose();
    env.dispose();
    room.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
