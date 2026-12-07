# MYFASSET website

Bilingual (English / Swedish) marketing site for **MYFASSET**, the brand of
**Myfasset AB** — a Swedish software company in Halmstad building SaaS
platforms, web applications and mobile apps.

Built with Next.js App Router, TypeScript and Tailwind CSS. Pages are
pre-rendered where possible and served by the Next.js Node.js server. The site
ships its own fonts and can be deployed on Vercel, Render or another Node.js
host.

---

## Tech stack

| Layer      | Choice                                       |
| ---------- | -------------------------------------------- |
| Framework  | Next.js `16.4.6` (App Router)                |
| UI         | React `19.3.1`, TypeScript `5.9.3`           |
| Styling    | Tailwind CSS `4.3.5`                         |
| Fonts      | Self-hosted Inter + Manrope (`next/font`)    |
| Rendering  | Static generation with `generateStaticParams` |
| Images     | `next/image` with explicit dimensions        |

---

## Requirements

- Node.js **20.9+**
- npm 10+

## Deploying on Hostinger

Use a Hostinger plan that supports running Node.js applications, or a VPS.
Regular static/PHP hosting cannot run this Next.js app as configured: it uses
the Next.js server for redirects, response headers and image optimization.

1. Push the project to a Git repository and connect it to Hostinger's Node.js
   app deployment, or upload the repository to your VPS.
2. Set the app root to the repository root and use Node.js **22** (the version
   pinned in `.nvmrc`).
3. Configure the deployment to install dependencies, build, and start the app:

   ```bash
   npm ci
   npm run build
   npm run start
   ```

   Keep the app running as a Node.js service. On a VPS, configure a reverse
   proxy and HTTPS in front of it; do not expose the Node.js port directly.
4. Set `SITE_URL` to `https://myfasset.se` in the Hostinger environment before
   the build and keep it available when the app runs. This ensures generated
   SEO metadata, `robots.txt` and `sitemap.xml` use the production domain.
   Optionally set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` for Search Console.
   Add environment values in Hostinger, not to the Git repository.
5. Connect `myfasset.se` to the app in Hostinger, point the domain's DNS to
   Hostinger as instructed in hPanel, and enable SSL. Make sure both the
   non-www and `www` hostnames reach the app; the app redirects `www` to the
   non-www canonical domain.
6. After deployment, check `/en`, `/robots.txt` and `/sitemap.xml` on the
   HTTPS domain. The root URL redirects to `/en`.

If your current plan does not offer a Node.js app or VPS, upgrade or choose a
Node.js-capable plan before deploying; uploading the project files to
`public_html` alone will not run it.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The root URL redirects to `/en`.

### Scripts

| Command             | Purpose                              |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the development server         |
| `npm run build`     | Create an optimized production build |
| `npm run start`     | Serve the production build           |
| `npm run typecheck` | Run TypeScript without emitting      |

---

## Routes

| Route                              | Content                                      |
| ---------------------------------- | -------------------------------------------- |
| `/`                                | 308 redirect to `/en`                        |
| `/en`, `/sv`                       | Localized home page                          |
| `/[locale]/services`               | Service index                                |
| `/[locale]/services/[slug]`        | SaaS, web, mobile and custom software pages  |
| `/[locale]/products`               | Product portfolio                            |
| `/[locale]/locations`              | Location index                               |
| `/[locale]/locations/[slug]`       | Halmstad, Gothenburg, Malmö, Stockholm       |
| `/[locale]/about`                  | Company and legal identity                   |
| `/[locale]/contact`                | Contact details and message form             |
| `/[locale]/products/[slug]`        | 308 redirect to the live product site        |
| `/sitemap.xml`, `/robots.txt`      | Generated from the configured site URL       |
| `/manifest.webmanifest`            | Web app manifest                             |

All standalone pages use descriptive lowercase hyphenated slugs. Navigation
links to real routes; there are no hash-based page links.

---

## Content architecture

| File                         | Responsibility                                                        |
| ---------------------------- | --------------------------------------------------------------------- |
| `src/data/siteConfig.ts`     | Brand, legal name, org number, NAP, email, phone, address, socials, indexing |
| `src/data/content.ts`        | Home page copy, navigation, products, form labels, shared UI copy     |
| `src/data/services.ts`       | Four service pages in EN/SV, index copy, page labels, FAQs            |
| `src/data/locations.ts`      | Four location pages in EN/SV, index copy, page labels, FAQs           |
| `src/data/pages.ts`          | About, contact and products page copy in EN/SV                        |
| `src/lib/seo.ts`             | Per-route metadata, canonical URLs, hreflang, OG/Twitter, robots      |
| `src/lib/schema.ts`          | Organization, WebSite, WebPage, Breadcrumb, Service and FAQ JSON-LD   |
| `src/lib/types.ts`           | Shared content types                                                  |

Update English and Swedish together. Missing fields fail `npm run typecheck`.

### Single source of truth for NAP

Company details live **only** in `src/data/siteConfig.ts`. Header, footer,
contact page, About page and JSON-LD read from it. Do not duplicate the email,
phone or address in components.

Current public details:

```text
Myfasset AB
Organisation number: 559314-7407
Founded: 2021-02-02
Nyvången 16A, LGH 1102
302 57 Halmstad, Sweden
info@myfasset.se
+46 70 007 93 77
```

> **Before launch:** confirm the street address with Bolagsverket. The business
> card and Bolagsfakta show `Nyvången 16A, LGH 1102`; the LEI record shows
> `Nyvången 7 LGH 1109`. Use the registered address consistently everywhere.

---

## SEO and indexing

Every route defines its own title (under 60 characters), description
(145–155 characters), self-canonical, hreflang alternates and Open Graph /
Twitter tags through `buildMetadata()` in `src/lib/seo.ts`.

- Canonical host is always **non-www**.
- Production redirects `www.myfasset.se/*` to `myfasset.se/*`.
- The sitemap includes every canonical, indexable route and nothing else.
- Legacy product detail routes are redirects and are excluded from the sitemap.

### Staging protection

Set `NEXT_PUBLIC_SITE_URL` (or `SITE_URL`) to the deployed host. Hosts matching
`*.onrender.com`, `*.vercel.app`, `*.netlify.app`, `*.hostingersite.com`,
`*.hstgr.cloud`, `staging.myfasset.se`, `localhost`, `127.0.0.1` or `*.local`
automatically get:

- `noindex, nofollow, noarchive` metadata
- `X-Robots-Tag: noindex, nofollow, noarchive` response header
- an empty `sitemap.xml`
- a `robots.txt` that disallows everything

Set the paid domain in production and the site switches to `index, follow`
automatically. No code change is needed.

### Search Console

Add the verification token to the environment:

```bash
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-token
```

---

## Images

Product covers live in `public/products/` as 1200×675 WebP files:

| Product           | Live site                               | Cover                              |
| ----------------- | --------------------------------------- | ---------------------------------- |
| Saloon Sweden     | https://saloon-sweden.vercel.app/       | `public/products/saloon-sweden.webp` |
| My Sweet Desserts | https://my-sweet-desserts.onrender.com/ | `public/products/my-sweet-desserts.webp` |

`ProductCard` declares explicit `width` and `height`, so the browser reserves
space before the image loads. Keep new covers at 16:9 and export them as WebP
or AVIF. Use descriptive alt text that names the product and what the image
shows.

The logo is `public/myfasset-logo.png`. Open Graph images are `public/og-en.png`
and `public/og-sv.png` (1200×630).

---

## Contact form

The form validates name, email and message on the client, announces errors with
`role="alert"`, focuses the first invalid field and shows a sending state.

On valid submit it opens the visitor's email app with a pre-filled message to
`info@myfasset.se`. This keeps the site static and avoids a third-party form
processor. If a server-side form service is added later, replace the `mailto:`
hand-off in `src/components/ContactForm.tsx` and update the success copy in
`src/data/content.ts`.

---

## Launch checklist

### Code

- [ ] `npm run typecheck` passes
- [ ] `npm run build` passes
- [ ] No `gmail.com`, `localhost`, staging host or `#` page links remain
- [ ] `NEXT_PUBLIC_SITE_URL=https://myfasset.se` is set in production
- [ ] `www` redirects to the non-www canonical host
- [ ] `robots.txt` allows crawling and references `sitemap.xml`
- [ ] `sitemap.xml` lists every canonical route
- [ ] Every route has a unique title, description, canonical and OG image
- [ ] Contact form and `mailto:` / `tel:` links work on a real phone

### Off-page (requires account access)

- [ ] Claim and complete the **Google Business Profile** with the exact name,
      address, phone, website, category and hours
- [ ] Use the same NAP on **MyBuilder**, **Ratsit**, **Bolagsfakta**, **LEI
      Lookup**, **Allabolag**, **Hitta.se** and any other directory
- [ ] Add the Google Business Profile and official social profiles to
      `siteConfig.registry` / `siteConfig.social` once they exist
- [ ] Submit `https://myfasset.se/sitemap.xml` in Google Search Console and Bing
      Webmaster Tools
- [ ] Create the official LinkedIn company page and link it from the footer
- [ ] Publish launch posts and case studies for Saloon Sweden and My Sweet
      Desserts
- [ ] Ask each product owner and partner for a linked mention
- [ ] Join relevant Swedish software/startup directories and communities
- [ ] Monitor backlinks monthly and replace low-quality links with real ones

> Backlinks and directory profiles cannot be created from code. They need
> account access and ongoing outreach. The on-page foundation is ready; the
> off-page work is the remaining ranking lever.

---

## Accessibility and performance

- Semantic landmarks, one `h1` per page and a skip link
- Visible focus styles and reduced-motion support
- Colour themes with system preference detection
- Self-hosted fonts with `font-display: swap`
- Explicit image dimensions and `next/image` optimisation
- Static HTML with no client-side data fetching

Run Lighthouse and axe against the production build before launch.
