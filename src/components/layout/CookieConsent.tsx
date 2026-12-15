"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../ui/Icon";

type Prefs = { analytics: boolean; functional: boolean; marketing: boolean };
const KEY = "helios-consent-v1";
const EASE = [0.22, 1, 0.36, 1] as const;

export function readConsent(): (Prefs & { ts: number }) | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const CATEGORIES: { key: keyof Prefs | "necessary"; title: string; text: string }[] = [
  { key: "necessary", title: "Strictly necessary", text: "Security, spam protection and your cookie choice." },
  { key: "analytics", title: "Analytics", text: "Anonymous usage statistics (Google Analytics 4)." },
  { key: "functional", title: "Functional", text: "Embedded calendar booking (Microsoft Bookings)." },
  { key: "marketing", title: "Marketing", text: "Campaign measurement." },
];

/**
 * Opt-in consent manager. First visit: banner with equal-weight Accept / Reject.
 * "Settings" (or the footer link) opens per-category choices. Nothing optional loads before consent.
 */
export function CookieConsent() {
  const [banner, setBanner] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({ analytics: false, functional: false, marketing: false });
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = readConsent();
    if (saved) setPrefs({ analytics: saved.analytics, functional: saved.functional, marketing: saved.marketing });
    else {
      const t = setTimeout(() => setBanner(true), 900);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const open = () => {
      setBanner(false);
      setDialog(true);
    };
    window.addEventListener("helios:cookie-settings", open);
    return () => window.removeEventListener("helios:cookie-settings", open);
  }, []);

  useEffect(() => {
    if (!dialog) return;
    const prev = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector<HTMLElement>("button, input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialog(false);
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button, input, a");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [dialog]);

  const save = (p: Prefs) => {
    localStorage.setItem(KEY, JSON.stringify({ ...p, ts: Date.now() }));
    setPrefs(p);
    setBanner(false);
    setDialog(false);
    window.dispatchEvent(new CustomEvent("helios:consent", { detail: p }));
  };
  const all = { analytics: true, functional: true, marketing: true };
  const none = { analytics: false, functional: false, marketing: false };

  return (
    <>
      <AnimatePresence>
        {banner && (
          <motion.div
            className="cookie"
            role="region"
            aria-label="Cookie consent"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="cookie__text">
              <p className="cookie__title">We use cookies with your permission</p>
              <p>
                Necessary cookies keep the site secure. With your consent we also use analytics to improve the site and a booking calendar.{" "}
                <Link href="/cookie-policy/">Read the cookie policy</Link>.
              </p>
            </div>
            <div className="cookie__actions">
              <button className="cookie__btn cookie__btn--link" onClick={() => setDialog(true)}>
                Settings
              </button>
              <button className="cookie__btn" onClick={() => save(none)}>
                Reject all
              </button>
              <button className="cookie__btn" onClick={() => save(all)}>
                Accept all
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {dialog && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onPointerDown={(e) => e.target === e.currentTarget && setDialog(false)}
          >
            <motion.div
              ref={dialogRef}
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-title"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              data-lenis-prevent
            >
              <div className="modal__head">
                <h2 id="cookie-title" className="h3">
                  Cookie settings
                </h2>
                <button className="icon-btn" aria-label="Close" onClick={() => setDialog(false)}>
                  <Icon name="close" size={20} />
                </button>
              </div>
              <ul className="consent-list">
                {CATEGORIES.map((c) => (
                  <li key={c.key}>
                    <div>
                      <p className="consent-list__title">{c.title}</p>
                      <p className="consent-list__text">{c.text}</p>
                    </div>
                    {c.key === "necessary" ? (
                      <span className="consent-list__always">Always on</span>
                    ) : (
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={prefs[c.key]}
                          onChange={(e) => setPrefs((p) => ({ ...p, [c.key as keyof Prefs]: e.target.checked }))}
                          aria-label={c.title}
                        />
                        <span className="switch__track" aria-hidden="true">
                          <span className="switch__thumb" />
                        </span>
                      </label>
                    )}
                  </li>
                ))}
              </ul>
              <div className="modal__foot">
                <button className="cookie__btn" onClick={() => save(none)}>
                  Reject all
                </button>
                <button className="cookie__btn" onClick={() => save(prefs)}>
                  Save choices
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
