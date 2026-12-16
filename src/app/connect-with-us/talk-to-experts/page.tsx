import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { BookingFlow } from "@/components/forms/BookingFlow";
import { SectionHead } from "@/components/ui/SectionHead";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMetadata(
  {
    title: "Talk to experts: book a 30-minute call",
    description:
      "Book a 30-minute call with a Helios Solutions senior engineer. Bring a question, a project or a problem and leave with a clear next step. No sales script.",
  },
  "/connect-with-us/talk-to-experts/",
);

const EXPECT = [
  { title: "Before", text: "A calendar invite and a short note from your engineer." },
  { title: "During", text: "30 minutes on your goals, constraints and options." },
  { title: "After", text: "A written summary and next step within one working day." },
];

export default function BookingPage() {
  return (
    <>
      <PageHero
        className="hero--contact"
        size="sm"
        crumbs={[{ label: "Contact", href: "/connect-with-us/" }, { label: "Talk to experts" }]}
        eyebrow="Talk to experts"
        title="Book 30 minutes with a senior engineer"
        lead="Book 30 minutes with a Helios Solutions senior engineer. No sales script: bring a question, a project or a problem and leave with a clear next step."
      />
      <section className="section section--tight">
        <div className="container">
          <Suspense fallback={<div className="booking booking--skeleton" aria-hidden="true" />}>
            <BookingFlow />
          </Suspense>
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="What to expect" title="What happens on the call" />
          <Stagger className="expect">
            {EXPECT.map((e, i) => (
              <StaggerItem key={e.title} className="expect__item">
                <span className="expect__num">{i + 1}</span>
                <h3 className="h4">{e.title}</h3>
                <p className="muted">{e.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
