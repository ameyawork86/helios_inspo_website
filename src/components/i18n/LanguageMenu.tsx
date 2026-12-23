"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { languageHref, languageMenu, languageOf } from "@/data/locales";
import { cn } from "@/lib/utils";

/** Language switch: native language names, the same page in the chosen language where it exists. */
export function LanguageMenu({ className, inline = false, onNavigate }: { className?: string; inline?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname() || "/";
  const current = languageOf(pathname);
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const close = (e: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e instanceof PointerEvent && el.contains(e.target as Node)) return;
      el.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const links = (
    <ul className="lang-menu__list">
      {languageMenu.map((l) => (
        <li key={l.code}>
          <Link
            href={languageHref(pathname, l.code)}
            hrefLang={l.hreflang}
            lang={l.hreflang}
            className={cn("lang-menu__link", l.code === current && "is-current")}
            aria-current={l.code === current ? "true" : undefined}
            onClick={onNavigate}
          >
            <span className="lang-menu__code">{l.code.toUpperCase()}</span>
            {l.name}
          </Link>
        </li>
      ))}
    </ul>
  );

  if (inline)
    return (
      <nav className={cn("lang-menu lang-menu--inline", className)} aria-label="Language">
        {links}
      </nav>
    );

  return (
    <details ref={ref} className={cn("lang-menu", className)}>
      <summary className="lang-menu__toggle" aria-label="Choose a language">
        <Icon name="globe" size={16} />
        <span>{current.toUpperCase()}</span>
      </summary>
      {links}
    </details>
  );
}
