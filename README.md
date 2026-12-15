# Green Ridge Technics

Four-language company profile built with **Next.js App Router, TypeScript, Tailwind CSS 4, and React**, deployed to an Ubuntu VPS with Docker Compose and Caddy.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/id`, `/en`, `/ar`, or `/zh`. `/` redirects to Indonesian.

```sh
npm run build
npm start
npm run lint
npm run typecheck
npm test
```

The HTTP integration tests expect a running server at `http://localhost:3000`. Set `TEST_URL` to test another local production server. Tests check all 68 localized pages, four complete language catalogs, company profile content, all four service groups, hidden project routes, internal links, language tags and direction, metadata, sitemap, robots, assets, and the absence of development notices.

## Content and pages

`lib/content.ts` contains the company information and content structure. Translations are stored in `messages/id.json`, `messages/en.json`, `messages/ar.json`, and `messages/zh.json`; see `messages/README.md` for editing instructions. Seventeen pages are available in all four languages:

- Home, About, Services, Insights, Gallery, Equipment, Certifications, Careers, Contact, Privacy.
- Management, Inspection, System Test, and Commissioning service detail pages, plus three introductory articles.

The About Us, vision, four mission points, director statement (Muhammad Zikri Pratama), and service scopes follow the supplied 2026 company profile. Project content is retained in the source, but its routes return 404 and its links are removed from the homepage, navigation, footer, metadata, and sitemap.

Shared page layouts are in `components/pages.tsx`; the homepage is `components/home.tsx`. Visual styles and responsive breakpoints are in `app/globals.css`. Language switching preserves the current page. Arabic has a right-to-left layout; Mandarin uses Simplified Chinese. A native dialog provides the mobile menu and gallery lightbox; project and gallery filters work without a backend.

Motion (`motion` / `motion/react`) handles route entrances, viewport reveals,
buttons, navigation, tabs, FAQ expansion, gallery layout, photo transitions,
form feedback, and article reading progress. Anime.js draws the decorative
engineering SVGs in the inner-page heroes, equipment cards, and quality
documentation section. The two engines own separate elements. SVG sequences
start on entering the viewport, run a finite number of times, and are reverted
on unmount. Shared motion code is in `components/motion.tsx` and
`components/engineering-motion.tsx`; `components/motion-preference.ts` observes
live `prefers-reduced-motion` changes. Server-rendered content stays visible
without animation scripts. Native dialog focus management, keyboard navigation,
and the four-language SEO content are preserved. The homepage retains its
original CSS hero/diagram/tab animations and IntersectionObserver reveals,
including its original buttons, FAQ, and navigation behavior. Its SEO content
remains intact; enhanced Motion/Anime.js effects apply to the other pages.

## Draft content and contact behavior

The company description, address, vision, mission, director statement, and four service groups follow the supplied 2026 company profile. Other photography and introductory articles remain presentation assets. Projects are currently hidden. The certifications page makes no certification claims, and careers does not invent open positions.

## CMS

Content can be managed in the Green Ridge CMS (Go API + React admin, separate repository `cms-green-ridge-technics`). `lib/cms.ts` reads `GET $CMS_API_URL/api/public/content`, caches it under the `cms` tag, and the CMS calls `POST /api/revalidate` (Bearer `REVALIDATE_SECRET`) after every publish, so changes appear within seconds. CMS images are served from `CMS_MEDIA_URL` (Cloudflare R2), which must be set at build time for `next/image`.

Managed in the CMS: company information, home hero and FAQ, About profile, services, insights, careers and open positions, gallery, equipment, and page headings / SEO text in all four languages. Interface labels (buttons, navigation, form text) stay in `messages/*.json`.

Without `CMS_API_URL`, or before the CMS has answered once, the site uses the bundled content in `lib/content.ts`. If the CMS becomes unreachable, the last content received is kept. New service slugs must also be added to the allow-list in `lib/contact/validation.ts` to be selectable in contact submissions.

The contact form validates inputs and prepares a project brief in page memory. Visitors can copy or download it; it does **not** submit or save personal information. The company email, `support@gr-tech.id`, is configured in `lib/content.ts` and appears as a contact link and a mailto action on the prepared brief. The mailto action opens the visitor's email application with the brief addressed to the company. No analytics or marketing cookies are implemented.

## SEO

Content is server-rendered. Each page includes a localized title and description, canonical, `hreflang`, Open Graph, Twitter card, semantic headings, and organization / website / webpage / breadcrumb structured data. Photos use `next/image`; the Manrope font is self-hosted.

Copy `.env.example` to `.env.local` if needed. `NEXT_PUBLIC_SITE_URL` sets the final canonical origin; otherwise it is derived from the incoming request. `SITE_INDEXABLE=false` is the safe presentation default. After approving company content and assigning the final domain, set it to `true` and rebuild to allow indexing. A sitemap includes all 68 active localized URLs and excludes projects. Implementing SEO does not guarantee search ranking.

## Images

Local copies of illustrative stock photography:

- Data center: https://images.unsplash.com/photo-1558494949-ef010cbdcc31
- Building: https://images.unsplash.com/photo-1486406146926-c627a92ad1ab
- Electronics / technical work: https://images.unsplash.com/photo-1581092921461-eab62e97a780
- Industrial process plant: https://www.pexels.com/photo/257700/ (photo by Pixabay)

These are not company project or employee photographs. Replace them with approved client assets when available.

The supplied company logo is retained unchanged at `public/images/logo-grt.png`. Its traced, transparent vector version, `public/images/logo-grt.svg`, is used in the header, mobile menu, footer, and organization metadata. The footer displays a white silhouette for contrast. `public/icon.svg`, `public/favicon.svg`, and `public/icon.png` use the same company mark. `public/images/profile-about.png` is extracted from page 5 of the supplied company profile.

`public/og.png` was generated with the built-in ImageGen tool. Prompt: a finished landscape social card in forest green, ivory, and lime, with a geometric ridge mark, a data center aisle, and the exact wording “GREEN RIDGE TECHNICS”, “Engineered for confidence.”, and “Testing. Inspection. Commissioning.” The generated card was reviewed for spelling and used as the social-sharing asset. The social card retains the presentation artwork.

## VPS deployment

For Ubuntu VPS deployment with Docker Compose and Caddy, see
[deploy/README.md](deploy/README.md).

The unused Cloudflare/Sites preview adapter and D1 database templates have been
removed. Historical hosting metadata in `.openai/hosting.json` is retained for
reference only; this repository no longer builds or publishes that preview.

## Dependency security

Run `npm audit` after dependency changes. GitHub Actions checks dependency
advisories, lint, and the production Docker image; Dependabot proposes weekly
updates. See [the security review](deploy/SECURITY.md) for the patch versions,
verification results, and instructions to apply them to the VPS.
