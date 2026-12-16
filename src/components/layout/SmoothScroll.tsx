"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Lenis smooth scrolling (off for reduced motion and touch-first devices). */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      prevent: (node) => node.closest?.("[data-lenis-prevent]") != null,
    });
    window.__lenis = lenis;
    // Run Lenis inside Motion's frame loop, in the update step: the scroll position is set
    // before Motion's scroll-linked styles are written, so the browser never has to
    // recalculate layout in the middle of a frame.
    const loop = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(loop, true);

    // Same-page anchor links: smooth scroll with one fixed header offset.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      history.replaceState(history.state, "", url.hash);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelFrame(loop);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // New page: start at the top (Lenis keeps its own scroll position otherwise).
  useEffect(() => {
    if (window.location.hash) return;
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/**
 * Scroll helper that uses Lenis when it is running. Element targets are converted to a
 * pixel position here, so the offset is applied once (Lenis would otherwise also subtract
 * CSS scroll-padding and scroll-margin).
 */
export function scrollToTarget(target: number | string | HTMLElement, offset = -96) {
  if (typeof window === "undefined") return;
  let top: number;
  if (typeof target === "number") top = target;
  else {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
  }
  if (window.__lenis) window.__lenis.scrollTo(top);
  else window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
