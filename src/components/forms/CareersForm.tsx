"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { TextField, TextArea, SelectField, Checkbox, FileDrop, rules, validate, focusFirstError, rememberSubmission, type Errors } from "./fields";

/** CV application form. Listens for "helios:apply" to preselect a role. */
export function CareersForm({ roles }: { roles: string[] }) {
  const router = useRouter();
  const ref = useRef<HTMLFormElement>(null);
  const [v, setV] = useState({ name: "", email: "", role: "Future openings", message: "", consent: false, alerts: false });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof typeof v>(k: K) => (val: (typeof v)[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  useEffect(() => {
    const on = (e: Event) => setV((p) => ({ ...p, role: (e as CustomEvent<string>).detail }));
    window.addEventListener("helios:apply", on);
    return () => window.removeEventListener("helios:apply", on);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(v, { name: [rules.required("Name")], email: [rules.email], consent: [rules.consent] });
    if (!file) errs.cv = errs.cv ?? "Please attach your CV (PDF or Word)";
    setErrors(errs);
    if (Object.keys(errs).some((k) => errs[k])) {
      requestAnimationFrame(() => focusFirstError(ref.current));
      return;
    }
    setBusy(true);
    rememberSubmission({ name: v.name.split(" ")[0], email: v.email, extra: v.role });
    setTimeout(() => router.push("/thank-you/?intent=careers"), 700);
  };

  return (
    <form ref={ref} className="form-card" onSubmit={submit} noValidate>
      <div className="form-grid">
        <TextField label="Name" name="name" required value={v.name} onChange={set("name")} error={errors.name} placeholder="Your name" autoComplete="name" />
        <TextField label="Email" name="email" type="email" inputMode="email" required value={v.email} onChange={set("email")} error={errors.email} placeholder="you@example.com" autoComplete="email" />
        <SelectField label="Role" name="role" value={v.role} onChange={set("role")} options={[...roles, "Internship", "Future openings"]} className="form-grid__full" />
        <TextArea label="Message" name="message" value={v.message} onChange={set("message")} placeholder="Anything you would like us to know" rows={3} className="form-grid__full" />
        <div className="form-grid__full">
          <FileDrop
            label="CV *"
            file={file}
            onChange={(f, err) => {
              setFile(f);
              setErrors((e) => ({ ...e, cv: err }));
            }}
            error={errors.cv}
            accept={[".pdf", ".doc", ".docx"]}
            help="PDF or Word · max 5 MB"
          />
        </div>
      </div>
      <Checkbox name="alerts" checked={v.alerts} onChange={set("alerts")}>
        Email me when a matching role opens
      </Checkbox>
      <Checkbox name="consent" checked={v.consent} onChange={set("consent")} error={errors.consent}>
        I agree that Helios Solutions stores my CV and details for recruitment. <Link href="/privacy-policy/">Privacy policy</Link>.
      </Checkbox>
      <div className="form-card__foot">
        <Button type="submit" disabled={busy} icon={busy ? null : "arrowRight"} size="lg">
          {busy ? "Sending…" : "Send application"}
        </Button>
        <p className="small muted">
          <Icon name="shield" size={14} /> Files are virus-scanned. We reply to every application.
        </p>
      </div>
    </form>
  );
}
