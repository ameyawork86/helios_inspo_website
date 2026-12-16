import type { Metadata } from "next";
import { pageMetadata, ORG_ID } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { SpotlightGrid } from "@/components/motion/Spotlight";
import { PersonCard } from "@/components/cards/PersonCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { people, teams } from "@/data/company";

export const metadata: Metadata = pageMetadata(
  {
    title: "Management team and leadership",
    description:
      "Meet the people who lead Helios Solutions, from founder Jigar Shah in Vadodara, India, to partners in Switzerland, the Netherlands and the United States.",
  },
  "/management-team/",
);

// People as schema.org Person entities tied to the organisation (GEO). Titles appear only
// where the data has one; every name and title is still to be confirmed (README).
const peopleLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Helios Solutions management team",
  itemListElement: people.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Person",
      name: p.name,
      ...(p.title ? { jobTitle: p.title } : {}),
      workLocation: { "@type": "Place", name: p.location },
      worksFor: { "@id": ORG_ID },
    },
  })),
};

export default function TeamPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(peopleLd) }} />
      <PageHero
        className="hero--company"
        size="sm"
        crumbs={[{ label: "Company", href: "/about-us/" }, { label: "Management team" }]}
        eyebrow="Leadership"
        title="The people who lead Helios Solutions"
        lead="Founder Jigar Shah leads Helios Solutions from Vadodara, India, with partners in Switzerland, the United States and the Netherlands, and growth, delivery and people teams in India."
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
