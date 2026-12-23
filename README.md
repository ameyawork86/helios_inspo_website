# heliossolutions.co: frontend

The front end for the new heliossolutions.co. It covers every P1 page in the wireframe set. It is built with Next.js 16 (App Router), TypeScript, motion and Lenis, and exports as a static site.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm run start      # serves ./out
npm run typecheck
```

Node 20 or later is required.

## What is in it

| Area | Routes |
| --- | --- |
| Home | `/` |
| Services and industries | `/services/`, `/industries/`, `/<service-or-industry-slug>/` (17 services, 3 industries) |
| Case studies | `/casestudy/` (filters synced to the URL, e.g. `?industry=healthcare`), `/casestudy/<slug>/` (17 stories, print to PDF) |
| Insights | `/blog/`, `/blog/topic/`, `/blog/topic/<topic>/` (21 hubs), `/blog/<slug>/` (32 articles) |
| Company | `/how-we-build/`, `/about-us/`, `/management-team/`, `/helios-group/`, `/careers/`, `/partner-with-us/` |
| Contact | `/connect-with-us/` (8 intents; `?intent=rfp` etc. preselects one), `/connect-with-us/talk-to-experts/` (booking) |
| System | `/thank-you/?intent=…` (noindex), `/privacy-policy/`, `/cookie-policy/`, `/terms-of-use/`, 404, `/gone/` (410 page), `sitemap.xml`, `robots.txt` |

Content lives in `src/data/`. Its shape matches what the CMS will hold. Pages read it through `src/lib/content.ts`. Styles are plain CSS on brand-kit tokens, in `src/styles/`.

### Colour use

The site is light. Page grounds are white plus three tints defined in `src/styles/base.css`: `--porcelain`, `--sage` and `--dawn`. Brand colours are used only where they matter:

- Brand navy (`--navy`) colours headlines, through `--heading`.
- Navy is also the background of a few key cards: the featured case study, story metrics, callouts, the masterbrand card, the booking card, the office clocks and the "Prefer to talk?" card.
- Brand red is for primary buttons.
- Teal is for eyebrows and labels.
- Amber is for small highlights only.

A new navy card needs its class added to the `--heading: currentColor` list in `base.css`, so its headings turn white.

The footer keeps its original navy design and is not part of the light theme.

### Logo

The brand files are in `public/brand/` and are referenced through `LOGO` in `src/components/layout/Logo.tsx`. All of them are built from the high-resolution master logo, a 9458 × 2151 PNG with white lettering:

| File | Use |
| --- | --- |
| `helios-solutions-logo.png` | The complete logo with navy text, 1176 × 200. The lettering is recoloured to brand navy `#00334C`. Used in the header and in structured data. |
| `helios-solutions-logo-white.png` | The same logo with white text, 1176 × 200. Used in the footer. |
| `helios-mark.png` | The round mark on its own, 256 × 256. Used for the favicon, the masterbrand card and the CTA marquee. |
| `apple-touch-icon.png` | The mark on white, 180 × 180, for iPhone and iPad home screens. |

The lockups are sharp up to 5× the header size. An SVG from the brand kit would still be the ideal final format.

### Sister-brand logos

Marici, Nordic Helios, Helios Benelux and SOL BI show their logos wherever the brands are listed: the brand cards, the Helios Group table and menu, the About and Contact lists, the case-study library and the footer. SOL BI's logo also appears on its product card, the Services menu tile and the case-study promo. All of them go through `BrandLogo` in `src/components/ui/BrandLogo.tsx`. A brand without an entry there falls back to its accent dot and name.

Each brand has two files in `public/brand/`: `<brand>-logo.png` for light backgrounds and `<brand>-logo-white.png` for navy ones. The files were supplied with white lettering, except SOL BI, which has dark lettering. The missing version was made by recolouring the lettering, to `#1F2328` for the dark copies and white for SOL BI's footer copy. The Helios Benelux file has its "Think Transform Thrive" tagline cropped off, because it is unreadable at list sizes.

The supplied files are small (34 to 72px tall), so they are slightly soft on high-density screens. Replace them with larger PNGs or SVGs when the brand teams can provide them. Keep the same file names and update `w` and `h` in `BrandLogo.tsx`.

### Header

The header is full width and transparent at the top of the page. After 24px of scroll it shrinks into a floating frosted pill. It stays visible to the end of the page.

Write only the standard `backdrop-filter` in CSS. The build adds the `-webkit-` prefix. If both are written, the minifier drops the standard one and Chrome renders no blur.

## SEO, AEO and GEO

The copy follows `heliossolutions-co-SEO-AEO-GEO-content-audit.md` (crawl of the live site). The rules are built into the content model, so new content keeps to them:

- **`seo` field** on every service, industry, case study, article and topic: `title` (41 characters or fewer; the layout adds " | Helios Solutions", 60 in total) and `description` (140 to 160 characters, names Helios Solutions). Static pages pass the same shape to `pageMetadata()` in `src/lib/seo.ts`, which also sets the canonical, Open Graph and Twitter tags.
- **`answer` field** (services, industries, case studies): a question H2 and a self-contained 40 to 60-word answer, rendered by `AnswerBlock` under the hero. Home, About, Helios Group, Services, Industries and Case studies have one inline.
- **FAQs:** 3 to 5 answers of 40 to 60 words. Every answer is in the HTML (collapsed ones are hidden, not removed) and in the `FAQPage` markup.
- **One entity:** `organizationLd` in `src/lib/seo.ts` (`@id` `https://www.heliossolutions.co/#organization`) is on every page. Service, Article, BlogPosting and WebSite schema point to it.
- **Facts:** use only the company fact sheet (founded 2006 in Vadodara by Jigar Shah, 200+ people, client teams in Switzerland, Sweden and the Netherlands). Write "Helios Solutions" in full, never a year count such as "20 years".
- **Articles:** the first paragraph answers the title question within 60 words. Set `updated` only when the body really changes; it drives "Updated" on the page, `dateModified` and the sitemap.
- **`/llms.txt`** is generated from the data at build time (`src/app/llms.txt/route.ts`).
- The default share image is `public/og/helios-solutions.png` (1200 × 630).

`// [CONFIRM]` comments in `src/data/*.ts` mark figures the audit asks for that Helios has not supplied yet: measured case-study results, partner tiers, team sizes and durations. Nothing was invented to fill them.

## Not wired up yet

The front end is complete. The services behind it do not exist yet:

- **Forms do not send data.** Contact, RFP, partnership, careers (CV upload), newsletter and booking forms all validate input. They then go to `/thank-you/?intent=…` without sending anything. Connect them to the lead service (S5) in the submit handlers in `src/components/forms/`. Spam checks (Turnstile) and malware scanning of uploads are also still to add.
- **Booking is a front-end mock.** The page shows the next four working weeks at fixed times in Central European Time, converted to the visitor's time zone. Real availability must come from the booking tool (Microsoft Bookings is the default decision). The `.ics` file on the thank-you page is created in the browser.
- **Cookie consent** is stored in `localStorage` (`helios-consent-v1`), and a `helios:consent` event fires when the choice changes. No analytics or marketing tags are loaded yet.
- **Search** is client-side over titles and short descriptions, built at compile time.

## Deployment notes

1. **Static export.** Serve `./out` from any static host or CDN. URLs end in a trailing slash.
2. **Prefetch rewrite.** Next writes route-prefetch files as `…/__next.$d$slug/__PAGE__.txt`, but the client requests `…/__next.$d$slug.__PAGE__.txt`. Add this host rewrite: `(__next\.[^/]*?)\.(__PAGE__\.txt)$` → `$1/$2`. Without it you get 404s in the console and slower navigation, but pages still work.
3. **410 Gone.** Configure the host to return HTTP 410 for retired URLs, with `/gone/index.html` as the body. Feed the 404 page into monitoring so broken links reach the redirect map.
4. **Redirects.** The 301 map from the URL plan (old form pages → `/connect-with-us/?intent=…`, and so on) is a host configuration task.

## Items to verify before launch

The wireframes flag these, or they are placeholders that need confirming:

- **Company facts:** founded 2006, 200+ people, 12 countries served (the live pages say 9, 12 and 24), 400+ projects delivered (the live site says "400 success stories", but only 17 case studies are published), and the milestone years. Source: `src/data/company.ts`, the home page and `organizationLd` in `src/lib/seo.ts`.
- **SEO audit follow-ups:** every `// [CONFIRM]` comment in `src/data/*.ts`; real article authors with a bio and LinkedIn link (bylines are still practice teams); `sameAs` profiles in `src/lib/seo.ts` (taken from the live footer); the Vadodara address and phone in the footer as text, which the audit asks for but is left out because the footer design is frozen (the address is in the Organization schema).
- **People:** the management team names, locations, teams, portraits (`public/team/`) and LinkedIn profiles come from the live page (December 2026). Founders are titled "Founder & partner" (titles to confirm). Everyone else shows their team name as the role. There are no bios yet. The page shows them as badges on a lanyard rail (`src/components/ui/team-lanyard-rail.tsx`, styles in `src/styles/lanyard.css`); the barcode on each badge is decorative.
- **Offices:** the Sweden and Netherlands addresses are not shown, and all phone numbers need checking. The Swiss address is the SwissHelios one.
- **Careers:** the three roles are examples from the wireframe. Benefits wording needs checking against policy. The employee-quotes section was left out until quotes are given with consent.
- **Case studies:** some client descriptions, regions and years were inferred from the existing stories. Figures and client names may appear only with written consent.
- **How we build:** "2 wks sprint rhythm" is marked [confirm] in the wireframe. The FAQ answers state policy (AI tools agreed per client, IP belongs to the client); check them.
- **Service FAQs:** the answer to "Do you recommend vendors you resell?" commits Helios to disclosing commercial ties. Confirm or remove it.
- **Partner page:** the platforms marquee shows technologies, not partner tiers. Add partner logos and tiers once they are confirmed.
- **Legal pages** show a "draft for legal review" notice. Every "to be confirmed" value comes from the group legal baseline (S2): retention periods, controller entity, governing law and DPO.
- **Articles:** author bylines are practice teams, not named people. Each article lists sources; check them before publishing.

## Images

Photos are loaded from Unsplash (`images.unsplash.com`) under the Unsplash licence. Replace them with real Helios photos where the wireframe asks for them: team, office, Life at Helios and leadership. Image keys are in `src/data/images.ts`.
