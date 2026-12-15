import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, TBC, type LegalSection } from "@/components/legal/LegalPage";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Helios Solutions handles personal data when you visit heliossolutions.co, contact us, book a call, apply for a job or subscribe.",
  alternates: { canonical: "/privacy-policy/" },
};

const DATA = [
  ["Contact form (all intents)", "Name, work email, company, country, message"],
  ["RFP attachments", "Uploaded files (virus-scanned)"],
  ["Call booking", "Name, email, topic, chosen time"],
  ["Careers", "CV, contact details"],
  ["Newsletter", "Email, consent record"],
  ["Analytics (after consent)", "Pseudonymous usage data"],
];

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    body: (
      <p>
        Helios Solutions is part of Helios Group. This policy explains how we handle personal data when you visit heliossolutions.co, contact us, book a call, apply for a job or
        subscribe to our newsletter.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    heading: "What data we collect",
    body: (
      <>
        <p>We collect only what each form or feature needs:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Where</th>
                <th scope="col">Data</th>
                <th scope="col">Kept for</th>
              </tr>
            </thead>
            <tbody>
              {DATA.map(([w, d]) => (
                <tr key={w}>
                  <td>{w}</td>
                  <td>{d}</td>
                  <td>{w === "Newsletter" ? "Until you unsubscribe" : <TBC />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "legal-bases",
    heading: "Why we use it (legal bases)",
    body: (
      <p>
        We rely on your consent (newsletter, analytics and marketing cookies, call booking), on steps you ask us to take before a contract (proposals and project enquiries), and on
        our legitimate interest in replying to messages and running a secure website. The basis for each purpose is set out in the group baseline: <TBC />.
      </p>
    ),
  },
  {
    id: "sharing",
    heading: "Who we share it with",
    body: <p>We share data with processors that run services for us, such as hosting, CRM and booking tools, and with Helios Group companies only where that is needed to answer your request. We do not sell personal data.</p>,
  },
  {
    id: "transfers",
    heading: "International transfers",
    body: (
      <p>
        Our delivery teams work from India. Where personal data leaves the European Economic Area or Switzerland, we use recognised safeguards such as standard contractual clauses:{" "}
        <TBC />.
      </p>
    ),
  },
  { id: "retention", heading: "How long we keep it", body: <p>We keep data only as long as each purpose needs, as set out in the table above, and then delete or anonymise it.</p> },
  {
    id: "rights",
    heading: "Your rights",
    body: (
      <p>
        You can ask for access, correction, deletion, restriction, objection and portability under the GDPR, and use your rights under India&apos;s Digital Personal Data Protection
        Act. You can withdraw consent at any time, without affecting earlier processing.
      </p>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies",
    body: (
      <p>
        See the <Link href="/cookie-policy/">cookie policy</Link>. Analytics and marketing cookies load only after you accept them.
      </p>
    ),
  },
  {
    id: "addendum",
    heading: "Helios Solutions addendum",
    body: (
      <dl className="legal-dl">
        <div>
          <dt>Data controller</dt>
          <dd>
            Helios Solutions legal entity, address and registration number: <TBC />
          </dd>
        </div>
        <div>
          <dt>Governing law</dt>
          <dd>
            <TBC />
          </dd>
        </div>
        <div>
          <dt>EU representative / DPO</dt>
          <dd>
            <TBC>to be confirmed, if required</TBC>
          </dd>
        </div>
        <div>
          <dt>Supervisory authority</dt>
          <dd>
            <TBC />
          </dd>
        </div>
      </dl>
    ),
  },
  {
    id: "contact",
    heading: "Contact and complaints",
    body: (
      <p>
        Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> about anything in this policy. You can also complain to your data protection authority.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" crumb="Privacy policy" meta="Helios Group baseline with a Helios Solutions addendum." sections={sections} />;
}
