import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExtLink } from "@/components/ExtLink";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { caseHeadings, caseKickers, caseStudies, getCaseStudy, profile } from "@/data/portfolio";
import { casePageGraph } from "@/lib/schema";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const title = `${study.name} case study`;
  const image = { url: `/og/${study.slug}.png`, width: 1200, height: 630, alt: `${study.name}: ${study.tagline}` };
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title, description: study.summary, url: `/work/${study.slug}`, images: [image] },
    twitter: { card: "summary_large_image", title, description: study.summary, images: [image.url] },
  };
}

function Block({ title, kicker, children }: { title: string; kicker: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="text-xl font-semibold text-parchment sm:text-2xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-body">{kicker}</p>
      <div className="mt-5 max-w-3xl space-y-4 leading-relaxed">{children}</div>
    </section>
  );
}

function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-parchment">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 border border-muted" />
          <span>
            <Inline text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const others = [
    { label: "Previous system", target: caseStudies[(index - 1 + caseStudies.length) % caseStudies.length] },
    { label: "Next system", target: caseStudies[(index + 1) % caseStudies.length] },
  ];
  const answers: ReadonlyArray<readonly [string, string]> = [
    [caseHeadings.gap, study.why],
    [caseHeadings.answer, study.what],
    [caseHeadings.mechanism, study.how],
  ];
  const isLive = study.externalLabel.startsWith("Live");

  return (
    <>
      <PageHeader />
      <main id="top" className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="inline-block py-2 transition-colors hover:text-parchment">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#work" className="inline-block py-2 transition-colors hover:text-parchment">Work</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-parchment">{study.name}</li>
          </ol>
        </nav>
        <p className="font-mono text-xs text-muted">{study.schematic}</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-parchment sm:text-5xl">{study.name}</h1>
        <p className="mt-4 text-xl font-medium text-parchment">{study.tagline}</p>
        <dl className="mt-6 max-w-3xl space-y-5">
          {answers.map(([term, text]) => (
            <div key={term} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="pt-0.5 text-sm font-semibold text-parchment">{term}</dt>
              <dd className="leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
        <dl className="mt-8 grid gap-4 rounded border border-line bg-surface p-5 font-mono text-xs sm:grid-cols-3">
          <div>
            <dt className="text-muted">Role</dt>
            <dd className="mt-1 text-body">{study.role}</dd>
          </div>
          <div>
            <dt className="text-muted">Period</dt>
            <dd className="mt-1 text-body">{study.period}</dd>
          </div>
          <div>
            <dt className="text-muted">Status</dt>
            <dd className="mt-1 text-body">{study.status}</dd>
          </div>
        </dl>
        <ol className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs">
          {study.pipeline.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span className="rounded border border-line px-2 py-1">{step}</span>
              {i < study.pipeline.length - 1 && <span aria-hidden="true" className="text-muted">→</span>}
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <ExtLink
            href={study.externalUrl}
            className={
              isLive
                ? "inline-block rounded bg-accent px-4 py-2 text-sm font-medium text-obsidian transition-opacity hover:opacity-90"
                : "inline-block rounded border border-muted px-4 py-2 text-sm font-medium text-parchment transition-colors hover:border-accent"
            }
          >
            {study.externalLabel}
          </ExtLink>
        </div>

        <div className="mt-6">
          <Block title="Problem & Institutional Context" kicker={caseKickers.problem}>
            {study.problem.map((paragraph) => (
              <p key={paragraph}>
                <Inline text={paragraph} />
              </p>
            ))}
          </Block>
          <Block title="System Architecture & Tradeoffs" kicker={caseKickers.architecture}>
            <div className="space-y-5">
              {study.architecture.map((note) => (
                <div key={note.title} className="border-t border-line pt-4">
                  <h3 className="font-medium text-parchment">{note.title}</h3>
                  <p className="mt-1 text-sm">
                    <Inline text={note.body} />
                  </p>
                </div>
              ))}
            </div>
            {study.extras?.map((block) => (
              <div key={block.title} className="space-y-3 pt-4">
                <h3 className="font-mono text-xs text-muted">{block.title}</h3>
                {block.items.map((item) => (
                  <div key={item.title} className="border-t border-line pt-3">
                    <p className="font-medium text-parchment">{item.title}</p>
                    <p className="mt-1 text-sm">
                      <Inline text={item.body} />
                    </p>
                  </div>
                ))}
              </div>
            ))}
            <h3 className="pt-4 font-mono text-xs text-muted">Decisions and consequences</h3>
            <BulletList items={study.tradeoffs} />
          </Block>
          <Block title="Governance / Audit Guardrails" kicker={caseKickers.governance}>
            <BulletList items={study.governance} />
          </Block>
          <Block title="Current Status & Next Milestones" kicker={caseKickers.status}>
            <BulletList items={study.milestones} />
          </Block>
        </div>

        <nav aria-label="Other systems" className="mt-6 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {others.map(({ label, target }) => (
            <Link
              key={label}
              href={`/work/${target.slug}`}
              className="rounded border border-line bg-surface p-5 transition-colors hover:border-muted"
            >
              <span className="font-mono text-xs text-muted">{label}</span>
              <span className="mt-2 block text-lg font-semibold text-parchment">{target.name}</span>
              <span className="mt-1 block text-sm">{target.tagline}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-wrap gap-3">
          <ExtLink
            href={profile.mailto}
            className="rounded bg-accent px-4 py-2 text-sm font-medium text-obsidian transition-opacity hover:opacity-90"
          >
            Discuss this work ↗
          </ExtLink>
          <Link
            href="/"
            className="rounded border border-muted px-4 py-2 text-sm font-medium text-parchment transition-colors hover:border-accent"
          >
            Back to portfolio
          </Link>
        </div>
      </main>
      <JsonLd data={casePageGraph(study)} />
    </>
  );
}
