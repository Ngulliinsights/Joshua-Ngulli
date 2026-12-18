import Link from "next/link";
import { caseHeadings, type CaseStudy } from "@/data/portfolio";
import { ExtLink } from "./ExtLink";

export function CaseCard({ study }: { study: CaseStudy }) {
  const answers: ReadonlyArray<readonly [string, string]> = [
    [caseHeadings.gap, study.why],
    [caseHeadings.answer, study.what],
    [caseHeadings.mechanism, study.how],
  ];
  return (
    <article
      id={study.slug}
      aria-labelledby={`work-${study.slug}`}
      className="scroll-mt-24 rounded border border-line bg-surface"
    >
      <div className="border-b border-line px-5 py-4 sm:px-8">
        <p className="font-mono text-xs text-muted">{study.schematic}</p>
        <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-xs text-parchment sm:text-sm">
          {study.pipeline.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              {i === 0 && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-accent" />}
              <span className="rounded border border-line bg-obsidian px-2 py-1">{step}</span>
              {i < study.pipeline.length - 1 && (
                <span aria-hidden="true" className="text-muted">→</span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[14rem_1fr] lg:gap-10">
        <div>
          <h3 id={`work-${study.slug}`} className="text-2xl font-semibold text-parchment">
            {study.name}
          </h3>
          <dl className="mt-3 space-y-2 font-mono text-xs">
            {[
              ["Role", study.role],
              ["Period", study.period],
              ["Status", study.status],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-muted">{term}</dt>
                <dd className="text-body">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="text-lg font-medium leading-snug text-parchment">{study.tagline}</p>
          <dl className="mt-5 space-y-4">
            {answers.map(([term, text]) => (
              <div key={term} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="pt-0.5 text-sm font-semibold text-parchment">{term}</dt>
                <dd className="max-w-prose leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-5 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-body">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ExtLink
              href={study.externalUrl}
              className={
                study.externalLabel.startsWith("Live")
                  ? "rounded bg-accent px-4 py-2 text-sm font-medium text-obsidian transition-opacity hover:opacity-90"
                  : "rounded border border-muted px-4 py-2 text-sm font-medium text-parchment transition-colors hover:border-accent"
              }
            >
              {study.externalLabel}
            </ExtLink>
            <Link
              href={`/work/${study.slug}`}
              className="rounded border border-muted px-4 py-2 text-sm font-medium text-parchment transition-colors hover:border-accent"
            >
              Read the case study →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
