import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { HoverList } from "@/components/sections/HoverList";
import { CtaMarquee } from "@/components/sections/CtaMarquee";
import { Button } from "@/components/ui/Button";
import { serviceGroups, serviceNav } from "@/data/registry";
import { getPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "AI, data, software engineering, cloud and dedicated teams from Helios Solutions, for European businesses.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: "Services" }]}
        eyebrow="Services"
        title="Everything you need to build, modernise and run software with AI"
        highlight={["AI"]}
        lead="Seventeen services in four groups, delivered by senior engineers with AI built into how we work."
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
