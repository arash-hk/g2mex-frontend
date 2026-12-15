"use client";

import { useId, useState } from "react";
import { workPages } from "@/content/site";
import type { Challenge } from "@/content/work";

function Detail({ c, level }: { c: Challenge; level: "h3" | "h4" }) {
  const H = level;
  const copy = workPages.caseStudy;
  return (
    <div>
      <p className="label text-ink-500">{copy.problem}</p>
      <p className="mt-2 text-body text-ink-500 text-pretty">{c.friction}</p>
      <div className="mt-8 border-t border-ink-200 pt-8">
        <p className="label text-blue-500">{copy.solution}</p>
        <H className="mt-2 text-title text-pretty">{c.heading}</H>
        <p className="mt-3 text-body text-pretty">{c.body}</p>
        <ul role="list" className="mt-6 flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <li key={t} className="label inline-flex h-6 items-center rounded-pill bg-white px-2.5 text-ink-500">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Challenge → what we did. From 1024 a vertical tab rail on the left and the detail on the right
 * (the old site's rail, DESIGN.md › Work pages › Challenges); below, the three follow each other.
 */
export function ChallengeRail({ items }: { items: readonly Challenge[] }) {
  const [on, setOn] = useState(0);
  const uid = useId();
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = items.length;
    const to = e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowUp" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    setOn(to);
    document.getElementById(`${uid}-t${to}`)?.focus();
  };

  return (
    <>
      {/* 1024 and up: tabs */}
      <div className="hidden gap-8 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div role="tablist" aria-orientation="vertical" aria-label={workPages.caseStudy.challenges} className="grid content-start gap-2">
          {items.map((c, i) => (
            <button
              key={c.title}
              id={`${uid}-t${i}`}
              role="tab"
              type="button"
              aria-selected={on === i}
              aria-controls={`${uid}-p`}
              tabIndex={on === i ? 0 : -1}
              onClick={() => setOn(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex cursor-pointer gap-4 rounded-card p-5 text-left transition-colors duration-micro ease-settle ${on === i ? "bg-mist" : "hover:bg-mist/60"}`}
            >
              <span className={`label mt-1 ${on === i ? "text-blue-500" : "text-ink-500"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-button">{c.title}</span>
                <span className="mt-1 block text-small text-ink-500 text-pretty">{c.sub}</span>
              </span>
            </button>
          ))}
        </div>
        {/* every detail sits in the same cell, so the panel keeps the tallest height and nothing below jumps */}
        <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${on}`} className="grid rounded-card bg-mist p-8">
          {items.map((c, i) => (
            <div key={c.title} inert={i !== on} className={`[grid-area:1/1] ${i === on ? "" : "invisible"}`}>
              <Detail c={c} level="h3" />
            </div>
          ))}
        </div>
      </div>

      {/* below 1024: one after another */}
      <ol role="list" className="grid gap-6 lg:hidden">
        {items.map((c, i) => (
          <li key={c.title} className="rounded-card bg-mist p-6">
            <h3 className="flex gap-3 text-button">
              <span className="label mt-1 text-blue-500">{String(i + 1).padStart(2, "0")}</span>
              <span>
                {c.title}
                <span className="mt-1 block text-small font-normal text-ink-500">{c.sub}</span>
              </span>
            </h3>
            <div className="mt-6">
              <Detail c={c} level="h4" />
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
