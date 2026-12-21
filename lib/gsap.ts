"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Flip } from "gsap/Flip";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, Flip, TextPlugin);

/** Media query for users who have not asked the OS to reduce motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** True for mouse/trackpad devices, where hover effects make sense. */
export function hasFinePointer() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

/** Smoothly scroll to a section id (e.g. "contact"), offset for the navbar. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  // <html> has CSS `scroll-behavior: smooth`, which would fight GSAP's
  // frame-by-frame scrolling, so switch it off for the duration.
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  const restore = () => {
    html.style.scrollBehavior = previous;
  };

  if (prefersReducedMotion()) {
    el.scrollIntoView();
    restore();
  } else {
    gsap.to(window, {
      duration: 1.1,
      ease: "power3.inOut",
      scrollTo: { y: el, offsetY: 72 },
      overwrite: "auto",
      onComplete: restore,
      onInterrupt: restore,
    });
  }
  return true;
}

export { gsap, ScrollTrigger, Flip, useGSAP };
