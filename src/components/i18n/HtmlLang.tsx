"use client";

import { useEffect } from "react";

/**
 * The site has one root layout (<html lang="en">). Language pages also wrap their content in
 * an element with the right lang attribute; this sets <html lang> to match while the page is
 * open and puts it back when the visitor leaves.
 */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous;
    };
  }, [lang]);
  return null;
}
