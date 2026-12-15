import { Marquee } from "../motion/Marquee";
import { Button } from "../ui/Button";
import { Reveal } from "../motion/Reveal";
import { BrandMark } from "../layout/Logo";

const ROW_A = ["LLM apps", "RAG over your data", "AI agents", "Power BI", "Data platforms", "IoT", "Cloud migration"];
const ROW_B = ["Web apps", "Mobile apps", "E-commerce", "Legacy modernisation", "QA automation", "Dedicated teams", "IT strategy"];

/** CTA band with two service-lane marquees running in opposite directions. */
export function CtaMarquee({
  title = "Start with one clear use case",
  text = "Bring a product, a team gap or an AI idea. A senior engineer helps you scope the first step, in plain language.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-marquee" aria-label="Get started">
      <div className="cta-marquee__rows" aria-hidden="true">
        <Marquee speed={55}>
          {ROW_A.map((w) => (
            <span key={w} className="lane">
              {w}
              <BrandMark size={34} className="lane__mark" />
            </span>
          ))}
        </Marquee>
        <Marquee speed={60} reverse>
          {ROW_B.map((w) => (
            <span key={w} className="lane lane--outline">
              {w}
              <BrandMark size={34} className="lane__mark" />
            </span>
          ))}
        </Marquee>
      </div>
      <Reveal className="container cta-marquee__card">
        <h2 className="h2">{title}</h2>
        <p className="lead">{text}</p>
        <div className="btn-row btn-row--center">
          <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
            Book a call
          </Button>
          <Button href="/connect-with-us/?intent=rfp" variant="secondary" size="lg" icon="file">
            Request a proposal
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
