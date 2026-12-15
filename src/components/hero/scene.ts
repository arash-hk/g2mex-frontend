/**
 * Hero scene on one Canvas 2D: the dot field, the dodecahedron and the start of the thread.
 * After the dots gather into the shape, the six stages take turns: the active face turns to the viewer
 * and lights in place as a light tint while its card shows the stage, then the next one turns in.
 * A face the visitor points at, taps or focuses lights full blue where it is; the shape never turns under the pointer.
 * Spec: DESIGN.md › Components › Hero polyhedron, Dot field, Thread; Motion vocabulary.
 */
import { EDGES, FACES, VERTICES, CIRCUMRADIUS, neighbours, rotate, type V3 } from "./dodecahedron";
import { DOT_REPEL } from "@/lib/motion";
import { STAGE_ICONS } from "./icons";

const C = {
  ink: "#0A0B0D",
  edgeFront: "#8A8F99", // ink-400
  edgeBack: "#E3E5EA", // ink-200
  icon: "#5B5F6A", // ink-500: icons on waiting faces
  dot: "rgba(10,11,13,0.16)", // dot field
  blue: "#0022FF",
  blue50: [238, 241, 255] as const,
  blueHalo: "rgba(0,34,255,0.12)",
  track: "#B9BDC5", // ink-300: thread track
  white: "#FFFFFF",
};

const GRID = 22;
const DOT_R = 1.1;
const PERSPECTIVE = 9;
const REST = { ax: -0.1, ay: 0 }; // small 3D offset from "active face straight at the viewer"
const CAP = 0; // the face that carries stage 01

/** Load timeline (s), from the moment the polyhedron is in view. */
const T = { gatherStart: 0.1, gatherDur: 0.85, edgesIn: 0.8, threadFrom: 1.0, threadDur: 0.45, cycleFrom: 1.2 };
/** One stage (s): turn to the front, light up, hold while the line is read, go out.
 *  The switch itself (turn, light, go out) runs at 30% of its first timing (14 Dec 2026, client request): it snaps. */
/*  Cycle: a new stage every 2.5s (15 Dec 2026, client request; was 6s). */
const S = { total: 2.5, turn: 0.24, liftFrom: 0.15, liftTo: 0.33, holdTo: 2.35 };
/** Fade-in of a face the visitor chose (s). */
const PICK_IN = 0.16;
/** Soft edge of the dot field's clear zone behind the copy (px). */
const CLEAR_EDGE = 40;

const settle = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)); // ≈ cubic-bezier(.22,1,.36,1)
const glide = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // ≈ cubic-bezier(.65,0,.35,1)
const exitE = (t: number) => t * t * t; // ≈ cubic-bezier(.55,0,1,.45)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/** Rotation (ax, ay) that turns vector v to face the viewer (+z), for rotate(): Y first, then X. */
function aim([x, y, z]: V3) {
  return { ax: Math.atan2(y, Math.hypot(x, z)), ay: Math.atan2(-x, z) };
}

type P3 = [number, number, number];
type Particle = { target: V3; sx: number; sy: number; delay: number; vertex: boolean };
type Pose = { ax: number; ay: number };

export type SceneOptions = {
  section: HTMLElement;
  canvas: HTMLCanvasElement;
  anchor: HTMLElement;
  card: HTMLElement;
  labels: string[]; // stage names, upper case, per stage
  reduced: boolean;
  /** The copy column: the dot field thins out behind it. */
  clear?: HTMLElement;
  /** A tap paused the cycle (true), or a tap outside released it (false): the Pause button follows. */
  onPauseChange?: (paused: boolean) => void;
  /** The active stage changed (0–5); `touch` asks the card to show the tap hint. */
  onActive: (stage: number, touch: boolean) => void;
  /** Every frame: progress (0–1) through the active stage's time. */
  onProgress: (p: number) => void;
  /** A face was clicked, or tapped while already active. */
  onSelect: (stage: number) => void;
};

export function createHeroScene(o: SceneOptions) {
  const ctx = o.canvas.getContext("2d")!;
  let W = 0, H = 0, dpr = 1;
  let cx = 0, cy = 0, R = 0, radius = 0;
  let clearBox: { l: number; t: number; r: number; b: number } | null = null;
  let mouse = { x: -9999, y: -9999, in: false, touch: false };
  let raf = 0, running = false, visible = true, docVisible = true;
  let started = o.reduced;
  let t0 = performance.now(), lastNow = t0;

  // the stage ring: 01 is the cap face, 02–06 its neighbours clockwise from the top (as seen at rest)
  const restOf = (f: number): Pose => { const a = aim(FACES[f].normal); return { ax: a.ax + REST.ax, ay: a.ay + REST.ay }; };
  const rest = restOf(CAP);
  const ring = (() => {
    const pc = rotate(FACES[CAP].normal, rest.ax, rest.ay);
    const ang = (f: number) => {
      const n = rotate(FACES[f].normal, rest.ax, rest.ay);
      return (Math.atan2(n[0] - pc[0], n[1] - pc[1]) + Math.PI * 2) % (Math.PI * 2);
    };
    return [CAP, ...neighbours(CAP).sort((a, b) => ang(a) - ang(b))];
  })();
  const poseOf = ring.map((f) => restOf(f));

  // cycle clock: advances only while nothing holds it (and always runs on until a stage is fully lifted)
  let ct = 0;
  let stageIdx = 0; // absolute stage counter (floor(ct / S.total))
  let pose: Pose = { ...rest }, poseFrom: Pose = { ...rest };
  const hold = { user: false, hover: false, card: false, focus: false, touch: false };
  let focus: number | null = null;
  // the face the visitor chose with the pointer or a tap: lit full blue where it is, no turning
  let pick: number | null = null, pickTouch = false, pickAt = 0;
  let lastActive = -1, lastTouch = false;

  let particles: Particle[] = [];
  const hidden = new Set<number>();
  let lastP: P3[] = [];
  let lastFz: number[] = [];

  const active = () => ((stageIdx % 6) + 6) % 6;
  const shown = () => pick ?? active();
  const local = () => ct - stageIdx * S.total;

  function layout() {
    const r = o.section.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    o.canvas.width = Math.round(W * dpr); o.canvas.height = Math.round(H * dpr);
    o.canvas.style.width = W + "px"; o.canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const a = o.anchor.getBoundingClientRect();
    cx = a.left - r.left + a.width / 2;
    cy = a.top - r.top + a.height / 2;
    radius = Math.min(a.width, a.height) / 2;
    if (o.clear) {
      const c = o.clear.getBoundingClientRect(), pad = 16;
      clearBox = { l: c.left - r.left - pad, t: c.top - r.top - pad, r: c.right - r.left + pad, b: c.bottom - r.top + pad };
    }
    R = radius / (CIRCUMRADIUS * (PERSPECTIVE / (PERSPECTIVE - CIRCUMRADIUS)));
    buildParticles();
  }

  function buildParticles() {
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const targets: { p: V3; vertex: boolean }[] = VERTICES.map((v) => ({ p: v, vertex: true }));
    for (const [i, j] of EDGES)
      for (const k of [0.25, 0.5, 0.75]) {
        const a = VERTICES[i], b = VERTICES[j];
        targets.push({ p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k], vertex: false });
      }
    hidden.clear();
    particles = targets.map(({ p, vertex }) => {
      let sx = 0, sy = 0, key = -1;
      for (let tries = 0; tries < 20; tries++) {
        const ang = rnd() * Math.PI * 2, dist = radius * (0.5 + rnd() * 0.9);
        const gx = Math.round((cx + Math.cos(ang) * dist - GRID / 2) / GRID), gy = Math.round((cy + Math.sin(ang) * dist - GRID / 2) / GRID);
        key = gy * 10000 + gx;
        sx = gx * GRID + GRID / 2; sy = gy * GRID + GRID / 2;
        if (!hidden.has(key) && sx > 0 && sx < W && sy > 0 && sy < H) break;
      }
      hidden.add(key);
      return { target: p, sx, sy, delay: T.gatherStart + rnd() * 0.3, vertex };
    });
  }

  function project(v: V3, ax: number, ay: number): P3 {
    const p = rotate(v, ax, ay);
    const s = PERSPECTIVE / (PERSPECTIVE - p[2]);
    return [cx + p[0] * R * s, cy - p[1] * R * s, p[2]];
  }

  const icons = STAGE_ICONS.map((d) => new Path2D(d));
  /** A stage icon (24px grid) centred at x, y, drawn at `size` px with a 1.6px stroke. */
  function drawIcon(s: number, x: number, y: number, size: number, color: string) {
    const k = size / 24;
    ctx.save();
    ctx.translate(x - size / 2, y - size / 2);
    ctx.scale(k, k);
    ctx.strokeStyle = color; ctx.lineWidth = 1.6 / k; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
    ctx.stroke(icons[s]);
    ctx.restore();
  }

  const pathOf = (pts: P3[]) => {
    ctx.beginPath();
    pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
  };
  function inside(px: number, py: number, pts: P3[]) {
    let c = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }

  const holding = () => hold.user || hold.hover || hold.card || hold.focus || hold.touch;

  /** Make stage k active now: it starts turning to the front from wherever the shape is. */
  function activate(k: number, touch = false) {
    const cur = active();
    if (k === cur && local() >= S.turn) { notifyActive(touch); return; }
    const base = Math.floor(stageIdx / 6) * 6 + k;
    stageIdx = base;
    ct = base * S.total;
    poseFrom = { ...pose };
    if (o.reduced) { pose = { ...poseOf[k] }; ct = base * S.total + S.liftTo; }
    notifyActive(touch);
    if (o.reduced) draw(performance.now());
  }

  function notifyActive(touch: boolean) {
    const a = shown();
    if (a !== lastActive || touch !== lastTouch) { lastActive = a; lastTouch = touch; o.onActive(a, touch); }
  }

  function setPick(k: number, touch: boolean) {
    if (pick !== k) pickAt = performance.now();
    pick = k; pickTouch = touch;
    notifyActive(touch);
    if (o.reduced) draw(performance.now());
  }
  /** Let go of the chosen face: the cycle carries on from that stage. */
  function releasePick() {
    if (pick === null) return;
    const k = pick;
    pick = null; pickTouch = false; hold.touch = false;
    if (k !== active()) activate(k);
    else { notifyActive(false); if (o.reduced) draw(performance.now()); }
  }

  function liftOf(l: number) {
    if (o.reduced) return 1;
    if (l < S.liftFrom) return 0;
    if (l < S.liftTo) return settle((l - S.liftFrom) / (S.liftTo - S.liftFrom));
    if (l < S.holdTo) return 1;
    return 1 - exitE(clamp01((l - S.holdTo) / (S.total - S.holdTo)));
  }

  function draw(nowMs: number) {
    const t = started ? (o.reduced ? 99 : (nowMs - t0) / 1000) : 0;
    const dt = Math.min(0.05, (nowMs - lastNow) / 1000);
    lastNow = nowMs;

    // advance the cycle: never while the pointer or a finger is on the shape (it must not turn under them);
    // other holds (Pause, card, keyboard) stop it once the current stage is lit
    if (!o.reduced && started && t >= T.cycleFrom && visible && docVisible && pick === null && !hold.hover && !hold.touch) {
      const l = local();
      if (!(holding() && l >= S.liftTo && l < S.holdTo)) {
        ct += dt;
        const next = Math.floor(ct / S.total);
        if (next !== stageIdx) { stageIdx = next; poseFrom = { ...pose }; lastTouch = false; notifyActive(false); }
      }
    }
    const a = active(), l = local();
    if (!o.reduced) {
      const k = glide(clamp01(l / S.turn));
      const to = poseOf[a];
      pose = { ax: poseFrom.ax + (to.ax - poseFrom.ax) * k, ay: poseFrom.ay + (to.ay - poseFrom.ay) * k };
    }
    const lift = started && t >= T.cycleFrom ? liftOf(l) : 0;
    o.onProgress(t >= T.cycleFrom ? clamp01(l / S.total) : 0);

    ctx.clearRect(0, 0, W, H);

    // dot field: one path, one fill
    ctx.fillStyle = C.dot;
    const reach = DOT_REPEL.radius, push = DOT_REPEL.push;
    ctx.beginPath();
    for (let gy = 0; gy * GRID < H; gy++)
      for (let gx = 0; gx * GRID < W; gx++) {
        if (started && hidden.has(gy * 10000 + gx)) continue;
        let x = gx * GRID + GRID / 2, y = gy * GRID + GRID / 2, r = DOT_R;
        if (clearBox) {
          // thin out behind the copy: no dots inside, smaller dots near its edge
          const ddx = Math.max(clearBox.l - x, 0, x - clearBox.r), ddy = Math.max(clearBox.t - y, 0, y - clearBox.b);
          const d = Math.hypot(ddx, ddy);
          if (d < CLEAR_EDGE * 0.25) continue;
          if (d < CLEAR_EDGE) r *= d / CLEAR_EDGE;
        }
        if (mouse.in && !mouse.touch && !o.reduced) {
          const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
          if (d < reach) { const k = 1 - d / reach; x += (dx / (d || 1)) * k * push; y += (dy / (d || 1)) * k * push; r += k * 0.8; }
        }
        ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832);
      }
    ctx.fill();
    if (!started) return;

    const { ax, ay } = pose;
    const P = VERTICES.map((v) => project(v, ax, ay));
    const fz = FACES.map((f) => rotate(f.normal, ax, ay)[2]);
    lastP = P; lastFz = fz;
    const edgesAlpha = clamp01((t - T.edgesIn) / 0.3);

    // thread: solid from the bottom of the shape's outline on the centre line to the card, dotted again below it
    let lowY = -Infinity;
    for (const [i, j] of EDGES) {
      const [xi, yi] = P[i], [xj, yj] = P[j];
      if ((xi - cx) * (xj - cx) > 0 || xi === xj) continue;
      lowY = Math.max(lowY, yi + ((cx - xi) / (xj - xi)) * (yj - yi));
    }
    if (!Number.isFinite(lowY)) lowY = Math.max(...P.map((p) => p[1]));
    const sec = o.section.getBoundingClientRect(), cr = o.card.getBoundingClientRect();
    const cardTop = cr.top - sec.top, cardBottom = cr.bottom - sec.top;
    const tr = o.reduced ? 1 : settle(clamp01((t - T.threadFrom) / T.threadDur));
    if (tr > 0 && edgesAlpha > 0) {
      const y0 = lowY + 4, y1 = y0 + (cardTop - 4 - y0) * tr;
      ctx.strokeStyle = C.blue; ctx.lineWidth = 2; ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(cx, y0); ctx.lineTo(cx, y1); ctx.stroke();
      if (tr < 1) {
        ctx.fillStyle = C.blueHalo; ctx.beginPath(); ctx.arc(cx, y1, 12, 0, 6.2832); ctx.fill();
        ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx, y1, 6, 0, 6.2832); ctx.fill();
      }
      ctx.fillStyle = C.track;
      ctx.beginPath();
      for (let y = cardBottom + 8; y < H; y += 8) { ctx.moveTo(cx + 1.2, y); ctx.arc(cx, y, 1.2, 0, 6.2832); }
      ctx.fill();
    }

    // thin solid edges: back ones barely there, front ones calm grey (the active face's outline stays as its ghost)
    if (edgesAlpha > 0) {
      ctx.globalAlpha = edgesAlpha;
      ctx.lineWidth = 1; ctx.setLineDash([]); ctx.lineCap = "round";
      for (const back of [true, false]) {
        ctx.strokeStyle = back ? C.edgeBack : C.edgeFront;
        ctx.beginPath();
        for (const [i, j] of EDGES) {
          if (((P[i][2] + P[j][2]) / 2 < 0) !== back) continue;
          ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // one lit face, in place (no lift, no scaling): the visitor's choice in full blue, otherwise the cycle's stage as a tint
    const litS = pick ?? a;
    const chosen = pick !== null || focus === a;
    const litAlpha = pick !== null ? (o.reduced ? 1 : clamp01((nowMs - pickAt) / 1000 / PICK_IN)) : lift;
    const fi = ring[litS];
    let lifted: P3[] = [];
    if (litAlpha > 0 && fz[fi] > 0) {
      lifted = FACES[fi].idx.map((i) => P[i]);
      const [r1, g1, b1] = C.blue50;
      ctx.globalAlpha = pick !== null ? litAlpha : clamp01((lift - 0.3) / 0.7);
      ctx.fillStyle = chosen ? C.blue : `rgb(${r1},${g1},${b1})`;
      pathOf(lifted); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = C.blue; ctx.lineWidth = 1.5; ctx.lineJoin = "round";
      pathOf(lifted); ctx.stroke();
      if (focus === a && pick === null) { ctx.strokeStyle = C.ink; ctx.lineWidth = 3; pathOf(lifted); ctx.stroke(); }
    }

    // particles flying in, then the vertices stay as dots (on the corners of the active face too)
    for (const pt of particles) {
      const k = o.reduced ? 1 : settle(clamp01((t - pt.delay) / T.gatherDur));
      if (!pt.vertex && k >= 1 && edgesAlpha >= 1) continue;
      const [tx, ty, tz] = project(pt.target, ax, ay);
      if (k >= 1 && pt.vertex && tz < 0) continue;
      ctx.globalAlpha = pt.vertex ? 1 : 1 - edgesAlpha * 0.9;
      ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.arc(pt.sx + (tx - pt.sx) * k, pt.sy + (ty - pt.sy) * k, pt.vertex ? 2 : 1.6, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // icons on the waiting faces; icon + name on the lit one
    if (edgesAlpha > 0) {
      const size = W >= 1024 ? 12 : 11;
      ctx.font = `500 ${size}px 'JetBrains Mono', ui-monospace, monospace`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ring.forEach((f, s) => {
        const isLifted = s === litS && lifted.length > 0 && litAlpha > 0.6;
        const pts = isLifted ? lifted : FACES[f].idx.map((i) => P[i]);
        const alpha = clamp01((fz[f] - (pick === s ? 0.05 : 0.28)) / 0.1) * edgesAlpha;
        if (alpha <= 0 || (s === litS && litAlpha > 0.05 && !isLifted)) return;
        const mx = pts.reduce((sum, p) => sum + p[0], 0) / 5, my = pts.reduce((sum, p) => sum + p[1], 0) / 5;
        const xs = pts.map((p) => p[0]), width = Math.max(...xs) - Math.min(...xs);
        if (!isLifted) {
          ctx.globalAlpha = alpha;
          drawIcon(s, mx, my, Math.min(24, Math.max(14, width * 0.26)), C.icon);
          return;
        }
        ctx.globalAlpha = clamp01((litAlpha - 0.6) / 0.4);
        const ink = chosen ? C.white : C.blue;
        const iconSize = Math.min(28, Math.max(18, width * 0.24));
        const name = o.labels[s];
        if (ctx.measureText(name).width < width * 0.8) {
          drawIcon(s, mx, my - size * 0.9, iconSize, ink);
          ctx.fillStyle = ink;
          ctx.fillText(name, mx, my + iconSize * 0.5 + size * 0.2);
        } else drawIcon(s, mx, my, iconSize, ink);
      });
      ctx.globalAlpha = 1;
    }
  }

  function loop(ms: number) {
    draw(ms);
    if (running) raf = requestAnimationFrame(loop);
  }

  function hit(px: number, py: number): number | null {
    if (!lastP.length) return null;
    let best: number | null = null, bestZ = -1;
    ring.forEach((f, s) => {
      if (lastFz[f] <= 0.05) return;
      if (inside(px, py, FACES[f].idx.map((i) => lastP[i])) && lastFz[f] > bestZ) { best = s; bestZ = lastFz[f]; }
    });
    return best;
  }

  const overShape = (x: number, y: number) => Math.hypot(x - cx, y - cy) < radius * 1.05;

  const onDown = (e: PointerEvent) => { mouse.touch = e.pointerType === "touch"; };
  const onMove = (e: PointerEvent) => {
    const r = o.section.getBoundingClientRect();
    mouse = { x: e.clientX - r.left, y: e.clientY - r.top, in: true, touch: e.pointerType === "touch" };
    if (mouse.touch) return;
    hold.hover = overShape(mouse.x, mouse.y);
    const h = hold.hover ? hit(mouse.x, mouse.y) : null;
    o.section.style.cursor = h === null ? "" : "pointer";
    // pointing at a face lights it where it is; the shape holds still until the pointer leaves it
    if (h !== null && h !== pick) setPick(h, false);
    else if (!hold.hover && pick !== null && !pickTouch) releasePick();
    if (o.reduced) draw(performance.now());
  };
  const onLeave = () => {
    mouse.in = false; hold.hover = false; o.section.style.cursor = "";
    if (!pickTouch) releasePick();
    if (o.reduced) draw(performance.now());
  };
  const onClick = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a,button,input,textarea")) return;
    const r = o.section.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const s = hit(x, y);
    if (!mouse.touch) { if (s !== null) o.onSelect(s); return; }
    // touch: tap a face to light it (the cycle pauses); tap the same face again to open it; tap outside to resume
    if (s === null) {
      if (!overShape(x, y) && pickTouch) { releasePick(); o.onPauseChange?.(false); }
      return;
    }
    if (s === pick && pickTouch) { o.onSelect(s); return; }
    hold.touch = true;
    setPick(s, true);
    o.onPauseChange?.(true);
  };

  o.section.addEventListener("pointerdown", onDown);
  o.section.addEventListener("pointermove", onMove);
  o.section.addEventListener("pointerleave", onLeave);
  o.section.addEventListener("click", onClick);
  const ro = new ResizeObserver(() => { layout(); draw(performance.now()); });
  ro.observe(o.section);
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
  io.observe(o.section);
  const startIo = new IntersectionObserver(
    ([en]) => {
      if (!en.isIntersecting || started) return;
      started = true; t0 = performance.now();
      startIo.disconnect();
    },
    { threshold: 0.2 },
  );
  const onVis = () => { docVisible = document.visibilityState === "visible"; };
  document.addEventListener("visibilitychange", onVis);

  layout();
  ct = o.reduced ? 0 : S.liftFrom; // stage 01 already faces the viewer: it lights as the card arrives
  if (o.reduced) {
    ct = S.liftTo;
    notifyActive(false);
    draw(performance.now());
  } else {
    // start right away if the polyhedron is already on screen; otherwise when it scrolls in
    const a = o.anchor.getBoundingClientRect();
    if (a.top < window.innerHeight - a.height * 0.2 && a.bottom > 0) { started = true; t0 = performance.now(); }
    else startIo.observe(o.anchor);
    notifyActive(false);
    running = true;
    raf = requestAnimationFrame(loop);
  }

  return {
    /** The Pause / Play button. Play also lets go of a tapped face. */
    setUserPaused(v: boolean) {
      hold.user = v;
      if (!v && pickTouch) releasePick();
    },
    /** Pointer over the card holds the cycle too. */
    setCardHover(v: boolean) { hold.card = v; },
    /** Keyboard focus on a stage link: make it active, hold, and ring its face. */
    focusStage(stage: number | null) {
      focus = stage;
      hold.focus = stage !== null;
      if (stage !== null) activate(stage);
      else if (o.reduced) draw(performance.now());
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); startIo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      o.section.removeEventListener("pointerdown", onDown);
      o.section.removeEventListener("pointermove", onMove);
      o.section.removeEventListener("pointerleave", onLeave);
      o.section.removeEventListener("click", onClick);
    },
  };
}
