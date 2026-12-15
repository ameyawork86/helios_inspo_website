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

The brand files are in `public/brand/` and are referenced through `LOGO` in `src/components/layout/Logo.tsx`. All three are cut from the master logo, a 500 × 85 PNG:

| File | Use |
| --- | --- |
| `helios-solutions-logo.png` | The complete logo with navy text. Used in the header and in structured data. |
| `helios-solutions-logo-white.png` | The same logo with white text. Used in the footer. |
| `helios-mark.png` | The round mark on its own. Used for the favicon, the masterbrand card and the CTA marquee. |

Before launch, replace these with an SVG or a 2× PNG from the brand kit. The 500px master is slightly soft on high-density screens.

### Header

The header is full width and transparent at the top of the page. After 24px of scroll it shrinks into a floating frosted pill. It stays visible to the end of the page.

Write only the standard `backdrop-filter` in CSS. The build adds the `-webkit-` prefix. If both are written, the minifier drops the standard one and Chrome renders no blur.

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

- **Company facts:** founded 2006, 200+ people, 12 countries served (the live pages say 9, 12 and 24), 400+ success stories, 10 industries, and the milestone years. Source: `src/data/company.ts` and the home page.
- **People:** the management team names and locations come from the live page. Founders are titled "Founder & partner" (titles to confirm). Everyone else has no title. There are no photos or bios yet; initials stand in for photos.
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
