import type { Metadata } from "next";
import { LegalPage, TBC, type LegalSection } from "@/components/legal/LegalPage";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you use heliossolutions.co.",
  alternates: { canonical: "/terms-of-use/" },
};

const sections: LegalSection[] = [
  { id: "acceptance", heading: "Acceptance", body: <p>By using heliossolutions.co you accept these terms. If you do not accept them, please do not use the site.</p> },
  { id: "ip", heading: "Intellectual property", body: <p>Content on this site belongs to Helios Solutions or its licensors. You may not reproduce it without permission.</p> },
  { id: "use", heading: "Use of the site", body: <p>Use the site lawfully. Do not try to break its security, disrupt it or collect data from it by automated means.</p> },
  { id: "disclaimer", heading: "Disclaimer", body: <p>Information on this site is for general information only and does not create an obligation of result.</p> },
  {
    id: "liability",
    heading: "Limitation of liability",
    body: (
      <p>
        Group baseline text: <TBC />
      </p>
    ),
  },
  { id: "links", heading: "Links to other sites", body: <p>We link to other sites, including Helios Group brands. We are not responsible for the content of sites we do not run.</p> },
  {
    id: "law",
    heading: "Governing law",
    body: (
      <p>
        One jurisdiction per legal entity: <TBC />
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <p>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
    ),
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms of use" crumb="Terms of use" meta="Helios Group baseline, after legal review." sections={sections} />;
}
