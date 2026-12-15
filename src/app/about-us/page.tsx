import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Photo } from "@/components/ui/Photo";
import { Counter } from "@/components/motion/Counter";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SpotlightGrid } from "@/components/motion/Spotlight";
import { Milestones } from "@/components/sections/Milestones";
import { PersonCard } from "@/components/cards/PersonCard";
import { OfficeList } from "@/components/sections/OfficeList";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { people, milestones, companyStats } from "@/data/company";
import { brands } from "@/data/registry";

export const metadata: Metadata = {
  title: "About us",
  description: "Founded in Vadodara, India in 2006, Helios Solutions builds software, data platforms and AI for businesses across Europe and North America.",
  alternates: { canonical: "/about-us/" },
};

const PILLARS = [
  { title: "What we do", text: "We help businesses use modern software, data and AI to work better." },
  { title: "How we do it", text: "We think with you, design with you, and build in small steps you can see." },
  { title: "Why clients stay", text: "Plain talk, senior people on every project, and teams that stay for years." },
];

const VALUES = [
  { icon: "users" as const, title: "We hire for excellence", text: "Careful hiring and training; senior people lead every team." },
  { icon: "quote" as const, title: "We speak plainly", text: "Clear estimates, honest trade-offs, no jargon." },
  { icon: "shield" as const, title: "We stay accountable", text: "A named lead owns every project and every change." },
  { icon: "sun" as const, title: "We work positively", text: "One team with our clients, not a vendor at arm's length." },
];

export default function AboutPage() {
  const founders = people.filter((p) => p.team === "Founders & partners");
  return (
    <>
      <PageHero
        crumbs={[{ label: "Company" }, { label: "About us" }]}
        eyebrow="About Helios Solutions"
        title="Engineers who explain plainly and deliver what they promise"
        highlight={["plainly"]}
        lead="Founded in Vadodara, India in 2006, we build software, data platforms and AI for businesses across Europe and North America, as the flagship of Helios Group."
        actions={
          <>
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/management-team/" variant="secondary" size="lg" icon="users">
              Meet the leadership
            </Button>
          </>
        }
      />

      <div className="story__cover container">
        <Reveal className="story__cover-img">
          <Photo image="team-pairing" alt="Engineers working together at a desk" w={1600} h={700} priority sizes="100vw" />
        </Reveal>
      </div>

      <section className="stats stats--light">
        <div className="container stats__grid">
          {companyStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stats__item">
              <Counter value={s.value} className="stats__value" />
              <span className="stats__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <Stagger className="container pillars">
          {PILLARS.map((p, i) => (
            <StaggerItem key={p.title} className="pillar">
              <h2 className="h3">{p.title}</h2>
              <p className="lead">{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="section section--mist">
        <div className="container split-head">
          <SectionHead eyebrow="Our story" title="From a small team in Vadodara to a group of five brands" />
          <Milestones items={milestones} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What you can expect from us" />
          <SpotlightGrid className="offer-grid offer-grid--4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07} className="spot offer">
                <span className="offer__icon">
                  <Icon name={v.icon} size={22} />
                </span>
                <h3 className="h4 offer__title">{v.title}</h3>
                <p className="offer__text">{v.text}</p>
              </Reveal>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Leadership" title="Founders and partners in four countries" link={{ label: "Meet the full team", href: "/management-team/" }} />
          <SpotlightGrid className="people">
            {founders.map((p) => (
              <PersonCard key={p.name} p={p} />
            ))}
          </SpotlightGrid>
        </div>
      </section>

      <section className="section">
        <div className="container about-group">
          <SectionHead
            eyebrow="Helios Group"
            title="Part of a group of five brands"
            intro="Marici, Nordic Helios, Helios Benelux and SOL BI share our engineering teams and standards."
            link={{ label: "How our brands fit together", href: "/helios-group/" }}
          />
          <ul className="brand-pills">
            {brands.map((b) => (
              <li key={b.key}>
                <a href={b.url} target="_blank" rel="noopener noreferrer" className="brand-pill" style={{ ["--accent" as string]: b.accent }}>
                  <span className="brand-pill__dot" />
                  {b.name}
                  <Icon name="arrowUpRight" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Offices" title="Where to find us" />
          <OfficeList />
        </div>
      </section>

      <section className="section band-cta">
        <Reveal className="container band-cta__inner">
          <div>
            <h2 className="h2">Work with us, or work for us</h2>
            <p className="lead">Start a project with a 30-minute call, or see our open roles.</p>
          </div>
          <div className="btn-row">
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/careers/" variant="secondary" size="lg">
              View open roles
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
