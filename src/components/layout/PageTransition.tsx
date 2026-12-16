"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/*
 * Page transition modelled on cuberto.com:
 *   1. leave  - the current page dims and drifts up while a white sheet slides up from
 *               the bottom and covers the whole screen (header included);
 *   2. route  - once covered, the router navigates (the page was prefetched on click);
 *   3. enter  - the sheet fades off and the new page's content rises into place
 *               (the rise lives in app/template.tsx, the headline words in SplitWords).
 * State lives on <html data-pt="leave|enter">, so the CSS in layout.css drives every frame.
 *
 * Only internal links to another page are taken over. New tabs, modifier clicks,
 * downloads, external links, same-page anchors and query-only changes (filters) behave
 * as before, and so does everything when the visitor prefers reduced motion.
 */

const LEAVE_MS = 520; // sheet travel; keep in step with --pt-leave in layout.css
const ENTER_MS = 740; // sheet fade-out plus its delay; keep in step with --pt-enter and --pt-enter-delay
const STUCK_MS = 6000; // reveal anyway if the route never changes

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const target = useRef<string | null>(null);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const reveal = () => {
    const root = document.documentElement;
    clearTimers();
    target.current = null;
    root.dataset.pt = "enter";
    later(() => {
      delete root.dataset.pt;
    }, ENTER_MS);
  };

  // Take over qualifying link clicks before Next's <Link> sees them.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (e: MouseEvent) => {
      if (reduce.matches || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.hasAttribute("download") || a.hasAttribute("data-no-transition")) return;
      if (a.target && a.target !== "_self") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // anchors and filters stay instant

      e.preventDefault();
      if (target.current) return; // already on the way somewhere

      const href = url.pathname + url.search + url.hash;
      target.current = url.pathname;
      router.prefetch(href);
      document.documentElement.dataset.pt = "leave";
      clearTimers();
      later(() => router.push(href), LEAVE_MS);
      later(reveal, LEAVE_MS + STUCK_MS);
    };

    // Capture on window: runs before React's own listener, so Link sees defaultPrevented.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  // The new page has rendered under the sheet: lift it.
  useEffect(() => {
    if (target.current && document.documentElement.dataset.pt === "leave") {
      // Two frames: let the new page paint (and scroll to top) before the sheet goes.
      requestAnimationFrame(() => requestAnimationFrame(reveal));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Back/forward while covered, or unmount: never leave the sheet up.
  useEffect(() => {
    const onPop = () => {
      if (document.documentElement.dataset.pt === "leave") reveal();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      clearTimers();
      delete document.documentElement.dataset.pt;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="pt-dim" aria-hidden="true" />
      <div className="pt-sheet" aria-hidden="true" />
    </>
  );
}
