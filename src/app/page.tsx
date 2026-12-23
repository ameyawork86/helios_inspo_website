import type { Metadata } from "next";
import Link from "next/link";
import { AnswerBlock } from "@/components/sections/AnswerBlock";
import { pageMetadata } from "@/lib/seo";
import { homeAlternates } from "@/data/locales";
import { ServicesStack, type StackItem } from "@/components/sections/ServicesStack";
import { ProcessStepper } from "@/components/sections/ProcessStepper";
import { HoverSlider } from "@/components/sections/HoverSlider";
import { CtaMarquee } from "@/components/sections/CtaMarquee";
import { SplitWords, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { Marquee } from "@/components/motion/Marquee";
import { SpotlightGrid } from "@/components/motion/Spotlight";
import { Button, ArrowLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { Icon } from "@/components/ui/Icon";
import { CaseCard, ArticleCard } from "@/components/cards/Cards";
import { getCases, getArticles } from "@/lib/content";
import { HeroOrb } from "@/components/sections/HeroOrb";
import { TestimonialGlobe } from "@/components/ui/testimonial-globe";
import { groupOffices } from "@/data/company";

// Home: the audit's target query is "custom software and AI development company".
const homeMeta = pageMetadata(
  {
    title: "Software, AI and IT consulting company | Helios Solutions",
    absolute: true,
    description:
      "Helios Solutions builds custom software, data platforms and AI for businesses in Europe and North America. Founded in 2006, 200+ people. Talk to an engineer.",
  },
  "/",
);
export const metadata: Metadata = { ...homeMeta, alternates: { canonical: "/", languages: homeAlternates } };

const intents = [
  { title: "Add AI to a product or process", text: "AI audits, AI integration, custom AI and agents", href: "/ai-consulting/", icon: "spark" as const },
  { title: "Build or modernise software", text: "Products, web, mobile, legacy and cloud", href: "/software-product-engineering/", icon: "code" as const },
  { title: "Extend your team", text: "Engineers who work only for you", href: "/talent-on-demand/", icon: "users" as const },
];

const stats = [
  { value: "2006", label: "founded in Vadodara, India" },
  { value: "200+", label: "people across the group" },
  { value: "400+", label: "projects delivered" },
  { value: "12", label: "countries served" },
];

const stack: StackItem[] = [
  {
    title: "Generative & agentic AI",
    text: "AI consulting and audits, AI integration, LLM applications, retrieval (RAG) and AI agents, built into the systems you already run.",
    href: "/generative-ai/",
    cta: "Explore GenAI services",
    image: "ai-cubes",
    chips: [
      { label: "AI consulting & audits", href: "/ai-consulting/" },
      { label: "LLM apps", href: "/generative-ai/" },
      { label: "Artificial intelligence", href: "/artificial-intelligence/" },
      { label: "AI governance", href: "/blog/topic/ai-governance/" },
    ],
  },
  {
    title: "Data & analytics",
    text: "Data platforms, Power BI reporting and IoT data, so teams trust the numbers they use.",
    href: "/big-data-analytics/",
    cta: "Explore data services",
    image: "dashboard-dark",
    chips: [
      { label: "Big data & analytics", href: "/big-data-analytics/" },
      { label: "Internet of Things", href: "/internet-of-things/" },
      { label: "Microsoft", href: "/microsoft-application-development/" },
    ],
  },
  {
    title: "Software engineering & modernisation",
    text: "Products, web and mobile apps, e-commerce, and moving legacy systems to the cloud.",
    href: "/software-product-engineering/",
    cta: "Explore engineering",
    image: "code-glasses",
    chips: [
      { label: "Web applications", href: "/web-application-development/" },
      { label: "Mobile apps", href: "/mobile-app-development/" },
      { label: "Legacy modernisation", href: "/legacy-modernisation/" },
      { label: "Cloud", href: "/cloud-computing/" },
    ],
  },
  {
    title: "Dedicated teams",
    text: "Engineers who work only for you, in your tools and sprint rhythm. Start small, scale when it works.",
    href: "/talent-on-demand/",
    cta: "Explore talent on demand",
    image: "team-pairing",
    chips: [
      { label: "Talent on demand", href: "/talent-on-demand/" },
      { label: "How we build", href: "/how-we-build/" },
      { label: "Quality assurance", href: "/quality-assurance/" },
    ],
  },
];

const alsoServices = [
  ["IT strategy", "/it-strategy/"],
  ["Digital transformation", "/digital-transformation/"],
  ["Cloud computing", "/cloud-computing/"],
  ["Quality assurance", "/quality-assurance/"],
  ["Microsoft", "/microsoft-application-development/"],
  ["Python", "/python-development/"],
  ["Internet of Things", "/internet-of-things/"],
];

const tech = ["Azure", "AWS", ".NET", "Python", "FastAPI", "React", "Angular", "Power BI", "Kubernetes", "LangChain", "pgvector", "Azure OpenAI", "Amazon Bedrock", "Flutter", "Django", "Terraform"];

export default function Home() {
  const [featured, ...more] = getCases(["cnc-iot-ai-platform", "ai-driver-scorecards", "secure-email-service"]);
  const articles = getArticles(["domain-specific-llms-for-enterprises", "privacy-first-ai-regulated-industries", "ai-reshaping-storytelling-enterprise-it"]);

  return (
    <>
      {/* ------------------------------------------------ Hero */}
      <section className="hero hero--home">
        <div className="container hero__inner">
          <div className="hero-home__split">
          <div className="hero-home__copy">
          <SplitWords text={"Software and AI for\nEuropean businesses"} className="h-display hero__title" highlight={["AI"]} />
          <Reveal delay={0.45} y={16}>
            <p className="lead hero__lead">
              Helios Solutions designs, builds and runs custom software, data platforms and AI. Engineering in Vadodara, India since 2006, with
              European clients since 2008 and group companies in the Netherlands, Finland, Switzerland and the United States.
            </p>
          </Reveal>
          <Reveal delay={0.6} y={16}>
            <div className="btn-row">
              <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
                Book a call
              </Button>
              <Button href="/casestudy/" variant="secondary" size="lg">
                See our work
              </Button>
            </div>
            <ul className="trust">
              <li>
                <Icon name="shield" size={16} /> GDPR and EU AI Act aware
              </li>
              <li>
                <Icon name="users" size={16} /> 200+ people
              </li>
              <li>
                <Icon name="globe" size={16} /> Clients in 12 countries
              </li>
            </ul>
          </Reveal>
          </div>
          <Reveal delay={0.3} y={24} className="hero-home__visual">
            <HeroOrb />
          </Reveal>
          </div>

          <div className="intents">
            <p className="intents__label">What do you need?</p>
            <SpotlightGrid className="intents__grid">
              {intents.map((it, i) => (
                <Reveal key={it.href} delay={0.75 + i * 0.08} y={20}>
                  <Link href={it.href} className="spot intent">
                    <span className="intent__icon">
                      <Icon name={it.icon} size={22} />
                    </span>
                    <span className="intent__copy">
                      <span className="intent__title">{it.title}</span>
                      <span className="intent__text">{it.text}</span>
                    </span>
                    <Icon name="arrowUpRight" size={20} className="intent__arrow" />
                  </Link>
                </Reveal>
              ))}
            </SpotlightGrid>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Stats + tech marquee */}
      <section className="stats">
        <div className="container stats__grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stats__item">
              <Counter value={s.value} className="stats__value" />
              <span className="stats__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
        <div className="techline">
          <p className="techline__label container">What we build with today</p>
          <Marquee speed={45}>
            {tech.map((t) => (
              <span key={t} className="techline__item">
                {t}
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* ------------------------------------------------ Direct answer (AEO/GEO) */}
      <AnswerBlock
        q="What does Helios Solutions do?"
        a="Helios Solutions is a software development company founded in 2006 in Vadodara, India. Its 200+ people design, build and run custom software, data platforms and generative AI for businesses in Europe and North America, from AI consulting, AI integration and LLM apps to Power BI reporting, legacy modernisation, cloud migration and dedicated engineering teams."
        facts={[
          { label: "Founded", value: "2006, Vadodara, India" },
          { label: "Founder", value: "Jigar Shah" },
          { label: "People", value: "200+ across the group" },
          { label: "Group companies", value: "Netherlands, Finland, Switzerland, US" },
        ]}
      />

      {/* ------------------------------------------------ Services stack */}
      <section className="section section--mist services-home">
        <div className="container">
          <SectionHead
            eyebrow="What we do"
            title="Software, data and AI services"
            intro="Four service lines. Each opens its own page with offers, case studies and answers to the questions buyers ask."
            link={{ label: "All Helios Solutions services", href: "/services/" }}
          />
        </div>
        <div className="container">
          <ServicesStack items={stack} />
          <Reveal className="also">
            <span className="also__label">Also:</span>
            <ul className="chips">
              {alsoServices.map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className="chip chip--link">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ How we build */}
      <ProcessStepper
        tinted
        eyebrow="How we build"
        title="AI-native engineering, with a person accountable for every change"
        intro="Our teams use AI tools for code review, tests and documentation. A senior engineer reviews and approves what ships."
        steps={[
          { title: "Plan with you", text: "Scope, risks and a first sprint plan, agreed with your team before we build." },
          { title: "Build with AI assistance", text: "Faster code, tests and docs, with AI tools chosen to fit your policy." },
          { title: "Review and ship", text: "A named engineer approves every change before it reaches production." },
        ]}
      />

      {/* ------------------------------------------------ Selected work */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Case studies" title="Selected client work" link={{ label: "See all 17 case studies", href: "/casestudy/" }} />
          <div className="work-grid">
            <Reveal className="work-grid__main">{featured && <CaseCard c={featured} size="lg" />}</Reveal>
            <Stagger className="work-grid__side">
              {more.map((c) => (
                <StaggerItem key={c.slug}>
                  <CaseCard c={c} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Industries */}
      <section className="section section--mist">
        <div className="container">
          <SectionHead
            eyebrow="Industries"
            title="Industries we build software for"
            intro="Helios Solutions has published case studies in healthcare, manufacturing, retail, transport and logistics, insurance, education and construction."
            link={{ label: "All industries", href: "/industries/" }}
          />
          <HoverSlider
            items={[
              { title: "Healthcare", text: "Telemonitoring apps, patient data, FHIR/HL7 and EU MDR", href: "/healthcare-solutions/", image: "doctor-phone" },
              { title: "Manufacturing", text: "Connected machines, predictive maintenance, Power BI", href: "/manufacturing-software-solutions/", image: "engineer-lab" },
              { title: "Retail & e-commerce", text: "Commerce platforms, omnichannel, webshop performance", href: "/retail-and-ecommerce-solutions/", image: "retail-store" },
              { title: "Transport & logistics", text: "Telematics, driver safety and AI camera footage", href: "/casestudy/?industry=transport-logistics", image: "truck-road" },
            ]}
          />
          <Reveal className="also">
            <span className="also__label">Also:</span>
            <ul className="chips">
              {[
                ["FinTech", "fintech"],
                ["Automotive", "automotive"],
                ["Education & e-learning", "education"],
                ["Engineering & construction", "engineering-construction"],
                ["Insurance", "insurance"],
              ].map(([l, k]) => (
                <li key={k}>
                  <Link href={`/casestudy/?industry=${k}`} className="chip chip--link">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ Helios Group: where we work from */}
      <TestimonialGlobe
        items={groupOffices}
        mark="pin"
        eyebrow="Helios Group"
        heading="Where does Helios Solutions work?"
        caption="Helios Solutions engineers work from the delivery centre in Vadodara, India. Client teams sit in Épalinges, Switzerland (SwissHelios), Sweden (Nordic Helios) and the Netherlands (Helios Benelux), and the sister brand Marici serves US buyers from Seattle. Pick a pin to see who works where."
        counterLabels={{ item: ["office", "offices"], country: ["country", "countries"] }}
        labels={{ previous: "Previous office", next: "Next office", pin: "Show the office of" }}
        autoplay
        interval={4200}
        size={460}
        action={<ArrowLink href="/helios-group/">How our brands fit together</ArrowLink>}
      />

      <CtaMarquee />

      {/* ------------------------------------------------ Insights */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Insights" title="Generative AI insights from our engineers" link={{ label: "All Generative AI articles", href: "/blog/topic/generative-ai/" }} />
          <Stagger className="card-grid card-grid--3">
            {articles.map((a) => (
              <StaggerItem key={a.slug}>
                <ArticleCard a={a} />
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="center-link">
            <ArrowLink href="/blog/">Read all insights</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
