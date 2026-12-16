import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { SectionHead } from "@/components/ui/SectionHead";
import { CaseCard } from "@/components/cards/Cards";
import { LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/motion/Marquee";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { getCases } from "@/lib/content";
import type { Section } from "@/data/types";

export const metadata: Metadata = pageMetadata(
  {
    title: "Partner with us: white-label engineering",
    description:
      "Agencies, consultancies and tech firms partner with Helios Solutions for engineering teams in AI, web, mobile and cloud, under their own brand or ours.",
  },
  "/partner-with-us/",
);

const PROMISES = [
  { value: "White-label", label: "delivery under your brand" },
  { value: "1", label: "named lead for every partner" },
  { value: "NDA", label: "before any client details are shared" },
];

const SECTIONS: Section[] = [
  {
    type: "offers",
    eyebrow: "Partnership models",
    title: "Four ways to partner",
    items: [
      { title: "Agency and white-label", text: "We build behind your brand; you own the client relationship." },
      { title: "Referral partners", text: "Introduce clients; we deliver and share the value on agreed terms." },
      { title: "Technology partners", text: "Joint solutions on the platforms we build with, such as Microsoft and AWS." },
      { title: "Strategic alliance", text: "Joint ventures with shared roles and investment." },
    ],
  },
  {
    type: "process",
    eyebrow: "How a partnership runs",
    title: "Our partnership lifecycle",
    steps: [
      { title: "Understand", text: "Your clients, services and gaps: where extra engineering capacity or skills would help you win and deliver." },
      { title: "Advise", text: "Where we add value and how we work together: the model, the team and the commercial terms." },
      { title: "Design and develop", text: "Delivery under the agreed model, with your brand or ours in front of the client." },
      { title: "Support", text: "Ongoing support, account reviews and a named lead who knows your clients." },
    ],
  },
];

const PLATFORMS = ["Microsoft Azure", "AWS", ".NET", "Power BI", "Power Platform", "Python", "React", "Node.js", "Flutter", "Kubernetes", "Shopify", "Magento"];

export default function PartnerPage() {
  const stories = getCases(["webshop-optimisation", "secure-email-service", "concrete-strength-monitoring"]);
  return (
    <>
      <PageHero
        className="hero--company"
        crumbs={[{ label: "Company", href: "/about-us/" }, { label: "Partner with us" }]}
        eyebrow="Partner with us"
        title="Grow your business with an engineering partner behind you"
        highlight={["partner"]}
        lead="Agencies, consultancies and technology companies use Helios Solutions engineering teams to deliver more, under their own brand or ours."
        actions={
          <>
            <Button href="#contact-form" size="lg" magnetic>
              Become a partner
            </Button>
            <Button href="/connect-with-us/talk-to-experts/" variant="secondary" size="lg" icon="calendar">
              Book a call
            </Button>
          </>
        }
      />
      <section className="statbar">
        <div className="container statbar__grid">
          {PROMISES.map((s) => (
            <div key={s.label} className="statbar__item">
              <span className="statbar__value">{s.value}</span>
              <span className="statbar__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {SECTIONS.map((s, i) => (
        <SectionRenderer key={s.type} section={s} index={i} />
      ))}

      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow="Our technology" title="Platforms we work with" center />
        </div>
        <Marquee speed={40}>
          {PLATFORMS.map((p) => (
            <span key={p} className="platform">
              {p}
            </span>
          ))}
        </Marquee>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Partner stories" title="Long-term partnerships" link={{ label: "All case studies", href: "/casestudy/" }} />
          <Stagger className="card-grid card-grid--3">
            {stories.map((c) => (
              <StaggerItem key={c.slug}>
                <CaseCard c={c} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <LeadForm
        title="Become a partner"
        topic="partnership"
        source="partner"
        service="Something else"
        lead="Tell us about your company and the clients you serve. A partnership lead will reply to you."
        messagePlaceholder="Your company, your clients and the work you want to partner on"
        submitLabel="Send partnership request"
      />
    </>
  );
}
