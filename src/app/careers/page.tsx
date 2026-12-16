import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightGrid } from "@/components/motion/Spotlight";
import { ProcessStepper } from "@/components/sections/ProcessStepper";
import { CareersBoard, type Role } from "@/components/sections/CareersBoard";
import { CareersForm } from "@/components/forms/CareersForm";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  {
    title: "Careers: software jobs in Vadodara",
    description:
      "Join Helios Solutions in Vadodara, India: engineers, designers and testers building AI, data and product software for clients in Europe and North America.",
  },
  "/careers/",
);

const ROLES: Role[] = [
  {
    title: "Senior .NET engineer",
    team: "Engineering",
    location: "Vadodara, India",
    mode: "Hybrid · Full time",
    summary: "Design and build web applications and APIs on .NET and Azure for European clients, and review the work of a small team.",
    points: ["5+ years with C# and .NET", "Experience with Azure and SQL Server", "Comfortable leading code reviews in English"],
  },
  {
    title: "Data engineer",
    team: "Data & AI",
    location: "Vadodara, India",
    mode: "Hybrid · Full time",
    summary: "Build data pipelines and models that feed Power BI reporting and AI features for clients in manufacturing, retail and healthcare.",
    points: ["SQL and Python", "Experience with a cloud data platform", "Care for data quality and documentation"],
  },
  {
    title: "QA automation engineer",
    team: "QA",
    location: "Vadodara, India",
    mode: "Full time",
    summary: "Own automated tests for web and mobile products and keep them running in the CI/CD pipeline.",
    points: ["Test automation with a modern framework", "API testing experience", "An eye for edge cases"],
  },
];

const WHY: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Open-door policy", text: "Talk to anyone, including the founders." },
  { icon: "spark", title: "Bring your own ideas", text: "Room to propose and try new approaches." },
  { icon: "sun", title: "Work/life balance", text: "Sensible hours and hybrid work." },
  { icon: "chart", title: "Constant growth", text: "Training, certifications and new technologies." },
];

const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Health insurance", text: "Medical cover for you." },
  { icon: "calendar", title: "Twice-yearly appraisals", text: "Clear feedback and growth paths." },
  { icon: "globe", title: "Work from home", text: "Hybrid working." },
  { icon: "sun", title: "Well-being programme", text: "Support for physical and mental health." },
  { icon: "layers", title: "Training and development", text: "Courses, certifications and mentoring." },
  { icon: "code", title: "Stimulating work", text: "Real client projects from day one." },
];

const HIRING = [
  { title: "Apply", text: "Send your CV for a role or for future openings." },
  { title: "Skills task", text: "A short practical task instead of trick questions." },
  { title: "Interviews", text: "Technical and team conversations with the people you would work with." },
  { title: "Offer", text: "A clear offer and a joining date." },
  { title: "Onboarding", text: "Welcome to the Helios family: a buddy, a plan and your first project." },
];

export default function CareersPage() {
  const teams = Array.from(new Set(ROLES.map((r) => r.team)));
  return (
    <>
      <PageHero
        className="hero--company"
        crumbs={[{ label: "Company", href: "/about-us/" }, { label: "Careers" }]}
        eyebrow="Careers"
        title="Build software that matters, with people who care how it is built"
        highlight={["matters,"]}
        lead="Join the engineers, designers and testers at Helios Solutions in Vadodara, India, working on AI, data and product projects for clients across Europe and North America."
        actions={
          <>
            <Button href="#roles" size="lg" icon="arrowDown" magnetic>
              View open roles
            </Button>
            <Button href="#apply" variant="secondary" size="lg" icon="upload">
              Send your CV
            </Button>
          </>
        }
      />

      <div className="story__cover container">
        <Reveal className="story__cover-img">
          <Photo image="team-table" alt="Colleagues around a table in a planning session" w={1600} h={640} priority sizes="100vw" />
        </Reveal>
      </div>

      <section className="section" id="roles">
        <div className="container">
          <SectionHead eyebrow="Open roles" title="Current openings" intro="Roles are based in our Vadodara delivery centre unless stated." />
          <CareersBoard roles={ROLES} teams={teams} />
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Why Helios" title="Why people join and stay" />
          <SpotlightGrid className="offer-grid offer-grid--4">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07} className="spot offer">
                <span className="offer__icon">
                  <Icon name={w.icon} size={22} />
                </span>
                <h3 className="h4 offer__title">{w.title}</h3>
                <p className="offer__text">{w.text}</p>
              </Reveal>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Benefits" title="What we offer" />
          <ul className="benefits">
            {BENEFITS.map((b, i) => (
              <Reveal as="li" key={b.title} delay={(i % 3) * 0.06} className="benefit">
                <Icon name={b.icon} size={22} />
                <span>
                  <strong>{b.title}</strong>
                  <span className="muted">{b.text}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ProcessStepper tinted eyebrow="How we hire" title="Show your talent first, then interview" steps={HIRING} />

      <section className="section">
        <div className="container card-grid card-grid--3 early">
          <Reveal className="early__card">
            <Icon name="spark" size={26} />
            <h3 className="h4">Internships</h3>
            <p className="muted">Real project work for students and graduates.</p>
            <Button href="#apply" variant="secondary" size="sm">
              Apply for an internship
            </Button>
          </Reveal>
          <Reveal delay={0.08} className="early__card">
            <Icon name="layers" size={26} />
            <h3 className="h4">University programme</h3>
            <p className="muted">Talks, projects and hiring with universities.</p>
            <Button href={`mailto:${SITE.jobsEmail}?subject=University%20programme`} variant="secondary" size="sm" icon="mail">
              Ask about it
            </Button>
          </Reveal>
          <Reveal delay={0.16} className="early__card early__card--photo">
            <Photo image="team-outdoors" alt="Team members together outdoors" w={720} h={480} />
            <span className="early__caption">
              <strong>Life at Helios</strong>
              Events, celebrations and team days.
            </span>
          </Reveal>
        </div>
      </section>

      <section className="section next-step" id="apply">
        <div className="container next-step__grid">
          <Reveal className="next-step__copy">
            <span className="eyebrow">Apply</span>
            <h2 className="h2">Send your CV</h2>
            <p className="lead">No role that fits yet? Send your CV and we will contact you when one opens.</p>
            <ul className="ticks">
              <li>
                <Icon name="check" size={18} /> CV upload: PDF or Word, up to 5 MB
              </li>
              <li>
                <Icon name="check" size={18} /> Files are virus-scanned and kept only for recruitment
              </li>
              <li>
                <Icon name="check" size={18} /> We reply to every application
              </li>
            </ul>
            <p className="small muted">
              Prefer email? <a href={`mailto:${SITE.jobsEmail}`}>{SITE.jobsEmail}</a>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <CareersForm roles={ROLES.map((r) => r.title)} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
