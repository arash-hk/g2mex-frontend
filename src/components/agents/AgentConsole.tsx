"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Pane, Run, RunStep } from "@/content/agent-runs";
import { agentsPage } from "@/content/agents";
import { gsap, useGSAP, registerGsap, prefersReducedMotion } from "@/lib/motion";
import { AgentIcon } from "./AgentIcon";

// world layout (px): main nodes along Y, tools hanging below, the handoff under the last node
const X0 = 150, DX = 320, Y = 300, SUB_Y = Y + 150, HAND_Y = Y + 260, GY = Y + 70;
const HOLD = 4.5; // the last step stays this long so it can be read

const Tick = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2.8 6.2l2.1 2.1 4.3-4.6" /></svg>
);
const Mark = ({ kind }: { kind: "ok" | "bad" | "drop" }) =>
  kind === "bad" ? (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="9" cy="9" r="7.5" /><path d="M6.5 6.5l5 5M11.5 6.5l-5 5" /></svg>
  ) : (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="9" r="7.5" /><path d="M5.8 9.2l2.2 2.2 4.3-4.6" /></svg>
  );

const plain = (body: readonly (string | { hl: string })[]) => body.map((p) => (typeof p === "string" ? p : p.hl)).join("");

/** The output of one step, as markup the timeline animates (data-* hooks). */
function Output({ pane }: { pane: Pane }) {
  switch (pane.type) {
    case "stat":
      return (
        <>
          <div className="ac-big"><span data-n={pane.n} data-from={pane.from ?? 0}>{(pane.from ?? 0).toLocaleString("en")}</span><small>{pane.label}</small></div>
          {pane.cap && <p className="ac-cap">{pane.cap}</p>}
          {pane.bars && (
            <div className="ac-seg">
              {pane.bars.map(([l, v, w], i) => (
                <div key={l} className={i === 0 ? "is-top" : ""}><span>{l}</span><i><b data-w={w} /></i><em>{v.toLocaleString("en")}</em></div>
              ))}
            </div>
          )}
          {pane.note && <p className="ac-cap" data-note>{pane.note}</p>}
        </>
      );
    case "table":
      return (
        <>
          <div className="ac-big"><span data-n={pane.n} data-from={pane.from ?? 0}>{(pane.from ?? 0).toLocaleString("en")}</span><small>{pane.label}</small></div>
          {pane.cap && <p className="ac-cap">{pane.cap}</p>}
          <div className="ac-tbl" data-mode={pane.mode}>
            {pane.rows.map(([a, b, c], i) => (
              <div key={a + i} className="ac-row" data-row data-cut={pane.cut?.includes(i) ? "" : undefined}>
                <span className="ac-nm">{a}</span><span className="ac-meta">{b}</span><span className="ac-sc">{c && <i />}{c}</span>
              </div>
            ))}
          </div>
        </>
      );
    case "checks":
      return (
        <>
          {pane.cap && <p className="ac-cap">{pane.cap}</p>}
          <div className="ac-chk">
            {pane.items.map(([k, t, v]) => (
              <div key={t} data-item className={`is-${k === "bad" ? "bad" : "ok"}`} data-drop={k === "drop" ? pane.dropTo ?? "" : undefined}>
                <Mark kind={k} /><span data-t>{t}</span><span className="ac-v" data-v>{v}</span>
              </div>
            ))}
          </div>
          {pane.doc && (
            <div className="ac-pdf" data-doc>
              <div className="ac-pdf-h"><b>{pane.doc.kicker}</b><span>1 page</span></div>
              <p className="ac-pdf-t">{pane.doc.title}</p>
              <div className="ac-pdf-l">{pane.doc.lines.map(([h, p]) => <p key={h} data-line><b>{h}</b>{p}</p>)}</div>
            </div>
          )}
          {pane.n !== undefined && <div className="ac-big"><span data-n={pane.n} data-from={pane.from ?? 0}>{pane.from ?? 0}</span><small>{pane.label}</small></div>}
        </>
      );
    case "approve":
      return (
        <>
          <div className="ac-approve">
            <p className="ac-approve-t">{pane.title}</p>
            <p className="ac-approve-s">{pane.sub}</p>
            <div className="ac-approve-b"><span className="is-yes" data-yes>{pane.yes}</span><span className="is-no">{pane.no}</span></div>
          </div>
          <p className="ac-cap" data-done>{pane.done}</p>
        </>
      );
    case "email":
      return (
        <>
          <div className="ac-mail">
            <div className="ac-mail-h"><span>To <b>{pane.to}</b></span><span>Subject <b>{pane.subject}</b></span></div>
            <p className="ac-typed" data-typed data-body={JSON.stringify(pane.body)}>{plain(pane.body)}</p>
            {pane.attach && (
              <span className="ac-att" data-att><AgentIcon name="doc" className="size-3.5" />{pane.attach}</span>
            )}
          </div>
          <p className="ac-cap" data-sent>{pane.sent}</p>
        </>
      );
    case "note":
      return (
        <>
          <p className="ac-note" data-note-big>{pane.big}</p>
          <p className="ac-cap" data-note-cap>{pane.cap}</p>
          {pane.tools && (
            <div className="ac-chk" data-note-tools>
              {pane.tools.map((t) => (
                <div key={t} className="is-ok"><Mark kind="ok" /><span>{t}</span><span className="ac-v">read</span></div>
              ))}
            </div>
          )}
        </>
      );
    case "reply":
      return (
        <>
          {pane.from && (
            <div className="ac-notif" data-reply>
              <span className="ac-av">{pane.from.initials}</span>
              <div><p className="ac-who">{pane.from.name}<span>{pane.from.meta}</span></p><p className="ac-msg">{pane.from.msg}</p></div>
            </div>
          )}
          <div className="ac-hand" data-hand>
            <p className="ac-who"><span className="ac-av is-rep">{pane.hand.initials}</span>{pane.hand.who}</p>
            <ul>{pane.hand.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </>
      );
  }
}

/**
 * The agent console (DESIGN.md › Agents › Console): one run of an agent, filmed like a product demo. An
 * n8n-style canvas whose camera follows the work, data travelling along each wire, and an inspector with
 * the real output of each step plus the run log. Plays on its own while on screen (Pause; chapters jump
 * to a step). Each run opens on the whole workflow, then the camera moves in. `bare`: no top bar or frame, and
 * the nodes sit lower, for the home showcase, which puts its own picker and story there. Reduced motion: the finished run, chapters switch without motion.
 */
export function AgentConsole({ run, link, bare = false, className = "" }: { run: Run; link?: { href: string; label: string }; bare?: boolean; className?: string }) {
  const root = useRef<HTMLElement>(null);
  const steps: readonly RunStep[] = run.handoff ? [...run.steps, run.handoff] : run.steps;
  const main = run.steps; // nodes along the row
  const last = main.length - 1;
  const xOf = (i: number) => X0 + i * DX;
  const worldW = xOf(last) + 220;
  const [paused, setPaused] = useState(false);
  const api = useRef<{ toggle: (v: boolean) => void; jump: (i: number) => void }>({ toggle: () => {}, jump: () => {} });

  // wires: between consecutive main nodes, then down into the handoff
  const links = main.slice(0, -1).map((_, i) => {
    const a = xOf(i), b = xOf(i + 1);
    return { d: `M${a + 106} ${Y} C${a + 160} ${Y} ${b - 160} ${Y} ${b - 106} ${Y}`, mx: (a + b) / 2, my: Y - 22, count: main[i].count };
  });
  if (run.handoff) {
    const x = xOf(last);
    links.push({ d: `M${x} ${Y + 39} C${x} ${Y + 120} ${x} ${HAND_Y - 120} ${x} ${HAND_Y - 39}`, mx: x + 56, my: (Y + HAND_Y) / 2, count: main[last].count });
  }

  useGSAP(
    () => {
      registerGsap();
      const el = root.current!;
      const q = <T extends Element = HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)];
      const stage = el.querySelector<HTMLElement>(".ac-stage")!, world = el.querySelector<HTMLElement>(".ac-world")!;
      const vp = el.querySelector<HTMLElement>(".ac-vp")!, cursor = el.querySelector<SVGElement>(".ac-cursor")!, insp = el.querySelector<HTMLElement>(".ac-insp")!;
      const nodes = q(".ac-node"), panes = q(".ac-pane"), chapters = q("[data-chapter]"), bars = q<HTMLElement>("[data-bar]");
      const kEl = el.querySelector("[data-k]")!, nEl = el.querySelector("[data-name]")!, logEl = el.querySelector<HTMLElement>(".ac-log")!;
      const wires = q<SVGPathElement>(".ac-wire-fill").map((fill, i) => ({
        fill, len: fill.getTotalLength(), pk: el.querySelector(`[data-pk="${i}"]`)!, ring: el.querySelector(`[data-ring="${i}"]`)!, count: el.querySelector<HTMLElement>(`[data-count="${i}"]`)!,
      }));
      const reduced = prefersReducedMotion();

      // camera
      const cam = { x: xOf(0), y: GY, s: 1 };
      const base = () => (stage.clientWidth < 700 ? 0.62 : stage.clientWidth < 1000 ? 0.8 : 1.04);
      const wide = () => getComputedStyle(insp).position === "absolute"; // the inspector lies over the canvas
      const free = () => stage.clientWidth - (wide() ? insp.offsetWidth + 20 : 0); // canvas width clear of the inspector
      const apply = () => {
        const fy = stage.clientHeight * (bare && wide() ? 0.6 : 0.5);
        world.style.transform = `translate(${free() * 0.5 - cam.x * cam.s}px, ${fy - cam.y * cam.s}px) scale(${cam.s})`;
      };
      const camTo = (x: number, y = GY, k = 1) => gsap.to(cam, { x, y, s: base() * k, duration: 1.3, ease: "power3.inOut", onUpdate: apply });

      const showPane = (i: number) => {
        panes.forEach((p, k) => p.classList.toggle("is-on", k === i));
        kEl.textContent = `Step ${i + 1} of ${steps.length}`;
        nEl.textContent = steps[i].name;
        chapters.forEach((c, k) => c.setAttribute("aria-current", k === i ? "step" : "false"));
      };
      const nodeState = (i: number, s: "" | "run" | "done") => () => { nodes[i].classList.remove("is-run", "is-done"); if (s) nodes[i].classList.add(`is-${s}`); };
      const toolsOn = (i: number, on: boolean) => () => q(`[data-tool="${i}"]`).forEach((t) => t.classList.toggle("is-on", on));
      const logStep = (i: number) => () => {
        steps[i].log.forEach((line, k) => {
          const d = document.createElement("div");
          d.className = "ac-ll";
          d.textContent = line;
          logEl.appendChild(d);
          gsap.fromTo(d, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, delay: k * 0.35 });
        });
        while (logEl.children.length > 4) logEl.firstElementChild!.remove();
      };
      const countUp = (span: HTMLElement, dur = 1.3) => {
        const o = { v: Number(span.dataset.from) }, to = Number(span.dataset.n);
        return gsap.to(o, { v: to, duration: dur, ease: "power2.out", onUpdate: () => { span.textContent = Math.round(o.v).toLocaleString("en"); } });
      };
      const travel = (w: (typeof wires)[number]) => {
        const t = gsap.timeline(), o = { p: 0 };
        t.set([w.pk, w.ring], { attr: { opacity: 1 } })
          .to(o, { p: 1, duration: 1, ease: "power2.inOut", onUpdate: () => {
            const pt = w.fill.getPointAtLength(o.p * w.len);
            w.pk.setAttribute("cx", String(pt.x)); w.pk.setAttribute("cy", String(pt.y));
            w.ring.setAttribute("cx", String(pt.x)); w.ring.setAttribute("cy", String(pt.y));
            w.fill.style.strokeDashoffset = String(w.len * (1 - o.p));
          } })
          .set([w.pk, w.ring], { attr: { opacity: 0 } })
          .to(w.count, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, "-=.15");
        return t;
      };

      const reset = () => {
        nodes.forEach((n) => n.classList.remove("is-run", "is-done"));
        if (run.handoff) gsap.set(nodes[nodes.length - 1], { opacity: 0.35 });
        wires.forEach((w) => { w.fill.style.strokeDasharray = String(w.len); w.fill.style.strokeDashoffset = String(w.len); gsap.set(w.count, { opacity: 0, scale: 0.6 }); });
        q("[data-tool]").forEach((t) => t.classList.remove("is-on"));
        gsap.set(q("[data-branch]"), { opacity: 0 });
        gsap.set(q("[data-w]"), { scaleX: 0 });
        gsap.set(q("[data-note], [data-done], [data-sent], [data-att]"), { opacity: 0 });
        gsap.set(q('[data-mode="stream"] [data-row]'), { opacity: 0, y: 10 });
        gsap.set(q('[data-mode="filter"] [data-row]'), { opacity: 1, height: 38, marginTop: 0 });
        q("[data-cut]").forEach((r) => r.classList.remove("is-low"));
        gsap.set(q("[data-item]"), { opacity: 0, x: -8 });
        q("[data-drop]").forEach((d) => { d.classList.remove("is-dropped"); d.querySelector("[data-v]")!.textContent = "checking…"; });
        gsap.set(q("[data-doc]"), { opacity: 0, y: 16, scale: 0.96 });
        gsap.set(q("[data-line]"), { opacity: 0 });
        gsap.set(q("[data-yes]"), { scale: 1 });
        gsap.set(cursor, { opacity: 0 });
        q("[data-typed]").forEach((t) => { t.innerHTML = ""; });
        gsap.set(q("[data-reply], [data-hand]"), { opacity: 0, y: 12 });
        q<HTMLElement>("[data-n]").forEach((s) => { s.textContent = Number(s.dataset.from).toLocaleString("en"); });
        logEl.innerHTML = "";
        // open on the whole workflow
        const x0 = xOf(0) - 160, x1 = xOf(last) + 130;
        cam.x = (x0 + x1) / 2; cam.y = GY; cam.s = Math.min(base(), free() / (x1 - x0)); apply();
      };

      // animations per output type; t = when the output starts; returns when the step is done
      const work = (tl: gsap.core.Timeline, i: number, t: number): number => {
        const pane = panes[i], p = steps[i].pane, at = (s: string) => [...pane.querySelectorAll<HTMLElement>(s)];
        const n = at("[data-n]")[0];
        switch (p.type) {
          case "stat":
            if (n) tl.add(countUp(n, 1.5), t);
            tl.to(at("[data-w]"), { scaleX: (_: number, e: HTMLElement) => Number(e.dataset.w), duration: 1.1, stagger: 0.12, ease: "expo.out" }, t + 0.5)
              .to(at("[data-note]"), { opacity: 1, duration: 0.4 }, t + 1.4);
            return t + 2.5;
          case "table":
            if (p.mode === "stream") {
              tl.to(at("[data-row]"), { opacity: 1, y: 0, duration: 0.5, stagger: 0.14, ease: "expo.out" }, t);
              if (n) tl.add(countUp(n, 1.6), t);
              return t + 2.3;
            }
            tl.call(() => at("[data-cut]").forEach((r) => r.classList.add("is-low")), undefined, t + 0.5)
              .to(at("[data-cut]"), { height: 0, opacity: 0, marginTop: -6, duration: 0.6, stagger: 0.12, ease: "power3.inOut" }, t + 1.1)
              .to(q(`[data-branch="${i}"]`), { opacity: 1, duration: 0.4 }, t + 1.2);
            if (n) tl.add(countUp(n, 1.1), t + 1.1);
            return t + 2.4;
          case "checks": {
            tl.to(at("[data-item]"), { opacity: 1, x: 0, duration: 0.45, stagger: 0.3, ease: "expo.out" }, t);
            let end = t + 1.4;
            const drop = at("[data-drop]")[0];
            if (drop) {
              tl.call(() => { drop.classList.add("is-dropped"); drop.querySelector("[data-v]")!.textContent = drop.dataset.drop || "dropped"; }, undefined, t + 1.5)
                .to(q(`[data-branch="${i}"]`), { opacity: 1, duration: 0.4 }, t + 1.5);
              end = t + 2.3;
            }
            if (n) tl.add(countUp(n, 0.6), drop ? t + 1.5 : t + 1);
            if (at("[data-doc]").length) {
              tl.to(at("[data-doc]"), { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "expo.out" }, t + 1.1)
                .to(at("[data-line]"), { opacity: 1, duration: 0.4, stagger: 0.35 }, t + 1.4);
              end = t + 3;
            }
            return end;
          }
          case "approve":
            tl.call(() => {
              const yes = pane.querySelector("[data-yes]")!.getBoundingClientRect(), v = vp.getBoundingClientRect();
              gsap.set(cursor, { left: yes.left - v.left + 44, top: yes.top - v.top + 60, opacity: 0 });
              gsap.to(cursor, { opacity: 1, left: yes.left - v.left + 28, top: yes.top - v.top + 14, duration: 0.9, ease: "power3.inOut" });
            }, undefined, t + 0.3)
              .to(at("[data-yes]"), { scale: 0.94, duration: 0.12, ease: "power2.in" }, t + 1.4)
              .to(at("[data-yes]"), { scale: 1, duration: 0.3, ease: "back.out(3)" }, t + 1.52)
              .to(at("[data-done]"), { opacity: 1, duration: 0.4 }, t + 1.55)
              .to(cursor, { opacity: 0, duration: 0.3 }, t + 2);
            return t + 1.6;
          case "email": {
            const typed = at("[data-typed]")[0], body = JSON.parse(typed.dataset.body!) as (string | { hl: string })[];
            const total = plain(body).length, o = { k: 0 };
            const html = (k: number) => {
              let out = "", left = k;
              for (const part of body) {
                const raw = typeof part === "string" ? part : part.hl, take = Math.min(left, raw.length);
                if (take > 0) out += typeof part === "string" ? raw.slice(0, take) : `<span class="ac-hl">${raw.slice(0, take)}</span>`;
                left -= take;
                if (left <= 0) break;
              }
              return out;
            };
            const dur = Math.min(3.2, Math.max(1.8, total / 55));
            tl.to(o, { k: total, duration: dur, ease: "none", onUpdate: () => { typed.innerHTML = html(Math.round(o.k)) + (o.k < total ? '<span class="ac-caret"></span>' : ""); } }, t)
              .to(at("[data-att]"), { opacity: 1, duration: 0.4 }, t + dur + 0.1)
              .to(at("[data-sent]"), { opacity: 1, duration: 0.4 }, t + dur + 0.5);
            return t + dur + 0.7;
          }
          case "note":
            tl.fromTo(at("[data-note-big]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" }, t)
              .fromTo(at("[data-note-cap]"), { opacity: 0 }, { opacity: 1, duration: 0.5 }, t + 0.3)
              .fromTo(at("[data-note-tools] > div"), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.45, stagger: 0.25, ease: "expo.out" }, t + 0.6);
            return t + 1.9;
          case "reply":
            tl.to(at("[data-reply]"), { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" }, t)
              .to(at("[data-hand]"), { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" }, t + (p.from ? 1.2 : 0.3));
            return t + (p.from ? 1.6 : 0.8);
        }
      };

      // the timeline: one chapter per step; camera and data move while the output already fills
      const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.5 });
      const starts: number[] = [];
      tl.call(reset).call(() => showPane(0));
      steps.forEach((s, i) => {
        const at = i === 0 ? 0.2 : tl.duration();
        starts[i] = at;
        const isHand = run.handoff && i === steps.length - 1;
        tl.call(() => showPane(i), undefined, at).call(logStep(i), undefined, at + 0.2);
        if (i === 0) tl.add(camTo(xOf(0)), at + 0.8); // the whole workflow first, then move in
        if (i > 0) {
          tl.add(isHand ? camTo(xOf(last), bare && wide() ? Y + 73 : Y + 140, 0.92) : camTo(xOf(i)), at).add(travel(wires[i - 1]), at + 0.2);
          if (isHand) tl.to(nodes[i], { opacity: 1, duration: 0.4 }, at);
        }
        tl.call(nodeState(i, "run"), undefined, at + (i > 0 ? 1.1 : 0.3)).call(toolsOn(i, true), undefined, at + (i > 0 ? 1.1 : 0.4));
        const end = work(tl, i, at + (i > 0 ? 0.45 : 0.4));
        tl.call(nodeState(i, "done"), undefined, end);
      });
      tl.to({}, { duration: HOLD });
      const ends = starts.map((_, i) => starts[i + 1] ?? tl.duration());
      tl.eventCallback("onUpdate", () => {
        const t = tl.time();
        bars.forEach((b, i) => gsap.set(b, { scaleX: Math.max(0, Math.min(1, (t - starts[i]) / (ends[i] - starts[i]))) }));
      });

      let userPaused = false, visible = false;
      const sync = () => { if (!reduced && visible && !userPaused) tl.play(); else tl.pause(); };
      api.current.toggle = (v) => { userPaused = v; sync(); };
      api.current.jump = (i) => {
        tl.pause(); reset(); tl.seek(0, true);
        tl.seek(Math.max(0, starts[i] - 0.01), false); // earlier steps finish (their callbacks fire)
        if (reduced) { tl.seek(ends[i] - 0.05, false); tl.pause(); return; }
        sync();
      };

      reset(); showPane(0);
      if (reduced) { tl.seek(tl.duration() - 0.05, false); tl.pause(); }
      const io = new IntersectionObserver(([e]) => { visible = e.intersectionRatio >= 0.35; sync(); }, { threshold: [0, 0.35, 0.7] });
      io.observe(el);
      const onResize = () => { if (tl.time() > 2.5) cam.s = base(); apply(); };
      window.addEventListener("resize", onResize);
      return () => { io.disconnect(); window.removeEventListener("resize", onResize); tl.kill(); };
    },
    { scope: root },
  );

  return (
    <figure ref={root} className={`ac ${bare ? "is-bare" : ""} ${className}`}>
      <figcaption className="sr-only">{run.summary}</figcaption>
      {!bare && <div className="ac-bar">
        <span className="ac-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="ac-title" aria-hidden="true">g2mex / agents / <b>{run.id}</b> · run #0142</span>
        {link && (
          <Link href={link.href} className="ac-link group">
            {link.label}
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-short ease-settle group-hover:translate-x-1"><path d="M1 7h12M8 2l5 5-5 5" /></svg>
          </Link>
        )}
        <span className="ac-live" aria-hidden="true"><i />Running</span>
        <span className="ac-tag" aria-hidden="true">{agentsPage.sample}</span>
      </div>}

      <div className="ac-vp">
        <div className="ac-stage" aria-hidden="true">
          <div className="ac-world" style={{ width: worldW }}>
            <svg className="ac-wires" width={worldW} height={760}>
              {main.map((s, i) =>
                s.tools?.map(([label], k) => {
                  const sx = xOf(i) - 62 + k * 124;
                  return <path key={label} data-tool={i} className="ac-wire-sub" d={`M${sx} ${SUB_Y - 17} C${sx} ${SUB_Y - 60} ${xOf(i)} ${Y + 80} ${xOf(i)} ${Y + 39}`} />;
                }),
              )}
              {links.map((l, i) => (
                <g key={i}>
                  <path className="ac-wire-track" d={l.d} />
                  <path className="ac-wire-fill" d={l.d} />
                  <circle data-ring={i} className="ac-ring" r={9} opacity={0} />
                  <circle data-pk={i} className="ac-pk" r={4.5} opacity={0} />
                </g>
              ))}
            </svg>
            {links.map((l, i) => l.count && <span key={i} data-count={i} className="ac-count" style={{ left: l.mx, top: l.my }}>{l.count}</span>)}
            {steps.map((s, i) => {
              const hand = run.handoff && i === steps.length - 1;
              return (
                <div key={s.name + i} className={`ac-node ${s.kind ? `is-${s.kind}` : ""}`} style={{ left: hand ? xOf(last) : xOf(i), top: hand ? HAND_Y : Y }}>
                  <span className="ac-ic"><AgentIcon name={s.icon} /></span>
                  <span><span className="ac-t">{s.name}</span><span className="ac-s">{s.sub}</span></span>
                  <span className="ac-st"><Tick /></span>
                </div>
              );
            })}
            {main.map((s, i) => s.tools?.map(([label, icon], k) => (
              <span key={label} data-tool={i} className="ac-tool" style={{ left: xOf(i) - 62 + k * 124, top: SUB_Y }}><AgentIcon name={icon} />{label}</span>
            )))}
            {main.map((s, i) => s.branch && <span key={i} data-branch={i} className="ac-branch" style={{ left: xOf(i), top: Y + 70 }}>↳ {s.branch}</span>)}
          </div>
        </div>
        <svg className="ac-cursor" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 1.5l13 6.2-5.6 1.6-2.4 5.4z" fill="#fff" stroke="#0A0B0D" strokeWidth="1.2" strokeLinejoin="round" /></svg>

        <aside className="ac-insp" aria-label="Output of the current step">
          <div className="ac-insp-h">
            <div><p className="ac-k" data-k>Step 1 of {steps.length}</p><p className="ac-n" data-name>{steps[0].name}</p></div>
            <span className="ac-tag">Output</span>
          </div>
          <div className="ac-insp-b">
            {steps.map((s, i) => (
              <div key={s.name + i} className={`ac-pane ${i === 0 ? "is-on" : ""}`}><Output pane={s.pane} /></div>
            ))}
          </div>
          <div className="ac-log" aria-hidden="true" />
        </aside>
      </div>

      <div className="ac-ctrl">
        <button
          type="button"
          className="ac-play"
          aria-pressed={paused}
          aria-label={paused ? "Play the run" : "Pause the run"}
          onClick={() => { const v = !paused; setPaused(v); api.current.toggle(v); }}
        >
          <span>
            {paused ? (
              <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.8v8.4c0 .5.5.8.9.5l6.4-4.2c.4-.3.4-.8 0-1L3.9 1.3c-.4-.3-.9 0-.9.5z" /></svg>
            ) : (
              <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="1" /><rect x="7.4" y="1.5" width="2.6" height="9" rx="1" /></svg>
            )}
          </span>
        </button>
        <ol className="ac-chap" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((s, i) => (
            <li key={s.chapter + i}>
              <button type="button" data-chapter aria-current={i === 0 ? "step" : "false"} onClick={() => api.current.jump(i)}>
                <span className="ac-tr"><b data-bar /></span>
                <span className="ac-lb">{String(i + 1).padStart(2, "0")} {s.chapter}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
