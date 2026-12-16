import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AnswerBlock } from "@/components/sections/AnswerBlock";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { HoverList } from "@/components/sections/HoverList";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { industryNav, moreIndustries, industryLabels } from "@/data/registry";
import { getPage } from "@/lib/content";
import type { IndustryKey } from "@/data/types";

export const metadata: Metadata = pageMetadata(
  {
    title: "Industry software and AI solutions",
    description:
      "Helios Solutions builds software, data and AI for healthcare, manufacturing and retail, with case studies in logistics, insurance, education and construction.",
  },
  "/industries/",
);

export default function IndustriesPage() {
  const rows = industryNav.map((s) => ({ href: `/${s.slug}/`, title: s.name, text: s.menuText, image: getPage(s.slug)?.heroImage ?? "office-glass" }));
  const keyOf = (label: string) => (Object.entries(industryLabels).find(([, v]) => v === label || label.startsWith(v))?.[0] ?? "") as IndustryKey | "";
  return (
    <>
      <PageHero
        className="hero--industry"
        size="md"
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industries"
        title="Industry software, built by engineers who know your sector"
        lead="Helios Solutions builds for regulated, data-heavy and fast-moving sectors. Each industry page shows the problems we solve and the work we have delivered."
        actions={
          <Button href="/casestudy/" size="lg" magnetic>
            See case studies
          </Button>
        }
      />
      <AnswerBlock
        q="Which industries does Helios Solutions work in?"
        a="Helios Solutions focuses on healthcare, manufacturing, and retail and e-commerce, where it has built telemonitoring apps, connected-machine platforms, Power BI reporting and commerce platforms. It has also delivered projects for transport and logistics, insurance, automotive, education, construction, HR and staffing clients in Europe and the United States."
      />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Focus industries" title="Where we go deepest" />
          <HoverList rows={rows} />
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Also" title="More industries we serve" intro="Browse case studies from these sectors." />
          <Reveal>
            <ul className="chips">
              {moreIndustries.map((m) => {
                const k = keyOf(m);
                return (
                  <li key={m}>
                    <Link href={k ? `/casestudy/?industry=${k}` : "/casestudy/"} className="chip chip--lg chip--link">
                      {m}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
