import type { Metadata } from "next";
import { LegalPage, TBC, type LegalSection } from "@/components/legal/LegalPage";
import { CookieSettingsButton } from "@/components/legal/CookieSettingsButton";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "Which cookies heliossolutions.co uses, how we ask for consent and how to change your choice.",
  alternates: { canonical: "/cookie-policy/" },
};

const COOKIES = [
  ["Strictly necessary", "helios-consent-v1 (local storage)", "Remembers your cookie choice"],
  ["Strictly necessary", "Security and spam protection", "Protects forms from abuse"],
  ["Analytics", "Google Analytics 4", "Usage statistics, after consent"],
  ["Functional", "Booking calendar", "Calendar booking, after consent"],
  ["Marketing", "LinkedIn Insight, if used", "Campaign measurement, after consent"],
];

const sections: LegalSection[] = [
  {
    id: "what-cookies-are",
    heading: "What cookies are",
    body: (
      <p>
        Cookies are small files a website stores on your device. Session cookies end when you close the browser; persistent cookies stay for a set time. First-party cookies come
        from us; third-party cookies come from other services.
      </p>
    ),
  },
  {
    id: "consent",
    heading: "How we ask for consent",
    body: <p>Only strictly necessary cookies are set without your consent. Analytics, functional and marketing cookies load only after you accept them in the cookie banner. Rejecting is as easy as accepting.</p>,
  },
  {
    id: "inventory",
    heading: "Cookies we use",
    body: (
      <>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Category</th>
                <th scope="col">Cookie / service</th>
                <th scope="col">Purpose</th>
                <th scope="col">Duration</th>
              </tr>
            </thead>
            <tbody>
              {COOKIES.map(([c, n, p]) => (
                <tr key={n}>
                  <td>{c}</td>
                  <td>{n}</td>
                  <td>{p}</td>
                  <td>
                    <TBC />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted">The final inventory comes from the consent manager&apos;s scan before launch.</p>
      </>
    ),
  },
  {
    id: "change",
    heading: "Change your choice",
    body: (
      <>
        <p>You can change or withdraw your consent at any time.</p>
        <CookieSettingsButton />
      </>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <p>
        Questions about cookies: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    ),
  },
];

export default function CookiePage() {
  return <LegalPage title="Cookie policy" crumb="Cookie policy" meta="Helios Group baseline. Analytics and marketing tags load only after consent." sections={sections} />;
}
