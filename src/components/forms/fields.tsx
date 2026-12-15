"use client";

import { useId, useRef, useState, type ChangeEvent, type DragEvent, type ReactNode } from "react";
import { Icon } from "../ui/Icon";
import { cn } from "@/lib/utils";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|icloud|aol|proton|protonmail|gmx)\./i;

export type Errors = Record<string, string | undefined>;

export const rules = {
  required: (label: string) => (v: unknown) => (typeof v === "string" ? v.trim() : v) ? undefined : `${label} is required`,
  email: (v: unknown) => (!v ? "Email is required" : EMAIL_RE.test(String(v).trim()) ? undefined : "Enter a valid email, like you@company.com"),
  workEmail: (v: unknown) =>
    !v ? "Work email is required" : !EMAIL_RE.test(String(v).trim()) ? "Enter a valid email, like you@company.com" : undefined,
  consent: (v: unknown) => (v ? undefined : "Please agree so we can store your details and reply"),
  minLen: (n: number, label: string) => (v: unknown) => (String(v ?? "").trim().length >= n ? undefined : `${label}: please write at least ${n} characters`),
};

/** Soft hint (not an error) when someone uses a personal mailbox. */
export const isFreeMail = (v: string) => FREE_MAIL.test(v);

export function validate<T extends Record<string, unknown>>(values: T, schema: Partial<Record<keyof T, ((v: unknown) => string | undefined)[]>>): Errors {
  const out: Errors = {};
  for (const key in schema) {
    for (const rule of schema[key] ?? []) {
      const msg = rule(values[key]);
      if (msg) {
        out[key] = msg;
        break;
      }
    }
  }
  return out;
}

/** Focus and scroll to the first invalid field after a failed submit. */
export function focusFirstError(form: HTMLFormElement | null) {
  const el = form?.querySelector<HTMLElement>("[aria-invalid='true'], .has-error button, .has-error input");
  if (el) {
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

type BaseProps = { label: string; name: string; error?: string; hint?: ReactNode; required?: boolean; className?: string };

export function TextField({
  label,
  name,
  error,
  hint,
  required,
  className,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: BaseProps & {
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "url";
}) {
  const id = useId();
  return (
    <div className={cn("field", error && "has-error", value && "has-value", className)}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className="field__control"
      />
      {error ? (
        <p className="field-error" id={`${id}-err`}>
          {error}
        </p>
      ) : hint ? (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextArea({
  label,
  name,
  error,
  hint,
  required,
  className,
  value,
  onChange,
  placeholder,
  rows = 5,
  maxLength = 2000,
}: BaseProps & { value: string; onChange: (v: string) => void; placeholder?: string; rows?: number; maxLength?: number }) {
  const id = useId();
  return (
    <div className={cn("field", error && "has-error", className)}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={error ? `${id}-err` : `${id}-count`}
        className="field__control field__control--area"
        data-lenis-prevent
      />
      <div className="field__foot">
        {error ? (
          <p className="field-error" id={`${id}-err`}>
            {error}
          </p>
        ) : (
          <p className="field__hint">{hint}</p>
        )}
        <span className="field__count" id={`${id}-count`}>
          {value.length}/{maxLength}
        </span>
      </div>
    </div>
  );
}

export function SelectField({
  label,
  name,
  error,
  required,
  className,
  value,
  onChange,
  options,
  placeholder,
}: BaseProps & { value: string; onChange: (v: string) => void; options: (string | { label: string; value: string })[]; placeholder?: string }) {
  const id = useId();
  return (
    <div className={cn("field", error && "has-error", className)}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="field__select">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-required={required}
          aria-describedby={error ? `${id}-err` : undefined}
          className="field__control"
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => {
            const opt = typeof o === "string" ? { label: o, value: o } : o;
            return (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            );
          })}
        </select>
        <Icon name="chevronDown" size={18} />
      </div>
      {error && (
        <p className="field-error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Checkbox({
  name,
  checked,
  onChange,
  children,
  error,
}: {
  name: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
  error?: string;
}) {
  const id = useId();
  return (
    <div className={cn("check", error && "has-error")}>
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
      />
      <label htmlFor={id}>
        <span className="check__box" aria-hidden="true">
          <Icon name="check" size={14} />
        </span>
        <span>{children}</span>
      </label>
      {error && (
        <p className="field-error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Single-choice chips (radio group), e.g. intent or budget. */
export function ChoiceChips({
  legend,
  name,
  value,
  onChange,
  options,
  error,
  className,
}: {
  legend: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
  error?: string;
  className?: string;
}) {
  return (
    <fieldset className={cn("choices", error && "has-error", className)}>
      <legend className="field__label">{legend}</legend>
      <div className="choices__list">
        {options.map((o) => (
          <label key={o.value} className={cn("choice", value === o.value && "is-on")}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="field-error">{error}</p>}
    </fieldset>
  );
}

const ACCEPT = [".doc", ".docx", ".pdf", ".ppt", ".pptx", ".jpg", ".jpeg", ".png"];

/** Drag-and-drop file field with type and size checks (max 5 MB). */
export function FileDrop({
  label,
  file,
  onChange,
  error,
  accept = ACCEPT,
  maxMb = 5,
  help,
}: {
  label: string;
  file: File | null;
  onChange: (f: File | null, err?: string) => void;
  error?: string;
  accept?: string[];
  maxMb?: number;
  help?: string;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const take = (f: File | undefined) => {
    if (!f) return;
    const ext = "." + (f.name.split(".").pop() ?? "").toLowerCase();
    if (!accept.includes(ext)) return onChange(null, `That file type isn't accepted. Use ${accept.join(", ")}`);
    if (f.size > maxMb * 1024 * 1024) return onChange(null, `That file is larger than ${maxMb} MB`);
    onChange(f);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    take(e.dataTransfer.files?.[0]);
  };

  return (
    <div className={cn("field", error && "has-error")}>
      <span className="field__label" id={`${id}-l`}>
        {label}
      </span>
      {file ? (
        <div className="file-chip">
          <Icon name="file" size={20} />
          <span className="file-chip__name">{file.name}</span>
          <span className="file-chip__size">{(file.size / 1024 / 1024).toFixed(1)} MB</span>
          <button type="button" onClick={() => onChange(null)} aria-label={`Remove ${file.name}`}>
            <Icon name="close" size={16} />
          </button>
        </div>
      ) : (
        <div
          className={cn("drop", drag && "is-drag")}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
        >
          <Icon name="upload" size={22} />
          <p>
            Drop a file or{" "}
            <button type="button" className="drop__browse" onClick={() => input.current?.click()} aria-describedby={`${id}-l`}>
              browse
            </button>
          </p>
          <p className="drop__help">{help ?? `${accept.map((a) => a.slice(1)).join(", ")} · max ${maxMb} MB`}</p>
          <input ref={input} type="file" accept={accept.join(",")} hidden onChange={(e) => take(e.target.files?.[0])} />
        </div>
      )}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

/** Stores the visitor's first name for the thank-you page (kept out of the URL). */
export function rememberSubmission(data: { name?: string; email?: string; extra?: string; when?: string }) {
  try {
    sessionStorage.setItem("helios-submission", JSON.stringify(data));
  } catch {
    /* storage may be disabled; the thank-you page has a generic fallback */
  }
}
