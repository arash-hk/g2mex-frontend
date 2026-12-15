"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, registerGsap, prefersReducedMotion, THREAD_READING_LINE } from "@/lib/motion";

type Field = "name" | "email" | "idea";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ---------- the dotted globe (no place names until real locations are confirmed) ---------- */
function startGlobe(canvas: HTMLCanvasElement, still: boolean) {
  const ctx = canvas.getContext("2d")!;
  // fewer points on touch devices (the globe is smaller there and the phone has less to spare)
  const N = matchMedia("(pointer: coarse)").matches ? 650 : 1100;
  // Fibonacci sphere
  const pts = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(t) * r, y, Math.sin(t) * r] as const;
  });
  // five arcs between fixed points (seeded, so they never "move country")
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = () => pts[Math.floor(rnd() * N)];
  const arcs = Array.from({ length: 5 }, (_, i) => ({ a: pick(), b: pick(), offset: i * 0.2 }));
  let w = 0, h = 0, dpr = 1, raf = 0, running = false;
  const t0 = performance.now();

  const layout = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    draw(performance.now());
  };
  const rot = (p: readonly number[], ay: number, ax: number) => {
    const [x, y, z] = p;
    const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay);
    const y2 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
    return [x1, y2, z2] as const;
  };
  const slerp = (a: readonly number[], b: readonly number[], t: number) => {
    const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const om = Math.acos(dot) || 1e-6, s = Math.sin(om);
    const k1 = Math.sin((1 - t) * om) / s, k2 = Math.sin(t * om) / s, lift = 1 + Math.sin(t * Math.PI) * 0.18;
    return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift] as const;
  };

  function draw(now: number) {
    const time = still ? 0 : (now - t0) / 1000;
    const ay = time * 0.12, ax = -0.35;
    const R = Math.min(w, h) * 0.42, cx = w / 2, cy = h / 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    // dots: back ones faint, front ones bright
    for (const p of pts) {
      const [x, y, z] = rot(p, ay, ax);
      const a = z > 0 ? 0.25 + 0.6 * z : 0.08 + 0.1 * (1 + z);
      ctx.fillStyle = z > 0 ? `rgba(242,243,245,${a})` : `rgba(154,158,168,${a})`;
      ctx.fillRect(cx + x * R - 0.8, cy - y * R - 0.8, 1.6, 1.6);
    }
    // arcs: each draws out, holds, fades, on its own 5s loop
    ctx.lineWidth = 1.5; ctx.lineCap = "round";
    for (const arc of arcs) {
      const u = still ? 0.6 : ((time / 5 + arc.offset) % 1);
      const grow = Math.min(1, u / 0.45), fade = u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3;
      ctx.strokeStyle = `rgba(90,110,255,${0.9 * fade})`;
      ctx.beginPath();
      let pen = false;
      for (let i = 0; i <= 40 * grow; i++) {
        const [x, y, z] = rot(slerp(arc.a, arc.b, i / 40), ay, ax);
        if (z < -0.05) { pen = false; continue; }
        const X = cx + x * R, Y = cy - y * R;
        if (pen) ctx.lineTo(X, Y); else { ctx.moveTo(X, Y); pen = true; }
      }
      ctx.stroke();
    }
    if (running) raf = requestAnimationFrame(draw);
  }

  const ro = new ResizeObserver(layout);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    running = e.isIntersecting && !still;
    if (running && !raf) raf = requestAnimationFrame(draw);
    if (!running) { cancelAnimationFrame(raf); raf = 0; }
  });
  io.observe(canvas);
  layout();
  return () => { running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
}

function ErrorIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="mt-[2px] shrink-0">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.8v3.6M8 11h.01" />
    </svg>
  );
}

/**
 * 08 · Contact (DESIGN.md › Components › Contact).
 * A three-field form that really sends (through /api/contact to a webhook) beside a slowly turning dotted globe.
 */
export function Contact() {
  const globe = useRef<HTMLCanvasElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState({ name: "", email: "", idea: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [service, setService] = useState<string | null>(null);

  useEffect(() => startGlobe(globe.current!, prefersReducedMotion()), []);

  // ---- the end of the thread: down the left margin, into Send (DESIGN.md › Central idea, 5) ----
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  useGSAP(
    () => {
      registerGsap();
      const el = root.current!, s = svg.current!;
      const track = s.querySelector<SVGPathElement>("[data-track]")!, fill = s.querySelector<SVGPathElement>("[data-fill]")!;
      const head = s.querySelector<SVGGElement>("[data-head]")!;
      const reduced = prefersReducedMotion();
      let total = 0, endY = 0, pulsed = false;
      let lut: { l: number; y: number }[] = [];
      const lengthAt = (y: number) => {
        if (y <= 0 || !lut.length) return 0;
        if (y >= endY) return total;
        let i = 0;
        while (i < lut.length - 1 && lut[i + 1].y <= y) i++;
        const a = lut[i], b = lut[i + 1];
        return b.y === a.y ? b.l : a.l + ((y - a.y) / (b.y - a.y)) * (b.l - a.l);
      };
      const update = () => {
        if (!lut.length) return;
        let readY = reduced ? Infinity : innerHeight * THREAD_READING_LINE - el.getBoundingClientRect().top;
        // Contact is near the end of the page: if Send can never reach the reading line, stretch the fill
        // so it arrives exactly when the page can scroll no further.
        const maxScroll = document.documentElement.scrollHeight - innerHeight;
        const topAtEnd = el.getBoundingClientRect().top + scrollY - maxScroll;
        const readAtEnd = innerHeight * THREAD_READING_LINE - topAtEnd;
        if (!reduced && readAtEnd < endY && readAtEnd > 0) readY *= endY / readAtEnd;
        const len = lengthAt(readY);
        fill.style.strokeDashoffset = String(total - len);
        const p = fill.getPointAtLength(Math.max(len, 0.01));
        head.setAttribute("transform", `translate(${p.x} ${p.y})`);
        head.style.opacity = !reduced && len > 0 && len < total ? "1" : "0";
        if (!reduced && !pulsed && len >= total - 0.5) {
          pulsed = true; // the line has arrived: the button answers once
          const end = el.querySelector<HTMLElement>("[data-thread-end]");
          end?.classList.add("is-pulsing");
          setTimeout(() => end?.classList.remove("is-pulsing"), 1000);
        }
      };
      const layout = () => {
        const box = el.getBoundingClientRect();
        const end = el.querySelector<HTMLElement>("[data-thread-end]");
        const content = el.querySelector<HTMLElement>("h2");
        if (!end || !content) return;
        const e = end.getBoundingClientRect(), c = content.getBoundingClientRect();
        const x = Math.max(10, c.left - box.left - 28);
        const ex = e.left - box.left, ey = e.top - box.top + e.height / 2;
        endY = ey;
        const r = Math.min(16, (ex - x) / 2);
        const d = `M${x} 0V${ey - r}Q${x} ${ey} ${x + r} ${ey}H${ex}`;
        s.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
        track.setAttribute("d", d);
        fill.setAttribute("d", d);
        total = fill.getTotalLength();
        fill.style.strokeDasharray = `${total} ${total}`;
        lut = [];
        for (let l = 0; l <= total; l += 4) lut.push({ l, y: fill.getPointAtLength(l).y });
        lut.push({ l: total, y: endY + 0.001 });
        update();
      };
      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(el);
      document.fonts?.ready.then(layout);
      const st = reduced ? undefined : ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: layout });
      return () => { ro.disconnect(); st?.kill(); gsap.killTweensOf(head); };
    },
    { scope: root, dependencies: [state], revertOnUpdate: true },
  );

  // The service picked in Services rides along with the message.
  useEffect(() => {
    const pick = () => setService(sessionStorage.getItem("g2mex:service"));
    const first = requestAnimationFrame(pick);
    addEventListener("hashchange", pick);
    const id = setInterval(pick, 1500); // the Start links set it just before scrolling here
    return () => { cancelAnimationFrame(first); removeEventListener("hashchange", pick); clearInterval(id); };
  }, []);

  const check = (v = values) => {
    const e: Partial<Record<Field, string>> = {};
    if (!v.name.trim()) e.name = contact.fields.name.error;
    if (!EMAIL.test(v.email.trim())) e.email = contact.fields.email.error;
    if (!v.idea.trim()) e.idea = contact.fields.idea.error;
    return e;
  };

  const outcome = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (state === "sent" || state === "failed") outcome.current?.focus({ preventScroll: true });
  }, [state]);

  const submit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = check();
    setErrors(e);
    const first = (["name", "email", "idea"] as Field[]).find((f) => e[f]);
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setState("sending");
    try {
      const data = new FormData(ev.currentTarget);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, service, company: data.get("company") }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      sessionStorage.removeItem("g2mex:service");
    } catch {
      setState("failed");
    }
  };

  const set = (f: Field) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = { ...values, [f]: ev.target.value };
    setValues(v);
    if (errors[f]) setErrors((cur) => ({ ...cur, [f]: check(v)[f] }));
  };

  const input =
    "mt-2 block w-full rounded-input border border-[#646873] bg-night-2 px-3.5 text-body text-bone placeholder:text-night-dim focus-visible:outline-blue-400 aria-[invalid=true]:border-error-night";
  const fieldErr = (f: Field) =>
    errors[f] ? (
      <p id={`c-${f}-err`} className="mt-2 flex gap-2 text-small text-error-night">
        <ErrorIcon />
        {errors[f]}
      </p>
    ) : null;

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="relative isolate mx-[var(--panel-inset)] my-[var(--panel-inset)]">
      {/* the thread's last stretch, ending on Send */}
      <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] size-full overflow-visible">
        <path data-track fill="none" stroke="var(--color-ink-500)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 8" />
        <path data-fill fill="none" stroke="var(--color-blue-400)" strokeWidth="2" strokeLinejoin="round" />
        <g data-head style={{ opacity: 0 }}>
          <circle r="12" fill="var(--color-blue-400)" fillOpacity="0.2" />
          <circle r="6" fill="var(--color-blue-400)" />
        </g>
      </svg>
      <div data-nav-theme="dark" className="rounded-panel bg-night py-[var(--panel-pad)] text-bone">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2 id="contact-title" className="display-l max-w-[14ch] text-balance">
              {contact.headline}
            </h2>
            <p className="mt-5 max-w-[44ch] text-body text-pretty text-night-dim">{contact.body}</p>

            {state === "sent" ? (
              <p ref={outcome} tabIndex={-1} role="status" data-thread-end className="mt-10 flex items-center gap-3 text-title focus:outline-none">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--color-success-night)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 12.5l5 5L19.5 7" />
                </svg>
                {contact.success}
              </p>
            ) : (
              <form ref={form} noValidate onSubmit={submit} className="mt-10 grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block text-small">{contact.fields.name.label}</label>
                    <input
                      id="c-name"
                      name="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={set("name")}
                      placeholder={contact.fields.name.placeholder}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "c-name-err" : undefined}
                      className={`${input} h-[46px]`}
                    />
                    {fieldErr("name")}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-small">{contact.fields.email.label}</label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={set("email")}
                      placeholder={contact.fields.email.placeholder}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "c-email-err" : undefined}
                      className={`${input} h-[46px]`}
                    />
                    {fieldErr("email")}
                  </div>
                </div>
                <div>
                  <label htmlFor="c-idea" className="block text-small">{contact.fields.idea.label}</label>
                  {service && (
                    <span className="mt-2 flex w-fit items-center gap-2 rounded-tag bg-night-line py-1 pr-1 pl-2.5 text-small text-bone">
                      {`${contact.about}: ${service}`}
                      <button
                        type="button"
                        onClick={() => { sessionStorage.removeItem("g2mex:service"); setService(null); }}
                        aria-label={`${contact.removeAbout}: ${service}`}
                        className="grid size-6 place-items-center rounded-full text-night-dim hover:text-bone focus-visible:outline-blue-400"
                      >
                        <svg aria-hidden="true" viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2 2l8 8M10 2l-8 8" /></svg>
                      </button>
                    </span>
                  )}
                  <textarea
                    id="c-idea"
                    name="idea"
                    rows={5}
                    value={values.idea}
                    onChange={set("idea")}
                    placeholder={contact.fields.idea.placeholder}
                    aria-invalid={!!errors.idea}
                    aria-describedby={errors.idea ? "c-idea-err" : undefined}
                    className={`${input} min-h-[120px] resize-y py-3`}
                  />
                  {fieldErr("idea")}
                </div>
                {/* honeypot: hidden from people and from assistive tech */}
                <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button
                    type="submit"
                    data-thread-end
                    disabled={state === "sending"}
                    className="inline-flex h-[46px] items-center rounded-pill bg-blue-500 px-6 text-button text-white transition-colors duration-micro ease-settle hover:bg-blue-600 active:bg-blue-700 focus-visible:outline-white disabled:opacity-70"
                  >
                    {state === "sending" ? contact.sending : contact.send}
                  </button>
                  <p className="text-small text-night-dim">{contact.privacy}</p>
                </div>
                {state === "failed" && (
                  <p ref={outcome} tabIndex={-1} role="alert" className="flex gap-2 text-small text-error-night focus:outline-none">
                    <ErrorIcon />
                    {contact.failed}
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="lg:col-span-6">
            <canvas ref={globe} aria-hidden="true" className="mx-auto block aspect-square w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[540px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
