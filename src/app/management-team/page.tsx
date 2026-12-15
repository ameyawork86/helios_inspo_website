import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { SpotlightGrid } from "@/components/motion/Spotlight";
import { PersonCard } from "@/components/cards/PersonCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { people, teams } from "@/data/company";

export const metadata: Metadata = {
  title: "Management team",
  description: "The people who lead Helios Solutions: engineers, strategists and architects in India, Switzerland, the United States and the Netherlands.",
  alternates: { canonical: "/management-team/" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        size="sm"
        crumbs={[{ label: "Company", href: "/about-us/" }, { label: "Management team" }]}
        eyebrow="Leadership"
        title="The people who lead Helios"
        lead="Engineers, strategists and architects in India, Switzerland, the United States and the Netherlands."
      />
      {teams.map((t, i) => (
        <section key={t} className={i % 2 ? "section section--mist" : "section"}>
          <div className="container">
            <SectionHead eyebrow="Team" title={t} />
            <SpotlightGrid className="people">
              {people
                .filter((p) => p.team === t)
                .map((p) => (
                  <PersonCard key={p.name} p={p} />
                ))}
            </SpotlightGrid>
          </div>
        </section>
      ))}
      <section className="section band-cta">
        <Reveal className="container band-cta__inner">
          <div>
            <h2 className="h2">Talk to our leadership</h2>
            <p className="lead">Book a call and we will bring the right person.</p>
          </div>
          <div className="btn-row">
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/connect-with-us/" variant="secondary" size="lg" icon="mail">
              Contact us
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
