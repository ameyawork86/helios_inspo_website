import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AnswerBlock } from "@/components/sections/AnswerBlock";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { HoverList } from "@/components/sections/HoverList";
import { CtaMarquee } from "@/components/sections/CtaMarquee";
import { Button } from "@/components/ui/Button";
import { serviceGroups, serviceNav } from "@/data/registry";
import { getPage } from "@/lib/content";

export const metadata: Metadata = pageMetadata(
  {
    title: "Software, AI and data services",
    description:
      "17 services from Helios Solutions: generative AI, data and Power BI, IoT, web and mobile apps, legacy modernisation, cloud, QA and dedicated engineering teams.",
  },
  "/services/",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        className="hero--service"
        size="md"
        crumbs={[{ label: "Services" }]}
        eyebrow="Services"
        title="Everything you need to build, modernise and run software with AI"
        highlight={["AI"]}
        lead="Helios Solutions offers seventeen services in four groups, delivered by senior engineers from Vadodara, India, with AI built into how they work."
        actions={
          <>
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/how-we-build/" variant="secondary" size="lg">
              How we build
            </Button>
          </>
        }
      />
      <AnswerBlock
        q="What services does Helios Solutions offer?"
        a="Helios Solutions offers four service lines: AI and data (generative AI, machine learning, Power BI and IoT), building and modernising software (product engineering, web, mobile, e-commerce, enterprise, legacy modernisation, cloud and QA), consulting and dedicated teams, and Microsoft and Python development. Each service page lists its offers, case studies and buyer FAQs."
      />

      {serviceGroups.map((g, gi) => {
        const rows = serviceNav
          .filter((s) => s.group === g.key)
          .map((s) => {
            const p = getPage(s.slug);
            return { href: `/${s.slug}/`, title: s.name, text: s.menuText, image: p?.heroImage ?? "code-glasses", isNew: s.isNew };
          });
        if (!rows.length) return null;
        return (
          <section key={g.key} className={gi % 2 ? "section section--mist" : "section"}>
            <div className="container">
              <SectionHead title={g.label} />
              <HoverList rows={rows} />
            </div>
          </section>
        );
      })}
      <CtaMarquee />
    </>
  );
}
