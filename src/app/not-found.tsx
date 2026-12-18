import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { caseStudies } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHeader />
      <main id="top" className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-xs text-muted">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-parchment sm:text-4xl">That page isn’t here.</h1>
        <p className="mt-4 max-w-xl">The link may be old or mistyped. These are the pages that do exist.</p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          <li>
            <Link href="/" className="group flex flex-wrap items-baseline justify-between gap-x-4 py-4">
              <span className="font-medium text-parchment transition-colors group-hover:text-accent">Home</span>
              <span className="text-sm">What I can do, and where each system stands</span>
            </Link>
          </li>
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <Link href={`/work/${study.slug}`} className="group flex flex-wrap items-baseline justify-between gap-x-4 py-4">
                <span className="font-medium text-parchment transition-colors group-hover:text-accent">{study.name}</span>
                <span className="text-sm">{study.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
