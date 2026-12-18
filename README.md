# Joshua Ngulli — Portfolio

Next.js (App Router, TypeScript) and Tailwind CSS, statically generated.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

Edit content in `src/data/portfolio.ts`. Canonical, sitemap, and Open Graph URLs use `NEXT_PUBLIC_SITE_URL` if set, otherwise Vercel\'s production domain automatically. Set it when you attach a custom domain.

## Architecture

See `docs/architecture.md` for the page and URL map, the data flow and how to add a system.

## Editing the copy

All copy lives in `src/data/portfolio.ts`. The three card headings are `caseHeadings`, the standfirst under each
case-study section is `caseKickers`, and the status date is `statusAsOf`. `docs/content-to-confirm.md` lists the
lines that are my wording rather than yours, and `docs/copy-provenance.md` traces each claim to its source.
