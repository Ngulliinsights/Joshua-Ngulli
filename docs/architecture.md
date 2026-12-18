# Site architecture

## Pages and URLs
- `/` is one page with six numbered sections (`#work`, `#about`, `#stack`, `#contact` are in the header).
- `/work/chanuka`, `/work/wazi`, `/work/valid` are the case studies. Each links to the other two (previous and next), so every page is one click from home and from its siblings.
- Aliases redirect permanently (308) in `next.config.mjs`: `/work`, `/about`, `/stack`, `/contact` go to the home sections; `/chanuka`, `/wazi`, `/valid` go to the case studies. Change them there if the structure changes.
- Anything else shows `src/app/not-found.tsx`, which lists every page that exists.

## Data flow
`src/data/types.ts` defines the shapes. Each system is one file in `src/data/work/`. `src/data/portfolio.ts` is the single entry point: profile, status, capabilities, stack, earlier work and the `caseStudies` array. Pages, the sitemap, `llms.txt` and the structured data all read from it, so a fact is written once.

## Search and AI discovery
- `src/lib/schema.ts` builds the JSON-LD. The site-wide graph (Person, WebSite, one CreativeWork per system) is in the layout. Each page adds its own WebPage node (home also an ItemList; case pages also a BreadcrumbList), and every `@id` reference resolves.
- Every page has its own title, description and canonical URL. Case pages have their own social image in `public/og/`.
- `sitemap.xml` uses `lastUpdated` from `portfolio.ts`, a content date rather than the build time. Update it when content changes.
- `llms.txt` is generated from the same data.

## Add a system
1. Add its slug to `CaseStudySlug` in `src/data/types.ts`.
2. Create `src/data/work/<slug>.ts` (copy an existing one) and add it to `caseStudies` in `portfolio.ts`.
3. Add a 1200x630 image at `public/og/<slug>.png`.
4. Optionally add an alias redirect in `next.config.mjs`.
Navigation, previous/next links, sitemap, structured data and `llms.txt` update themselves.

## Navigation
Desktop shows the section links in the header. Below 768px the header shows an email button and a menu button (`src/components/MobileNav.tsx`, the only client component). The menu closes on selection, on Escape and on an outside tap.
