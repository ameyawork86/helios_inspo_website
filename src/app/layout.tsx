import type { Metadata, Viewport } from "next";
import { Montserrat, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { buildSearchIndex } from "@/lib/content";
import { SITE } from "@/lib/utils";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/layout.css";
import "@/styles/sections.css";
import "@/styles/pages.css";
import "@/styles/pages-2.css";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-montserrat", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Helios Solutions: AI-ready software for European businesses", template: "%s | Helios Solutions" },
  description:
    "We design, build and run software, data platforms and generative AI features. Engineering teams in India, client leads in Switzerland, Sweden and the Netherlands.",
  openGraph: { type: "website", siteName: "Helios Solutions", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/helios-mark.png", apple: "/brand/helios-mark.png" },
};

export const viewport: Viewport = { themeColor: "#001f2e", width: "device-width", initialScale: 1 };

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Helios Solutions",
  url: SITE.url,
  email: SITE.email,
  logo: `${SITE.url}/brand/helios-solutions-logo.png`,
  foundingDate: "2006",
  parentOrganization: { "@type": "Organization", name: "Helios Group" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const searchIndex = buildSearchIndex();
  return (
    <html lang="en-GB" className={`${montserrat.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <SmoothScroll />
        <Header searchIndex={searchIndex} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
