import { Newsletter } from "../forms/Newsletter";
import { Reveal } from "../motion/Reveal";

export function NewsletterBand({ title = "Get new articles by email" }: { title?: string }) {
  return (
    <section className="section section--tight news-band">
      <Reveal className="container news-band__inner">
        <div>
          <span className="eyebrow">Newsletter</span>
          <h2 className="h2">{title}</h2>
          <p className="lead">One email a month with new guides on AI, data and engineering. Unsubscribe any time.</p>
        </div>
        <Newsletter />
      </Reveal>
    </section>
  );
}
