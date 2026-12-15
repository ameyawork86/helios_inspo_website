"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "../ui/Icon";
import { cn } from "@/lib/utils";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Newsletter capture. Double opt-in happens in the lead service; here we validate and route. */
export function Newsletter({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter a valid work email, like you@company.com");
      return;
    }
    setError("");
    setBusy(true);
    setTimeout(() => router.push(`/thank-you/?intent=newsletter`), 500);
  };

  return (
    <form className={cn("newsletter", compact && "newsletter--compact", dark && "newsletter--dark")} onSubmit={submit} noValidate>
      <label className="visually-hidden" htmlFor={compact ? "nl-footer" : "nl-main"}>
        Work email
      </label>
      <div className={cn("newsletter__field", error && "has-error")}>
        <Icon name="mail" size={18} />
        <input
          id={compact ? "nl-footer" : "nl-main"}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${compact ? "nl-footer" : "nl-main"}-err` : undefined}
        />
        <button type="submit" disabled={busy} aria-label="Subscribe">
          {busy ? <span className="spinner" /> : compact ? <Icon name="arrowRight" size={18} /> : "Subscribe"}
        </button>
      </div>
      {error && (
        <p className="field-error" id={`${compact ? "nl-footer" : "nl-main"}-err`} role="alert">
          {error}
        </p>
      )}
      {!compact && <p className="newsletter__note">One email a month. Unsubscribe any time. We confirm your subscription by email first.</p>}
    </form>
  );
}
