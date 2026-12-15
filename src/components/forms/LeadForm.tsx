"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Reveal } from "../motion/Reveal";
import { TextField, TextArea, SelectField, Checkbox, rules, validate, focusFirstError, rememberSubmission, isFreeMail, type Errors } from "./fields";
import { serviceNav, industryNav } from "@/data/registry";
import Link from "next/link";

const TOPICS = [
  { label: "Talk to an expert", value: "talk" },
  { label: "Request a proposal", value: "rfp" },
  { label: "General inquiry", value: "general" },
  { label: "Partnership", value: "partnership" },
];

/**
 * "Next step" block used at the end of service, industry and case-study pages:
 * reassurance on the left, a short validated form on the right.
 */
export function LeadForm({
  title = "Tell us about your project",
  expertLabel = "Talk to an expert",
  service = "",
  source = "service",
  topic = "talk",
  lead = "A senior engineer replies within one working day. Prefer to talk first? Book a 30-minute call.",
  messagePlaceholder,
  submitLabel = "Send message",
}: {
  title?: string;
  expertLabel?: string;
  service?: string;
  source?: string;
  topic?: string;
  lead?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [v, setV] = useState({ name: "", email: "", company: "", topic, service, message: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof typeof v>(k: K) => (val: (typeof v)[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const serviceOptions = [
    ...serviceNav.map((s) => s.name),
    ...industryNav.map((s) => s.name),
    "Data & analytics",
    "Software engineering",
    "Something else",
  ].filter((x, i, a) => a.indexOf(x) === i);
  if (service && !serviceOptions.includes(service)) serviceOptions.unshift(service);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(v, {
      name: [rules.required("Name")],
      email: [rules.workEmail],
      company: [rules.required("Company")],
      message: [rules.required("Message"), rules.minLen(10, "Message")],
      consent: [rules.consent],
    });
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => focusFirstError(formRef.current));
      return;
    }
    setBusy(true);
    rememberSubmission({ name: v.name.split(" ")[0], email: v.email });
    setTimeout(() => router.push(`/thank-you/?intent=${v.topic === "rfp" || v.topic === "partnership" ? v.topic : "message"}&source=${source}`), 700);
  };

  return (
    <section className="section next-step" id="contact-form" aria-labelledby="next-step-title">
      <div className="container next-step__grid">
        <Reveal className="next-step__copy">
          <span className="eyebrow">Next step</span>
          <h2 className="h2" id="next-step-title">
            {title}
          </h2>
          <p className="lead">{lead}</p>
          <ul className="ticks">
            <li>
              <Icon name="check" size={18} /> No sales script: you talk to an engineer
            </li>
            <li>
              <Icon name="check" size={18} /> NDA on request before you share details
            </li>
            <li>
              <Icon name="check" size={18} /> We say so if another Helios brand fits you better
            </li>
          </ul>
          <Button href="/connect-with-us/talk-to-experts/" variant="secondary" icon="calendar">
            Book a call instead
          </Button>
        </Reveal>

        <Reveal delay={0.1}>
          <form ref={formRef} className="form-card" onSubmit={submit} noValidate>
            <div className="form-grid">
              <TextField label="Name" name="name" required value={v.name} onChange={set("name")} error={errors.name} placeholder="Your name" autoComplete="name" />
              <TextField
                label="Work email"
                name="email"
                type="email"
                inputMode="email"
                required
                value={v.email}
                onChange={set("email")}
                error={errors.email}
                placeholder="you@company.com"
                autoComplete="email"
                hint={isFreeMail(v.email) ? "A company address helps us route your request faster." : undefined}
              />
              <TextField label="Company" name="company" required value={v.company} onChange={set("company")} error={errors.company} placeholder="Company name" autoComplete="organization" />
              <SelectField label="What is this about?" name="topic" value={v.topic} onChange={set("topic")} options={TOPICS} />
              <SelectField
                label="Service"
                name="service"
                value={v.service}
                onChange={set("service")}
                options={serviceOptions}
                placeholder="Choose a service"
                className="form-grid__full"
              />
              <TextArea
                label="Message"
                name="message"
                required
                value={v.message}
                onChange={set("message")}
                error={errors.message}
                placeholder={messagePlaceholder ?? `What are you building, and by when? (${expertLabel.toLowerCase()})`}
                className="form-grid__full"
                rows={4}
              />
            </div>
            <Checkbox name="consent" checked={v.consent} onChange={set("consent")} error={errors.consent}>
              I agree that Helios Solutions stores my details to reply. <Link href="/privacy-policy/">Privacy policy</Link>.
            </Checkbox>
            <div className="form-card__foot">
              <Button type="submit" disabled={busy} icon={busy ? null : "arrowRight"} size="lg">
                {busy ? "Sending…" : submitLabel}
              </Button>
              <p className="small muted">
                <Icon name="shield" size={14} /> Protected by spam checks. We never share your details.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
