"use client";

import { motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";

type Variant = { headline: string; body: (n: string, e: string) => string; next: string; cta?: "calendar" };

const VARIANTS: Record<string, Variant> = {
  message: {
    headline: "Thanks. Your request is on its way.",
    body: (n, e) => `${n}a senior engineer will reply to ${e} within one working day. We have sent a copy of your message to your inbox.`,
    next: "Reply within one working day",
  },
  rfp: {
    headline: "Thanks. We have your brief.",
    body: (n, e) => `${n}we are reading your brief now. We will email ${e} to arrange a proposal call.`,
    next: "A proposal call, arranged by email",
  },
  booking: {
    headline: "Your call is booked.",
    body: (n, e) => `${n}a calendar invite is on its way to ${e}. Your engineer will send a short note before the call.`,
    next: "Calendar invite sent",
    cta: "calendar",
  },
  partnership: {
    headline: "Thanks for reaching out.",
    body: (n, e) => `${n}our partnership lead will reply to ${e} to talk about how we can work together.`,
    next: "Partnership lead replies",
  },
  careers: {
    headline: "Thanks for applying.",
    body: (n, e) => `${n}we have your CV. We reply to every application, so watch ${e} for our answer.`,
    next: "We reply to every application",
  },
  newsletter: {
    headline: "Check your inbox to confirm.",
    body: () => "We have sent you a confirmation link. Click it and your first email arrives with the next issue.",
    next: "Double opt-in link sent",
  },
};

function icsHref(iso: string) {
  const start = new Date(iso);
  const end = new Date(start.getTime() + 30 * 60000);
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Helios Solutions//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${f(start)}@heliossolutions.co`,
    `DTSTAMP:${f(new Date())}`,
    `DTSTART:${f(start)}`,
    `DTEND:${f(end)}`,
    "SUMMARY:Call with a Helios Solutions engineer",
    "DESCRIPTION:30-minute video call. The meeting link is in the invite we emailed you.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;
}

export function ThankYou() {
  const params = useSearchParams();
  const intent = params.get("intent") ?? "message";
  const v = VARIANTS[intent] ?? VARIANTS.message;
  const [who, setWho] = useState<{ name?: string; email?: string; extra?: string; when?: string }>({});

  useEffect(() => {
    try {
      setWho(JSON.parse(sessionStorage.getItem("helios-submission") ?? "{}"));
    } catch {
      /* ignore */
    }
  }, []);

  const name = who.name ? `${who.name}, ` : "";
  const email = who.email ?? "your inbox";
  const body = v.body(name, email);

  return (
    <div className="thanks">
      <motion.svg className="thanks__check" viewBox="0 0 80 80" aria-hidden="true" initial="hidden" animate="show">
        <motion.circle cx="40" cy="40" r="36" fill="none" strokeWidth="3" variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.7, ease: "easeOut" } } }} />
        <motion.path d="M25 41l10 10 20-22" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { delay: 0.55, duration: 0.45, ease: "easeOut" } } }} />
      </motion.svg>
      <motion.h1 className="h1 thanks__title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
        {v.headline}
      </motion.h1>
      <motion.p className="lead thanks__lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }}>
        {body.charAt(0).toUpperCase() + body.slice(1)}
      </motion.p>
      {intent === "booking" && who.extra && (
        <motion.p className="thanks__slot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <Icon name="calendar" size={18} /> {who.extra}
        </motion.p>
      )}
      <motion.div className="thanks__cards" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }}>
        <div className="thanks__card">
          <Icon name="mail" size={22} />
          <strong>Check your inbox</strong>
          <span>{v.next}.</span>
        </div>
        {intent === "booking" ? (
          <div className="thanks__card">
            <Icon name="calendar" size={22} />
            <strong>Add it to your calendar</strong>
            {who.when ? (
              <a href={icsHref(who.when)} download="helios-call.ics">
                Download .ics file
              </a>
            ) : (
              <span>Use the invite we emailed you.</span>
            )}
          </div>
        ) : (
          <div className="thanks__card">
            <Icon name="calendar" size={22} />
            <strong>Want to talk sooner?</strong>
            <span>Book a 30-minute call.</span>
          </div>
        )}
        <div className="thanks__card">
          <Icon name="layers" size={22} />
          <strong>While you wait</strong>
          <span>See work like yours.</span>
        </div>
      </motion.div>
      <motion.div className="btn-row btn-row--center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        {intent !== "booking" && (
          <Button href="/connect-with-us/talk-to-experts/" size="lg" icon="calendar">
            Book a call
          </Button>
        )}
        <Button href="/casestudy/" variant="secondary" size="lg">
          See case studies
        </Button>
      </motion.div>
    </div>
  );
}
