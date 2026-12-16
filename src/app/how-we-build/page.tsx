import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { SectionHead } from "@/components/ui/SectionHead";
import { Faq } from "@/components/ui/Faq";
import { ArticleCard } from "@/components/cards/Cards";
import { LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/motion/Counter";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { getArticles } from "@/lib/content";
import type { Section, Faq as FaqItem } from "@/data/types";

export const metadata: Metadata = pageMetadata(
  {
    title: "AI-native software engineering process",
    description:
      "How Helios Solutions builds software: AI tools draft code, tests and docs, and senior engineers design, review and approve every change. See work every sprint.",
  },
  "/how-we-build/",
);

const STATS = [
  { value: "1", label: "senior engineer accountable for each team" },
  { value: "2 wks", label: "sprint rhythm, with a demo every sprint" },
  { value: "100%", label: "of AI-written code reviewed by a person" },
];

const SECTIONS: Section[] = [
  {
    type: "offers",
    eyebrow: "Principles",
    title: "What stays the same on every project",
    items: [
      { title: "AI-assisted development", text: "AI tools for code, tests, reviews and docs, chosen per client policy." },
      { title: "A person approves every change", text: "No AI output ships without review by a named engineer." },
      { title: "Testing built in", text: "Automated unit, API and end-to-end tests run on every change." },
      { title: "Platform and DevOps", text: "CI/CD, infrastructure as code and preview environments from sprint one." },
      { title: "Secure by default", text: "Code scanning, secrets management and dependency checks in the pipeline." },
      { title: "You see the work", text: "Your repository, your backlog, a demo every sprint." },
    ],
  },
  {
    type: "process",
    eyebrow: "Delivery",
    title: "How a project runs",
    intro: "Five stages, each with a clear output you can review before we move on.",
    steps: [
      { title: "Discovery", text: "Goals, users, risks and a first backlog. We agree what success looks like and how we will measure it." },
      { title: "Architecture", text: "A design you can review before we build: components, data, integrations, security and the trade-offs behind each choice." },
      { title: "Build in sprints", text: "Working software every sprint. AI tools draft code and tests; engineers design, review and own every change." },
      { title: "Review and release", text: "Tests, a review gate and a staged release, so nothing reaches your users without a person signing it off." },
      { title: "Run and improve", text: "Monitoring, support and the next roadmap, with the same team that built the product." },
    ],
  },
  {
    type: "models",
    eyebrow: "Ways of working",
    title: "Pick the delivery model that fits the work",
    intro: "Agile, DevOps or fixed scope: we agree the model before the first sprint.",
    items: [
      { title: "Agile (Scrum or Kanban)", text: "Priorities reset every sprint, with a working demo at the end of each one.", bestFor: "scope that will change" },
      { title: "DevOps and continuous delivery", text: "Small, frequent releases through an automated pipeline, with monitoring built in.", bestFor: "products in production that ship often" },
      { title: "Fixed scope", text: "An agreed scope, price and acceptance criteria, delivered in reviewed milestones.", bestFor: "clear scope and acceptance criteria up front" },
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    q: "Which AI tools do your engineers use?",
    a: "We use AI coding assistants, test generators and documentation tools, and we choose them per client. Before the first sprint we agree which tools are allowed, which data they may see and where that data is processed, and we record it in the project set-up.",
  },
  {
    q: "Can our code stay out of AI tools if our policy requires it?",
    a: "Yes. If your policy rules out AI tools, or allows only tools you host or approve, we work that way. The review, testing and delivery process stays the same; only the drafting step changes.",
  },
  {
    q: "Who owns the code and the IP?",
    a: "You do. The code lives in your repository from day one, and ownership of the work product is set out in the contract before the project starts.",
  },
  {
    q: "How do you measure quality and speed?",
    a: "We agree a small set of measures at the start, such as test coverage, defects found after release, lead time for changes and sprint goals met, and we report them in every sprint review so you can see the trend.",
  },
];

export default function HowWeBuildPage() {
  const insights = getArticles(["ai-native-development-the-next-evolution-of-software-engineering", "modern-delivery-and-devops", "architecture-decisions-guide"]);
  return (
    <>
      <PageHero
        className="hero--company"
        crumbs={[{ label: "How we build" }]}
        eyebrow="How we build"
        title="AI-native software engineering, with people accountable for every change"
        highlight={["accountable"]}
        lead="At Helios Solutions, AI tools write first drafts of code, tests and documentation. Senior engineers design, review and approve what ships. You see the work every sprint."
        actions={
          <>
            <Button href="/connect-with-us/talk-to-experts/" magnetic size="lg">
              Book a call
            </Button>
            <Button href="/casestudy/" variant="secondary" size="lg">
              See our work
            </Button>
          </>
        }
      />
      <section className="statbar">
        <div className="container statbar__grid">
          {STATS.map((s) => (
            <div key={s.label} className="statbar__item">
              <Counter value={s.value} className="statbar__value" />
              <span className="statbar__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {SECTIONS.map((s, i) => (
        <SectionRenderer key={s.type} section={s} index={i} />
      ))}

      <section className="section section--mist">
        <div className="container faq-layout">
          <SectionHead eyebrow="FAQ" title="How Helios Solutions builds: questions buyers ask" intro="Plain answers from Helios Solutions engineers. Ask us anything else on a call." />
          <Faq items={FAQS} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Insights" title="From the Software Architecture topic hub" link={{ label: "All Software Architecture articles", href: "/blog/topic/software-architecture/" }} />
          <Stagger className="card-grid card-grid--3">
            {insights.map((a) => (
              <StaggerItem key={a.slug}>
                <ArticleCard a={a} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <LeadForm title="Talk to an engineering lead" service="Software engineering" source="how-we-build" />
    </>
  );
}
