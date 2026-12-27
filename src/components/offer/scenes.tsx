import { gsap } from "@/lib/motion";

/**
 * The four stage scenes of the Offer section, one per service (DESIGN.md › Offer). Each is drawn in its finished
 * state, so no JS and reduced motion show the whole idea; its `play` function returns the paused timeline that
 * draws it from dots. Every scene starts dotted and ends solid. Decorative: the list beside it carries the meaning.
 */
const V = { bg: "var(--color-night)", fg: "var(--color-bone)", acc: "var(--color-blue-500)", line: "var(--color-blue-400)", soft: "#262a3d", rule: "#3a3e48", dots: "#6a6f7b" };
const dotted = { fill: "none", stroke: V.dots, strokeWidth: 2.4, strokeLinecap: "round", strokeDasharray: "0 8" } as const;
const drawn = { fill: "none", pathLength: 1, strokeDasharray: 1, strokeDashoffset: 0, strokeWidth: 2.6 } as const;
const text = { textAnchor: "middle", fontWeight: 600 } as const;

const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1 -${r} ${r}H${x + r}a${r} ${r} 0 0 1 -${r} -${r}V${y + r}a${r} ${r} 0 0 1 ${r} -${r}z`;

function Scene({ children }: { children: React.ReactNode }) {
  return <svg viewBox="0 0 560 440" aria-hidden="true" className="block size-full">{children}</svg>;
}

function Cursor({ name, x, y, label, w, fill, ink }: { name: string; x: number; y: number; label: string; w: number; fill: string; ink: string }) {
  return (
    <g data-c={name} transform={`translate(${x} ${y})`}>
      <path d="M0 0l5.5 19 4.2-7.6 8.3-2.6z" fill={fill === V.acc ? V.line : fill} stroke={V.bg} strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="14" y="17" width={w} height="30" rx="15" fill={fill} />
      <text x={14 + w / 2} y="37" fontSize="14.5" fill={ink} {...text}>{label}</text>
    </g>
  );
}

/* 1 · an engineer builds the first screen while you try it */
const PARTS: [number, number, number, number, number][] = [[156, 92, 96, 16, 8], [156, 126, 208, 112, 14], [156, 256, 208, 12, 6], [156, 278, 150, 12, 6]];
function Engineer() {
  return (
    <Scene>
      <path d={rr(132, 44, 256, 352, 32)} {...dotted} />
      <path data-frame d={rr(132, 44, 256, 352, 32)} stroke={V.fg} {...drawn} />
      {PARTS.map((p) => (
        <g key={p[1]}>
          <path d={rr(...p)} {...dotted} />
          <path data-fill d={rr(...p)} fill={V.soft} stroke={V.soft} strokeWidth="3" />
        </g>
      ))}
      <path data-pic d="M176 216l42-46 30 30 22-20 42 36z" fill={V.fg} />
      <circle data-pic cx="322" cy="156" r="11" fill={V.line} />
      <path d={rr(156, 316, 208, 48, 24)} {...dotted} />
      <g data-btn>
        <path d={rr(156, 316, 208, 48, 24)} fill={V.acc} stroke={V.acc} strokeWidth="3" />
        <text x="246" y="345.5" fontSize="16" fill="#fff" {...text}>Book a slot</text>
      </g>
      <circle data-ring cx="334" cy="346" r="16" fill="none" stroke={V.fg} strokeWidth="2.6" opacity="0" />
      <Cursor name="eng" x={410} y={232} label="Your engineer" w={122} fill={V.acc} ink="#fff" />
      <Cursor name="you" x={334} y={346} label="You" w={52} fill={V.fg} ink={V.bg} />
    </Scene>
  );
}
function playEngineer(q: gsap.utils.SelectorFunc) {
  const t = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });
  t.fromTo(q("[data-c=eng]"), { x: 60, y: 90, opacity: 0 }, { x: 384, y: 60, opacity: 1, duration: 0.6 }, 0)
    .fromTo(q("[data-c=you]"), { x: 500, y: 420, opacity: 0 }, { x: 334, y: 346, opacity: 1, duration: 0.8 }, 3.9)
    .fromTo(q("[data-frame]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 }, 0.3);
  PARTS.forEach((p, i) => {
    t.to(q("[data-c=eng]"), { x: p[0] + p[2] - 4, y: p[1] + p[3] - 4, duration: 0.42 }, 1.15 + i * 0.46)
      .fromTo(q("[data-fill]")[i], { opacity: 0 }, { opacity: 1, duration: 0.25 }, 1.42 + i * 0.46);
  });
  t.fromTo(q("[data-pic]"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power3.out" }, 2.0)
    .to(q("[data-c=eng]"), { x: 352, y: 350, duration: 0.45 }, 2.98)
    .fromTo(q("[data-btn]"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 3.3)
    .to(q("[data-c=eng]"), { x: 410, y: 232, duration: 0.7 }, 3.8)
    .fromTo(q("[data-ring]"), { opacity: 1, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 0, scale: 2.2, duration: 0.6, ease: "power2.out", immediateRender: false }, 4.75)
    .to(q("[data-btn]"), { scale: 0.96, transformOrigin: "50% 50%", duration: 0.1, yoyo: true, repeat: 1, ease: "none" }, 4.72);
  return t;
}

/* 2 · one run through the routine, then a tick */
const NODES = [["New order", 96, 62], ["Check stock", 312, 62], ["Send invoice", 390, 206], ["Update CRM", 204, 338], ["Report", 18, 206]] as const;
const NW = 160, NH = 48;
const LOOP = NODES.map(([, x, y], i) => {
  const n = NODES[(i + 1) % NODES.length];
  const a = [x + NW / 2, y + NH / 2], b = [n[1] + NW / 2, n[2] + NH / 2];
  const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2;
  return `${i ? "" : `M${a[0]} ${a[1]}`}Q${(cx + (cx - 284) * 0.3).toFixed(1)} ${(cy + (cy - 220) * 0.3).toFixed(1)} ${b[0]} ${b[1]}`;
}).join("");
function Automate() {
  return (
    <Scene>
      <path d={LOOP} {...dotted} />
      <path data-run d={LOOP} stroke={V.line} strokeLinecap="round" {...drawn} />
      <g data-hub>
        <circle cx="284" cy="222" r="50" fill={V.acc} />
        <path data-tick-big d="M264 223l14 14 27-29" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" {...drawn} strokeWidth={6} />
      </g>
      {NODES.map(([n, x, y]) => (
        <g key={n} data-node>
          <rect x={x} y={y} width={NW} height={NH} rx="24" fill={V.bg} stroke={V.rule} strokeWidth="1.5" />
          <circle cx={x + 25} cy={y + 24} r="7.5" fill="none" stroke={V.dots} strokeWidth="1.8" strokeDasharray="1.6 2.6" />
          <circle data-tick cx={x + 25} cy={y + 24} r="8" fill={V.line} />
          <text x={x + 43} y={y + 29.5} fontSize="15.5" fontWeight="600" fill={V.fg}>{n}</text>
        </g>
      ))}
      <circle data-packet r="8" fill={V.fg} opacity="0" />
    </Scene>
  );
}
function playAutomate(q: gsap.utils.SelectorFunc) {
  const t = gsap.timeline({ paused: true });
  const path = q("[data-run]")[0] as unknown as SVGPathElement, packet = q("[data-packet]")[0] as Element, o = { p: 0 };
  const D = 4.4, total = path.getTotalLength();
  const put = () => { const a = path.getPointAtLength(o.p * total); packet.setAttribute("cx", String(a.x)); packet.setAttribute("cy", String(a.y)); };
  t.fromTo(packet, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0)
    .fromTo(o, { p: 0 }, { p: 1, duration: D, ease: "none", onUpdate: put }, 0)
    .fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: D, ease: "none" }, 0);
  // light each step as the packet reaches it (the segments differ a little in length)
  const seg = NODES.map((_, i) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", `M${NODES[0][1] + NW / 2} ${NODES[0][2] + NH / 2}${LOOP.slice(LOOP.indexOf("Q")).split("Q").slice(1, i + 1).map((s) => `Q${s}`).join("")}`);
    return i ? p.getTotalLength() / total : 0;
  });
  NODES.forEach((_, i) => {
    t.fromTo(q("[data-tick]")[i], { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2.5)" }, seg[i] * D)
      .fromTo(q("[data-node]")[i], { y: 0 }, { y: -4, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" }, seg[i] * D);
  });
  t.to(packet, { opacity: 0, duration: 0.2 }, D)
    .fromTo(q("[data-tick-big]"), { strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 0.45, ease: "power3.out" }, D)
    .fromTo(q("[data-hub]"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" }, D);
  return t;
}

/* 3 · software that reads the industry's own documents */
const ROWS = [[82, 190], [104, 214], [126, 150], [164, 214], [186, 200], [208, 214], [230, 120], [268, 214], [290, 178], [312, 206], [350, 90]] as const;
const HITS = [[72, 104, "Parties", 92], [176, 212, "Renewal date", 134], [280, 320, "Risk to check", 138]] as const;
function Vertical() {
  return (
    <Scene>
      <path d={rr(52, 40, 274, 360, 20)} fill="#12141a" stroke={V.rule} strokeWidth="1.5" />
      {HITS.map(([y]) => <rect key={y} data-hl x="74" y={y - 1} width="230" height="30" rx="8" fill={V.line} opacity=".28" />)}
      {ROWS.map(([y, w]) => <rect key={y} x="82" y={y} width={w} height="8" rx="4" fill="#4a4f5b" />)}
      <g data-scan opacity="0">
        <rect x="52" y="0" width="274" height="54" fill="url(#offer-scan)" />
        <rect x="44" y="53" width="290" height="3" rx="1.5" fill={V.line} />
      </g>
      {HITS.map(([y, ty, label, w], i) => {
        const d = `M304 ${y + 17}C350 ${y + 17} 346 ${ty} 384 ${ty}`;
        return (
          <g key={label}>
            <path d={d} {...dotted} />
            <path data-wire d={d} stroke={V.line} {...drawn} />
            <g data-chip>
              <rect x="384" y={ty - 22} width={w} height="44" rx="22" fill={i === 2 ? V.acc : V.fg} />
              <text x={384 + w / 2} y={ty + 5.5} fontSize="15.5" fill={i === 2 ? "#fff" : V.bg} {...text}>{label}</text>
            </g>
          </g>
        );
      })}
      <defs>
        <linearGradient id="offer-scan" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5a6eff" stopOpacity="0" />
          <stop offset="1" stopColor="#5a6eff" stopOpacity=".3" />
        </linearGradient>
      </defs>
    </Scene>
  );
}
function playVertical(q: gsap.utils.SelectorFunc) {
  const t = gsap.timeline({ paused: true });
  t.fromTo(q("[data-scan]"), { opacity: 0, y: 10 }, { opacity: 1, duration: 0.25 }, 0)
    .to(q("[data-scan]"), { y: 336, duration: 3.8, ease: "none" }, 0)
    .to(q("[data-scan]"), { opacity: 0, duration: 0.3 }, 3.7);
  [0.5, 1.7, 2.9].forEach((s, i) => {
    t.fromTo(q("[data-hl]")[i], { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.45, ease: "power3.out" }, s)
      .fromTo(q("[data-wire]")[i], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" }, s + 0.2)
      .fromTo(q("[data-chip]")[i], { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, s + 0.55);
  });
  return t;
}

/* 4 · a week of content, published day by day */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
function Phone({ x, r, fill, children }: { x: number; r: number; fill: string; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} 176) rotate(${r})`}>
      <g data-phone>
        <rect x="-70" y="-126" width="140" height="252" rx="26" fill={fill} stroke={V.rule} strokeWidth="1.5" />
        {children}
      </g>
    </g>
  );
}
function Content() {
  return (
    <Scene>
      <Phone x={134} r={-8} fill="#1b1d25">
        <circle r="34" cy="-14" fill={V.line} />
        <rect x="-46" y="62" width="92" height="9" rx="4.5" fill="#4a4f5b" /><rect x="-46" y="82" width="60" height="9" rx="4.5" fill="#4a4f5b" />
      </Phone>
      <Phone x={426} r={8} fill={V.fg}>
        <path d="M-40 26l40-84 40 84z" fill={V.bg} />
        <rect x="-46" y="62" width="92" height="9" rx="4.5" fill="#a9adb7" /><rect x="-46" y="82" width="60" height="9" rx="4.5" fill="#a9adb7" />
      </Phone>
      <Phone x={280} r={0} fill={V.acc}>
        <circle data-ball r="32" cy="-26" fill="#fff" /><path d="M-9 -42v32l27 -16z" fill={V.acc} />
        <rect x="-48" y="50" width="96" height="5" rx="2.5" fill="#fff" opacity=".35" /><rect data-bar x="-48" y="50" width="96" height="5" rx="2.5" fill="#fff" />
        <rect x="-48" y="72" width="72" height="9" rx="4.5" fill="#fff" /><rect x="-48" y="90" width="48" height="9" rx="4.5" fill="#fff" opacity=".6" />
      </Phone>
      <path d="M96 362H464" {...dotted} />
      <path data-week d="M96 362H464" stroke={V.line} {...drawn} />
      {DAYS.map((n, i) => (
        <g key={n}>
          <circle cx={96 + i * 92} cy="362" r="12" fill={V.bg} stroke={V.dots} strokeWidth="2" strokeDasharray="2 3" />
          <g data-day>
            <circle cx={96 + i * 92} cy="362" r="13" fill={V.acc} />
            <path d={`M${90.5 + i * 92} 362.5l4 4 7.5-8`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x={96 + i * 92} y="402" fontSize="15" fill={V.fg} {...text}>{n}</text>
        </g>
      ))}
    </Scene>
  );
}
function playContent(q: gsap.utils.SelectorFunc) {
  const t = gsap.timeline({ paused: true });
  t.fromTo(q("[data-phone]"), { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.1 }, 0)
    .fromTo(q("[data-bar]"), { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 4, ease: "none" }, 0.7)
    .fromTo(q("[data-week]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 4, ease: "none" }, 0.7)
    .fromTo(q("[data-ball]"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.08, duration: 0.5, yoyo: true, repeat: 7, ease: "sine.inOut" }, 0.7);
  DAYS.forEach((_, i) => t.fromTo(q("[data-day]")[i], { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.35, ease: "back.out(2.5)" }, 0.7 + i));
  return t;
}

/** In the order of `offer.items`. */
export const scenes = [
  { Art: Engineer, play: playEngineer },
  { Art: Automate, play: playAutomate },
  { Art: Vertical, play: playVertical },
  { Art: Content, play: playContent },
] as const;
