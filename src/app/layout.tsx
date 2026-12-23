import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { PageTransition } from "@/components/layout/PageTransition";
import { buildSearchIndex } from "@/lib/content";
import { SITE, OG_IMAGE, organizationLd, websiteLd } from "@/lib/seo";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/layout.css";
import "@/styles/sections.css";
import "@/styles/pages.css";
import "@/styles/pages-2.css";
import "@/styles/globe.css";
import "@/styles/lanyard.css";

// Poppins for every text on the site (group decision, December 2026). latin-ext covers the language pages.
const poppins = Poppins({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Software, AI and IT consulting company | Helios Solutions", template: "%s | Helios Solutions" },
  description:
    "Helios Solutions builds custom software, data platforms and AI for businesses in Europe and North America. Founded in 2006, 200+ people. Talk to an engineer.",
  applicationName: "Helios Solutions",
  authors: [{ name: "Helios Solutions", url: SITE.url }],
  publisher: "Helios Solutions",
  openGraph: { type: "website", siteName: "Helios Solutions", locale: "en_GB", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", site: "@Helios_Solution", images: [OG_IMAGE.url] },
  icons: { icon: "/brand/helios-mark.png", apple: "/brand/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#001f2e", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const searchIndex = buildSearchIndex();
  return (
    <html lang="en-GB" className={poppins.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationLd, websiteLd]) }} />
        <SmoothScroll />
        <Header searchIndex={searchIndex} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <CookieConsent />
        <PageTransition />
      </body>
    </html>
  );
}
