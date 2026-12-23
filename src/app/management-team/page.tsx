import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { pageMetadata, ORG_ID, SITE } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { TeamLanyardRail, type LanyardMember, type TeamLanyardRailLabels } from "@/components/ui/team-lanyard-rail";
import { people, type Person } from "@/data/company";

export const metadata: Metadata = pageMetadata(
  {
    title: "Management team and leadership",
    description:
      "Meet the people who lead Helios Solutions, from founder Jigar Shah in Vadodara, India, to partners in Switzerland, the Netherlands and the United States.",
  },
  "/management-team/",
);

// People as schema.org Person entities tied to the organisation (GEO), with portrait and
// LinkedIn profile. Titles appear only where the data has one (README: to confirm).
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
      image: `${SITE.url}${p.image}`,
      sameAs: [p.linkedin],
      workLocation: { "@type": "Place", name: p.location },
      worksFor: { "@id": ORG_ID },
    },
  })),
};

/* Ribbon colour per team: chart tokens in styles/lanyard.css (1 navy, 2 red, 3 teal, 4 amber). */
const TEAM_TONE: Record<string, LanyardMember["tone"]> = {
  "Founders & partners": 1,
  "Growth engine": 2,
  "Client success and delivery": 3,
  "Employee success": 4,
};

const badge = (p: Person): LanyardMember => ({
  id: p.id,
  name: p.name,
  role: p.title ?? p.team,
  team: p.location,
  image: p.image,
  tags: [p.location],
  links: [{ label: "LinkedIn", href: p.linkedin }],
  tone: TEAM_TONE[p.team] ?? 1,
});

const founders = people.filter((p) => p.team === "Founders & partners").map(badge);
const indiaTeam = people.filter((p) => p.team !== "Founders & partners").map(badge);
const indiaTeams = ["Growth engine", "Client success and delivery", "Employee success"] as const;

const labels: TeamLanyardRailLabels = {
  flip: "Click or press Enter to flip the badge for LinkedIn",
  back: "Click again or press Esc to turn it back",
  show: "Show",
};
const caption = "Brush along the rail to meet someone, pull a badge down, or click one to flip it.";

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
      <TeamLanyardRail
        className="section"
        items={founders}
        eyebrow="Founders & partners"
        heading="Five founders and partners across three continents"
        caption={caption}
        labels={labels}
        mark="/brand/helios-mark.png"
        maxBadgeWidth={168}
        autoplay
      />
      <TeamLanyardRail
        className="section lyd--mist"
        items={indiaTeam}
        eyebrow="Teams in India"
        heading="Growth, delivery and people, from Vadodara"
        caption={caption}
        labels={labels}
        mark="/brand/helios-mark.png"
        maxBadgeWidth={168}
        action={
          <ul className="lyd-legend" aria-label="Ribbon colours">
            {indiaTeams.map((t) => (
              <li key={t} style={{ ["--swatch" as string]: `var(--chart-${TEAM_TONE[t]})` } as CSSProperties}>
                {t}
              </li>
            ))}
          </ul>
        }
      />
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
