"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { team } from "@/content/site";
import { gsap, prefersReducedMotion } from "@/lib/motion";

const initials = (name: string) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const clamp = gsap.utils.clamp;

/** Strap lengths in px: [below 1024, two rows · from 1024, one row]. Uneven, so the row looks hung by hand; each shows whole words. */
const STRAPS = [[66, 70], [120, 124], [66, 66], [120, 118]] as const;

/**
 * 06d · Team (DESIGN.md › Components › Team; from design T4, 27 Dec 2026). The page's dotted line turns solid across the
 * panel and drops a badge for each person as it passes. Badges swing, lean away from the pointer and can be pulled.
 * Off the live site until every member has a role (content/site.ts › team).
 */
export function Team() {
  const rail = useRef<HTMLUListElement>(null);
  const preview = team.members.length === 0 || team.members.some((m) => !m.role);
  const hidden = preview && process.env.NODE_ENV === "production";

  useEffect(() => {
    const el = rail.current;
    if (el && !prefersReducedMotion()) return hang(el);
  }, []);

  if (hidden) return null;

  return (
    <section id="team" aria-labelledby="team-title" className="mx-[var(--panel-inset)] my-[var(--section-y)]">
      <div className="overflow-hidden rounded-panel bg-mist py-[var(--panel-pad)]">
        <div className="wrap grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="team-title" className="display-l max-w-[14ch] text-balance lg:col-span-7">{team.headline}</h2>
          <p className="max-w-[44ch] text-body text-ink-500 text-pretty lg:col-span-5">
            {team.lead} <span className="motion-reduce:hidden">{team.swing}</span>
          </p>
        </div>

        <ul ref={rail} role="list" className="wrap mt-12 grid grid-cols-2 items-start gap-x-3 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {team.members.map((m, i) => {
            const [small, large] = STRAPS[i % STRAPS.length];
            return (
              <li key={m.name} className="relative">
                {i % 2 === 0 && <Line className={i % 4 === 0 ? "" : "lg:hidden"} />}
                <div
                  data-badge
                  style={{ "--strap": `${small}px`, "--strap-lg": `${large}px` } as CSSProperties}
                  className="group relative mx-auto max-w-[244px] origin-top cursor-grab touch-pan-y select-none active:cursor-grabbing"
                >
                  <Strap />
                  <div data-card className="relative origin-top">
                    <Clip />
                    <div className="relative -mt-[17px] overflow-hidden rounded-[20px] bg-white px-2.5 pt-9 shadow-[0_0_0_1px_rgb(10_11_13/0.05),0_2px_4px_rgb(10_11_13/0.06),0_28px_44px_-22px_rgb(10_11_13/0.38)] lg:rounded-card lg:px-3">
                      <span aria-hidden="true" className="absolute top-3 left-1/2 h-3 w-14 -translate-x-1/2 rounded-pill bg-mist shadow-[inset_0_1.5px_2px_rgb(10_11_13/0.22)]" />
                      <div className="relative aspect-square overflow-hidden rounded-[12px] bg-mist">
                        {m.photo ? (
                          // one look for four different photos; colour comes back for the person you point at
                          <Image
                            src={m.photo}
                            alt=""
                            fill
                            sizes="(min-width: 560px) 220px, 42vw"
                            draggable={false}
                            className="object-cover transition-[filter] duration-medium ease-settle [@media(hover:hover)]:not-group-hover:not-group-focus-within:grayscale"
                          />
                        ) : (
                          <span aria-hidden="true" className="grid size-full place-items-center bg-[radial-gradient(circle,var(--color-ink-300)_1.2px,transparent_1.5px)] bg-[length:12px_12px]">
                            <span className="figure grid size-24 place-items-center rounded-full bg-white text-[32px] text-blue-500">{initials(m.name)}</span>
                          </span>
                        )}
                      </div>
                      <div className="px-1 pt-4 lg:px-1.5">
                        <h3 className="text-[16px] leading-tight font-semibold tracking-[-0.03em] whitespace-nowrap sm:text-[23px]">{m.name}</h3>
                        <p className="mt-1 text-small leading-snug text-ink-500 max-sm:min-h-[2lh]">{m.role || "Role to confirm"}</p>
                      </div>
                      {m.linkedin && (
                        <a
                          href={m.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          draggable={false}
                          aria-label={`${m.name} on LinkedIn (opens in a new tab)`}
                          className="relative mt-3 -mx-2.5 flex h-12 items-center justify-between px-[14px] text-small font-medium text-blue-500 transition-colors duration-micro ease-settle hover:bg-blue-50 focus-visible:-outline-offset-4 lg:-mx-3 lg:px-[18px]"
                        >
                          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-[radial-gradient(circle,var(--color-ink-300)_1px,transparent_1.2px)] bg-[length:7px_2px]" />
                          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-blue-500 transition-transform duration-medium ease-settle group-focus-within:scale-x-100 group-hover:scale-x-100" />
                          LinkedIn
                          <svg aria-hidden="true" width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
                          </svg>
                        </a>
                      )}
                      {/* light on the plastic sleeve; moves as the badge turns */}
                      <span data-shine aria-hidden="true" className="pointer-events-none absolute -inset-y-10 left-1/2 w-1/2 -translate-x-1/2 skew-x-[-18deg] bg-linear-to-r from-transparent via-white/55 to-transparent opacity-0" />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {preview && <p className="label wrap mt-8 text-ink-500">Preview only · hidden on the live site until every role is added</p>}
      </div>
    </section>
  );
}

/** The line the badges hang from: dots, then solid blue. Runs past both edges of the panel, which clips it. */
function Line({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute top-0 -left-[50vw] h-1 w-[200vw] ${className}`}>
      <span className="absolute inset-0 bg-[radial-gradient(circle,var(--color-ink-300)_1.7px,transparent_2px)] bg-[length:11px_4px]" />
      <span data-line className="absolute inset-0 origin-left bg-blue-500" />
    </span>
  );
}

function Strap() {
  return (
    <div data-strap aria-hidden="true" className="relative mx-auto h-[var(--strap)] w-[26px] origin-top overflow-hidden rounded-t-[3px] bg-blue-500 shadow-[inset_3px_0_0_-1.5px_rgb(255_255_255/0.28),inset_-3px_0_0_-1.5px_rgb(255_255_255/0.28)] lg:h-[var(--strap-lg)]">
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[12px] leading-none font-bold tracking-[0.02em] whitespace-pre text-white [writing-mode:vertical-rl]">
        {"G2MEX    G2MEX"}
      </span>
    </div>
  );
}

/** Crimp, swivel and hook. The hook ends inside the badge's slot. */
function Clip() {
  return (
    <svg aria-hidden="true" width="40" height="46" viewBox="0 0 40 46" fill="none" className="relative z-[1] mx-auto -mt-1 block">
      <rect x="5" y="0" width="30" height="11" rx="3" fill="var(--color-ink-700)" />
      <path d="M9 3.5h22" stroke="#fff" strokeOpacity=".28" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="16.500" y="11" width="7" height="6" rx="1.500" fill="var(--color-ink-500)" />
      <path d="M20 17c-6 0-8 4-8 8.500v8a8 8 0 0 0 16 0V26" stroke="var(--color-ink-400)" strokeWidth="4" strokeLinecap="round" />
      <path d="M20 17c5 0 8 3 8 7" stroke="var(--color-ink-500)" strokeWidth="4" strokeLinecap="round" />
      <path d="M12.800 25.500v8" stroke="#fff" strokeOpacity=".5" strokeWidth="1.200" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The badges' physics. The strap is a pendulum, the badge a second, stiffer one hanging from the clip, and the strap
 * gives a little when pulled. Runs only while the section is on screen.
 */
function hang(root: HTMLElement) {
  const stop = new AbortController();
  const on = { signal: stop.signal };
  const one = <T extends Element>(el: Element, s: string) => el.querySelector<T>(s) as T & HTMLElement;

  const badges = Array.from(root.querySelectorAll<HTMLElement>("[data-badge]"), (el) => {
    const strap = one<HTMLElement>(el, "[data-strap]");
    return {
      el, strap, card: one<HTMLElement>(el, "[data-card]"), shine: one<HTMLElement>(el, "[data-shine]"),
      length: strap.offsetHeight, dropped: false,
      angle: 0, speed: 0, // strap
      tilt: 0, tiltSpeed: 0, // badge, from the strap
      pull: 0, pullSpeed: 0, // px the strap is longer (or shorter) than at rest
      turn: 0,
    };
  });
  type Badge = (typeof badges)[number];
  let held: { b: Badge; id: number; offset: number; x: number; y: number; dragging: boolean } | null = null;
  let dragged = false;
  const kick = window.matchMedia("(max-width: 1023px)").matches ? 0.6 : 1.4;

  const angleTo = (b: Badge, e: PointerEvent) => {
    const box = b.el.parentElement!.getBoundingClientRect();
    return Math.atan2(box.left + box.width / 2 - e.clientX, Math.max(60, e.clientY - box.top));
  };
  const draw = (b: Badge) => {
    b.el.style.transform = `perspective(1400px) rotate(${b.angle}rad) rotateY(${b.turn}deg)`;
    b.strap.style.transform = `scaleY(${Math.max(0, 1 + b.pull / b.length)})`;
    b.card.style.transform = `translateY(${b.pull}px) rotate(${b.tilt}rad)`;
    b.shine.style.opacity = String(Math.min(1, Math.abs(b.turn) / 12));
    b.shine.style.transform = `translateX(${-50 + b.turn * 9}%) skewX(-18deg)`;
  };

  // before the line arrives: strap rolled up, badge out of sight
  const lines = Array.from(root.querySelectorAll<HTMLElement>("[data-line]")).filter((l) => l.offsetParent);
  gsap.set(lines, { scaleX: 0 });
  for (const b of badges) {
    b.pull = -b.length;
    b.el.style.opacity = "0";
    draw(b);
  }
  const drop = (b: Badge) => {
    b.dropped = true;
    b.speed = -kick; // all the same way, along with the line, so neighbours never cross
    gsap.to(b.el, { opacity: 1, duration: 0.16 });
  };
  const intro = gsap.timeline({ paused: true });
  lines.forEach((line, row) => {
    const track = line.parentElement!.getBoundingClientRect();
    const panel = root.parentElement!.getBoundingClientRect();
    const at = (x: number) => (x - track.left) / track.width;
    const mine = badges.filter((b) => Math.abs(b.el.parentElement!.offsetTop - line.closest("li")!.offsetTop) < 4);
    const state = { p: at(panel.left) };
    intro.to(state, {
      p: at(panel.right),
      duration: 1.3,
      ease: "power2.inOut",
      onUpdate() {
        line.style.transform = `scaleX(${state.p})`;
        for (const b of mine) {
          const box = b.el.parentElement!.getBoundingClientRect();
          if (!b.dropped && state.p >= at(box.left + box.width / 2)) drop(b);
        }
      },
    }, row * 0.45);
  });

  for (const b of badges) {
    b.el.addEventListener("pointerdown", (e) => {
      dragged = false;
      if (e.button === 0) held = { b, id: e.pointerId, offset: angleTo(b, e) - b.angle, x: e.clientX, y: e.clientY - b.pull, dragging: false };
    }, on);
    b.el.addEventListener("pointermove", (e) => {
      if (!held) {
        if (e.pointerType === "mouse") b.speed = clamp(-3, 3, b.speed - e.movementX * 0.01);
        return;
      }
      if (held.b !== b) return;
      // a small move is still a click, so the LinkedIn link keeps working
      if (!held.dragging && Math.hypot(e.clientX - held.x, e.clientY - held.y) > 6) {
        held.dragging = dragged = true;
        b.el.setPointerCapture(e.pointerId);
        for (const o of badges) o.el.parentElement!.style.zIndex = o === b ? "1" : "";
      }
      if (!held.dragging) return;
      const next = clamp(-0.85, 0.85, angleTo(b, e) - held.offset);
      b.speed = clamp(-7, 7, (next - b.angle) * 22);
      b.angle = next;
      const y = e.clientY - held.y;
      b.pull = y > 0 ? 46 * (1 - Math.exp(-y / 110)) : Math.max(-14, y * 0.12);
      b.pullSpeed = 0;
    }, on);
    b.el.addEventListener("click", (e) => { if (dragged) e.preventDefault(); }, { ...on, capture: true });
    b.el.addEventListener("focusin", () => { b.speed -= 0.7; }, on);
  }
  const release = (e: PointerEvent) => { if (held?.id === e.pointerId) held = null; };
  window.addEventListener("pointerup", release, on);
  window.addEventListener("pointercancel", release, on);

  const tick = (_: number, ms: number) => {
    const s = Math.min(0.033, ms / 1000);
    for (const b of badges) {
      if (!b.dropped) continue;
      const before = b.speed;
      if (!(held?.dragging && held.b === b)) {
        b.speed += (-15 * Math.sin(b.angle) - 1.05 * b.speed) * s;
        b.angle += b.speed * s;
        b.pullSpeed += (-190 * b.pull - 13 * b.pullSpeed) * s;
        b.pull = Math.max(-b.length, b.pull + b.pullSpeed * s);
      }
      b.tiltSpeed += (-70 * b.tilt - 5 * b.tiltSpeed) * s - (b.speed - before) * 0.55;
      b.tilt = clamp(-0.3, 0.3, b.tilt + b.tiltSpeed * s);
      b.turn += (clamp(-26, 26, b.speed * 12) - b.turn) * 0.1;
      draw(b);
    }
  };
  let onScreen = false;
  const watch = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting === onScreen) return;
    onScreen = entry.isIntersecting;
    if (onScreen) {
      intro.play();
      gsap.ticker.add(tick);
    } else {
      intro.pause();
      gsap.ticker.remove(tick);
    }
  }, { threshold: 0.2 });
  watch.observe(root);
  // strap lengths change at 1024
  const measure = new ResizeObserver(() => { for (const b of badges) b.length = b.strap.offsetHeight || b.length; });
  measure.observe(root);

  return () => {
    stop.abort();
    watch.disconnect();
    measure.disconnect();
    intro.kill();
    gsap.ticker.remove(tick);
    gsap.set(root.querySelectorAll("[data-line]"), { clearProps: "transform" });
    for (const b of badges) {
      gsap.killTweensOf(b.el);
      for (const part of [b.strap, b.card, b.shine]) part.removeAttribute("style");
      b.el.style.transform = b.el.style.opacity = b.el.parentElement!.style.zIndex = "";
    }
  };
}
