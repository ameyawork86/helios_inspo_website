"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { TextField, TextArea, SelectField, Checkbox, ChoiceChips, FileDrop, rules, validate, focusFirstError, rememberSubmission, isFreeMail, type Errors } from "./fields";
import { serviceNav } from "@/data/registry";

export const INTENTS = [
  { label: "General inquiry", value: "general" },
  { label: "Request a proposal (RFP)", value: "rfp" },
  { label: "Talk to an expert", value: "talk" },
  { label: "Partnership", value: "partnership" },
  { label: "Careers", value: "careers" },
  { label: "Product support", value: "support" },
  { label: "Start-up or MVP", value: "startup" },
  { label: "Feedback", value: "feedback" },
];

const COUNTRIES = [
  "Austria", "Belgium", "Denmark", "Finland", "France", "Germany", "India", "Ireland", "Italy", "Luxembourg", "Netherlands", "Norway",
  "Poland", "Portugal", "Spain", "Sweden", "Switzerland", "United Kingdom", "United States", "Canada", "Australia", "Other",
];

const TIMELINES = ["As soon as possible", "Within 3 months", "In 3 to 6 months", "Later than 6 months", "Not sure yet"];

const PLACEHOLDER: Record<string, string> = {
  general: "How can we help?",
  talk: "What would you like to discuss with an engineer?",
  partnership: "Your company, your clients and the work you want to partner on",
  support: "Which product, what happened, and how urgent is it?",
  startup: "Your idea, your users and what the first version must do",
  feedback: "What went well, and what should we do better?",
  careers: "Anything you would like us to know",
};

const DEST: Record<string, string> = { rfp: "rfp", partnership: "partnership", careers: "careers" };

/** One contact form for every request; the intent selector changes the fields and the routing. */
export function ContactForm() {
  const router = useRouter();
  const params = useSearchParams();
  const ref = useRef<HTMLFormElement>(null);
  const initial = INTENTS.some((i) => i.value === params.get("intent")) ? (params.get("intent") as string) : "general";
  const [v, setV] = useState({
    intent: initial,
    name: "",
    email: "",
    company: "",
    country: "",
    message: "",
    service: "",
    timeline: "",
    nda: false,
    consent: false,
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const rfp = v.intent === "rfp";

  const set = <K extends keyof typeof v>(k: K) => (val: (typeof v)[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  // Keep ?intent= in the URL so the state can be shared and old form URLs can redirect here.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (v.intent === "general") url.searchParams.delete("intent");
    else url.searchParams.set("intent", v.intent);
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }, [v.intent]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(v, {
      name: [rules.required("Name")],
      email: [v.intent === "careers" ? rules.email : rules.workEmail],
      company: v.intent === "careers" || v.intent === "feedback" ? [] : [rules.required("Company")],
      country: [rules.required("Country")],
      message: [rules.required(rfp ? "Project description" : "Message"), rules.minLen(10, rfp ? "Project description" : "Message")],
      service: rfp ? [rules.required("Service")] : [],
      timeline: rfp ? [rules.required("Start date")] : [],
      consent: [rules.consent],
    });
    setErrors(errs);
    if (Object.keys(errs).some((k) => errs[k])) {
      requestAnimationFrame(() => focusFirstError(ref.current));
      return;
    }
    setBusy(true);
    rememberSubmission({ name: v.name.split(" ")[0], email: v.email });
    setTimeout(() => router.push(`/thank-you/?intent=${DEST[v.intent] ?? "message"}&source=contact`), 700);
  };

  return (
    <form ref={ref} className="form-card contact-form" onSubmit={submit} noValidate>
      <ChoiceChips legend="What is this about?" name="intent" value={v.intent} onChange={set("intent")} options={INTENTS} className="contact-form__intents" />

      <AnimatePresence mode="wait" initial={false}>
        {(v.intent === "talk" || v.intent === "careers") && (
          <motion.p key={v.intent} className="contact-form__hint" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
            <Icon name={v.intent === "talk" ? "calendar" : "upload"} size={16} />
            {v.intent === "talk" ? (
              <>
                Want a time straight away? <Link href="/connect-with-us/talk-to-experts/">Book a 30-minute call</Link>.
              </>
            ) : (
              <>
                Applying for a role? <Link href="/careers/#apply">Send your CV on the careers page</Link>.
              </>
            )}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="form-grid">
        <TextField label="Name" name="name" required value={v.name} onChange={set("name")} error={errors.name} placeholder="Your name" autoComplete="name" />
        <TextField
          label={v.intent === "careers" ? "Email" : "Work email"}
          name="email"
          type="email"
          inputMode="email"
          required
          value={v.email}
          onChange={set("email")}
          error={errors.email}
          placeholder="you@company.com"
          autoComplete="email"
          hint={v.intent !== "careers" && isFreeMail(v.email) ? "A company address helps us route your request faster." : undefined}
        />
        <TextField
          label="Company"
          name="company"
          required={!(v.intent === "careers" || v.intent === "feedback")}
          value={v.company}
          onChange={set("company")}
          error={errors.company}
          placeholder="Company name"
          autoComplete="organization"
        />
        <SelectField label="Country" name="country" required value={v.country} onChange={set("country")} error={errors.country} options={COUNTRIES} placeholder="Select country" />
      </div>

      <AnimatePresence initial={false}>
        {rfp && (
          <motion.div
            key="rfp"
            className="contact-form__rfp"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="form-grid">
              <SelectField
                label="Service"
                name="service"
                required
                value={v.service}
                onChange={set("service")}
                error={errors.service}
                options={[...serviceNav.map((s) => s.name), "Something else"]}
                placeholder="Choose a service"
              />
              <SelectField label="When do you want to start?" name="timeline" required value={v.timeline} onChange={set("timeline")} error={errors.timeline} options={TIMELINES} placeholder="Choose a start" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <TextArea
        label={rfp ? "Project description" : "Message"}
        name="message"
        required
        value={v.message}
        onChange={set("message")}
        error={errors.message}
        placeholder={rfp ? "Goals, users, systems involved, deadlines" : PLACEHOLDER[v.intent]}
        rows={rfp ? 6 : 5}
      />

      <AnimatePresence initial={false}>
        {rfp && (
          <motion.div key="rfp-file" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="contact-form__rfp">
            <FileDrop
              label="Attach your RFP or brief (optional)"
              file={file}
              onChange={(f, err) => {
                setFile(f);
                setErrors((e) => ({ ...e, file: err }));
              }}
              error={errors.file}
            />
            <Checkbox name="nda" checked={v.nda} onChange={set("nda")}>
              Please send an NDA before we share details
            </Checkbox>
          </motion.div>
        )}
      </AnimatePresence>

      <Checkbox name="consent" checked={v.consent} onChange={set("consent")} error={errors.consent}>
        I agree that Helios Solutions stores my details to reply to this request. <Link href="/privacy-policy/">Privacy policy</Link>.
      </Checkbox>
      <div className="form-card__foot">
        <Button type="submit" disabled={busy} icon={busy ? null : "arrowRight"} size="lg">
          {busy ? "Sending…" : rfp ? "Send request" : "Send"}
        </Button>
        <p className="small muted">
          <Icon name="shield" size={14} /> Protected by spam checks. We reply within one working day.
        </p>
      </div>
    </form>
  );
}
