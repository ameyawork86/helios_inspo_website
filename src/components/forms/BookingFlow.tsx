"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { TextField, TextArea, SelectField, Checkbox, rules, validate, focusFirstError, rememberSubmission, type Errors } from "./fields";
import { cn } from "@/lib/utils";

const HOST_TZ = "Europe/Zurich";
const SLOTS = ["09:00", "09:30", "10:30", "11:00", "14:00", "14:30", "15:30"];
const TOPICS = ["Generative AI and agents", "Data and analytics", "Build or modernise software", "Cloud", "A dedicated team", "Something else"];
const WEEKS = 4;

/** Local calendar date as YYYY-MM-DD (the format of the ?day= link parameter). */
const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Offset in minutes of `tz` from UTC at the given instant. */
function tzOffset(utcMs: number, tz: string) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(utcMs));
  const g = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return (Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute")) - utcMs) / 60000;
}
/** The instant when it is `hhmm` on `day` in the host time zone. */
function hostInstant(day: Date, hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const guess = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
  return new Date(guess - tzOffset(guess, HOST_TZ) * 60000);
}

function weekDays(offset: number): Date[] {
  const base = new Date();
  base.setHours(12, 0, 0, 0);
  const tomorrow = new Date(base);
  tomorrow.setDate(base.getDate() + 1);
  const monday = new Date(tomorrow);
  const dow = tomorrow.getDay();
  monday.setDate(tomorrow.getDate() + (dow === 0 ? 1 : dow === 6 ? 2 : 1 - dow));
  monday.setDate(monday.getDate() + offset * 7);
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export function BookingFlow() {
  const router = useRouter();
  const params = useSearchParams();
  const ref = useRef<HTMLFormElement>(null);
  const [ready, setReady] = useState(false);
  const [week, setWeek] = useState(0);
  const [day, setDay] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [localTz, setLocalTz] = useState(HOST_TZ);
  const [showHost, setShowHost] = useState(false);
  const [v, setV] = useState({ name: "", email: "", topic: TOPICS[0], notes: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const dir = useRef(1);

  // Client-only: dates depend on "today" and the visitor's time zone.
  useEffect(() => {
    setLocalTz(Intl.DateTimeFormat().resolvedOptions().timeZone || HOST_TZ);
    const qd = params.get("day");
    const qt = params.get("time");
    if (qd) {
      for (let w = 0; w < WEEKS; w++) {
        if (weekDays(w).some((d) => isoDay(d) === qd)) {
          setWeek(w);
          setDay(qd);
          break;
        }
      }
    }
    if (qt && /^\d{4}$/.test(qt)) {
      const t = `${qt.slice(0, 2)}:${qt.slice(2)}`;
      if (SLOTS.includes(t)) setSlot(t);
    }
    setReady(true);
  }, [params]);

  const days = useMemo(() => (ready ? weekDays(week) : []), [ready, week]);
  const tomorrow = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    t.setDate(t.getDate() + 1);
    return t;
  }, []);
  const tz = showHost ? HOST_TZ : localTz;
  const fmtTime = (d: Date) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(d);
  const tzName = (z: string) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: z, timeZoneName: "long" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value ?? z;
  const dayObj = days.find((d) => isoDay(d) === day);
  const chosen = dayObj && slot ? hostInstant(dayObj, slot) : null;
  const summary = chosen
    ? `${new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: tz }).format(chosen)}, ${fmtTime(chosen)} · 30 min · video call`
    : "";
  const monthLabel = days.length ? new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(days[2]) : " ";

  const set = <K extends keyof typeof v>(k: K) => (val: (typeof v)[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(v, { name: [rules.required("Name")], email: [rules.workEmail], consent: [rules.consent] });
    if (!chosen) errs.slot = "Pick a day and a time first";
    setErrors(errs);
    if (Object.keys(errs).some((k) => errs[k])) {
      if (errs.slot) document.getElementById("pick-time")?.scrollIntoView({ behavior: "smooth", block: "center" });
      else requestAnimationFrame(() => focusFirstError(ref.current));
      return;
    }
    setBusy(true);
    rememberSubmission({ name: v.name.split(" ")[0], email: v.email, extra: summary, when: chosen?.toISOString() });
    setTimeout(() => router.push("/thank-you/?intent=booking"), 700);
  };

  return (
    <form ref={ref} className="booking" onSubmit={submit} noValidate>
      <div className="booking__panel" id="pick-time">
        <div className="booking__step">
          <span className="booking__num">1</span>
          <h2 className="h3">Pick a time</h2>
        </div>
        <div className="week">
          <button
            type="button"
            className="pager__btn"
            onClick={() => {
              dir.current = -1;
              setWeek((w) => Math.max(0, w - 1));
            }}
            disabled={week === 0}
            aria-label="Previous week"
          >
            <Icon name="arrowLeft" size={18} />
          </button>
          <p className="week__label" aria-live="polite">
            {monthLabel}
          </p>
          <button
            type="button"
            className="pager__btn"
            onClick={() => {
              dir.current = 1;
              setWeek((w) => Math.min(WEEKS - 1, w + 1));
            }}
            disabled={week === WEEKS - 1}
            aria-label="Next week"
          >
            <Icon name="arrowRight" size={18} />
          </button>
        </div>

        <div className="week__days-wrap">
          <AnimatePresence mode="popLayout" initial={false} custom={dir.current}>
            <motion.div
              key={week + (ready ? "r" : "s")}
              className="week__days"
              role="radiogroup"
              aria-label="Day"
              custom={dir.current}
              initial={{ opacity: 0, x: dir.current * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir.current * -40 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {(days.length ? days : Array.from({ length: 5 }, () => null)).map((d, i) => {
                const past = d ? d < tomorrow : true;
                const id = d ? isoDay(d) : String(i);
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={day === id}
                    disabled={!d || past}
                    className={cn("day", day === id && "is-on", !d && "is-skeleton")}
                    onClick={() => {
                      setDay(id);
                      setErrors((e) => ({ ...e, slot: undefined }));
                    }}
                  >
                    {d && (
                      <>
                        <span className="day__dow">{new Intl.DateTimeFormat("en-GB", { weekday: "short" }).format(d)}</span>
                        <span className="day__num">{d.getDate()}</span>
                      </>
                    )}
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence initial={false}>
          {dayObj && (
            <motion.div key="slots" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="slots-wrap">
              <div className="slots" role="radiogroup" aria-label="Time">
                {SLOTS.map((s, i) => {
                  const inst = hostInstant(dayObj, s);
                  return (
                    <motion.button
                      key={`${day}-${s}`}
                      type="button"
                      role="radio"
                      aria-checked={slot === s}
                      className={cn("slot slot--lg", slot === s && "is-on")}
                      onClick={() => {
                        setSlot(s);
                        setErrors((e) => ({ ...e, slot: undefined }));
                      }}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      {fmtTime(inst)}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {!dayObj && <p className="small muted slots-empty">Choose a day to see available times.</p>}

        <p className="tz-note">
          <Icon name="globe" size={15} /> Times in {showHost ? "Central European Time (our team)" : `your time zone: ${tzName(localTz)}`}{" "}
          {localTz !== HOST_TZ && (
            <button type="button" className="link-btn" onClick={() => setShowHost((x) => !x)}>
              {showHost ? "Show my time zone" : "Show in CET"}
            </button>
          )}
        </p>
        {errors.slot && (
          <p className="field-error" role="alert">
            {errors.slot}
          </p>
        )}
      </div>

      <div className="booking__panel">
        <div className="booking__step">
          <span className="booking__num">2</span>
          <h2 className="h3">Your details</h2>
        </div>
        <div className="form-grid">
          <TextField label="Name" name="name" required value={v.name} onChange={set("name")} error={errors.name} placeholder="Your name" autoComplete="name" />
          <TextField label="Work email" name="email" type="email" inputMode="email" required value={v.email} onChange={set("email")} error={errors.email} placeholder="you@company.com" autoComplete="email" />
          <SelectField label="Topic" name="topic" value={v.topic} onChange={set("topic")} options={TOPICS} className="form-grid__full" />
          <TextArea label="Anything we should read first? (optional)" name="notes" value={v.notes} onChange={set("notes")} placeholder="Context, links, questions" rows={3} className="form-grid__full" maxLength={1000} />
        </div>
        <Checkbox name="consent" checked={v.consent} onChange={set("consent")} error={errors.consent}>
          I agree that Helios Solutions stores my details to arrange this call. <Link href="/privacy-policy/">Privacy policy</Link>.
        </Checkbox>
        <div className="booking__confirm">
          <AnimatePresence mode="wait">
            <motion.p key={summary || "none"} className="booking__summary" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
              <Icon name="calendar" size={16} />
              {summary || "No time picked yet"}
            </motion.p>
          </AnimatePresence>
          <Button type="submit" disabled={busy} icon={busy ? null : "check"} size="lg">
            {busy ? "Booking…" : "Confirm booking"}
          </Button>
        </div>
      </div>
    </form>
  );
}
