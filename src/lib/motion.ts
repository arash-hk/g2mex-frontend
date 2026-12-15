"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

let registered = false;

/** Register GSAP plugins once, on the client. */
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  registered = true;
}

/**
 * Motion tokens. Source of truth: DESIGN.md › Motion vocabulary and .impeccable/design.json.
 * Change a value there first, then here.
 */
export const ease = {
  /** Entrances and hover: cubic-bezier(.22, 1, .36, 1) */
  settle: "expo.out",
  /** Scroll-linked motion, state changes, path drawing: cubic-bezier(.65, 0, .35, 1) */
  glide: "power3.inOut",
  /** Leaving only: cubic-bezier(.55, 0, 1, .45) */
  exit: "power3.in",
  /** The thread fill follows the scroll 1:1. */
  scrub: "none",
} as const;

/** Seconds, for GSAP. */
export const dur = {
  micro: 0.16,
  short: 0.32,
  medium: 0.6,
  long: 1.2,
  stagger: 0.06,
  /** Ceiling for any single animation (scroll-scrubbed excepted). */
  maxSingle: 1.6,
  /** Ceiling for the first-load dot assembly in the hero. */
  heroAssembly: 1.8,
} as const;

/** The thread fills to this share of the viewport height. */
export const THREAD_READING_LINE = 0.55;

/** Dot field: pointer radius and maximum push, in px. */
export const DOT_REPEL = { radius: 130, push: 12 } as const;

/** True under the OS setting, or with ?reduced-motion in the URL (QA aid for testing the reduced path). */
export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || new URLSearchParams(window.location.search).has("reduced-motion");
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
