import {
  aboutParagraphs,
  advisory,
  backgroundLine,
  capabilities,
  caseStudies,
  contactLead,
  contactRoutes,
  earlierWork,
  metrics,
  pillars,
  profile,
  proofStrip,
  stackGroups,
  statusAsOf,
  workflowStages,
} from "@/data/portfolio";
import { CaseCard } from "@/components/CaseCard";
import { ExtLink } from "@/components/ExtLink";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { NiChainMark } from "@/components/NiMark";
import { SectionHeading } from "@/components/SectionHeading";
import { homePageGraph } from "@/lib/schema";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const section = `${wrap} py-9 sm:py-14`;
const secondary =
  "rounded border border-muted px-5 py-3 text-sm font-semibold text-parchment transition-colors hover:border-accent";
const primary =
  "rounded bg-accent px-5 py-3 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90";

export default function HomePage() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-obsidian"
      >
        Skip to content
      </a>
      <Header />
      <JsonLd data={homePageGraph()} />
      <main id="top">
        <section aria-labelledby="hero-title" className={`${wrap} grid gap-10 pb-10 pt-10 sm:gap-12 sm:pb-12 sm:pt-16 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-body sm:text-sm">
              <span className="block">{profile.role}</span>
              <span className="mt-1 block text-muted">{profile.location}</span>
            </p>
            <h1
              id="hero-title"
              className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-parchment sm:text-5xl"
            >
              {profile.headline}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed">{profile.valueProposition}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className={primary}>
                See selected work
              </a>
              <ExtLink href={profile.mailto} className={secondary}>
                Email Joshua ↗
              </ExtLink>
            </div>
          </div>
          <aside aria-label="Current work" className="lg:col-span-5 lg:pt-6">
            <p className="mb-3 font-mono text-xs text-muted">Status, as of {statusAsOf}</p>
            <ul className="divide-y divide-line border-y border-line">
              {proofStrip.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-0.5 py-3.5">
                    <span className="font-medium text-parchment transition-colors group-hover:text-accent">
                      {item.name}
                    </span>
                    <span className="text-right font-mono text-xs text-muted">{item.state}</span>
                    <span className="col-span-2 text-sm">{item.line}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section aria-label="Workflow map" className={`${wrap} pb-9 sm:pb-12`}>
          <p className="mb-5 font-mono text-xs text-muted">WORKFLOW.MAP</p>
          <ol className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-5">
            {workflowStages.map((stage, i) => (
              <li key={stage.index} className="relative border-t border-line pt-4">
                <span
                  aria-hidden="true"
                  className={`absolute -top-[5px] left-0 h-2.5 w-2.5 border ${
                    i === 0 ? "border-accent bg-accent" : "border-body bg-obsidian"
                  }`}
                />
                <p className="font-mono text-xs">
                  <span className="text-muted">{stage.index}.</span>{" "}
                  <span className="text-parchment">{stage.label}</span>
                </p>
                <p className="mt-1.5 text-sm leading-snug">{stage.note}</p>
                {i < workflowStages.length - 1 && (
                  <span aria-hidden="true" className="absolute -right-6 -top-[10px] hidden w-6 text-center text-muted sm:block">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="impact-title" className={section}>
          <SectionHeading id="impact-title" num="01" label="SELECTED IMPACT" note="Five numbers, and what each one actually counts." />
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col rounded border border-line bg-surface p-5">
                <dt className="order-2 mt-2 text-sm font-medium text-parchment">{metric.label}</dt>
                <dd className="order-1 font-mono text-3xl font-medium tabular-nums text-parchment">{metric.value}</dd>
                <dd className="order-3 mt-1 text-sm">{metric.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" aria-labelledby="work-title" className={section}>
          <SectionHeading id="work-title" num="02" label="FEATURED WORK" note="Three systems. Each starts with a rulebook and ends with something people use." />
          <div className="space-y-6">
            {caseStudies.map((study) => (
              <CaseCard key={study.slug} study={study} />
            ))}
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className={section}>
          <SectionHeading id="about-title" num="03" label="ABOUT" note="What I can do for a product team, a fellowship panel or an executive." />
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="max-w-prose space-y-4 text-pretty leading-relaxed lg:col-span-5">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="pt-2 font-mono text-xs leading-relaxed text-muted">{backgroundLine}</p>
            </div>
            <div className="lg:col-span-7">
              <p className="mb-3 font-mono text-xs text-muted">What you can hand me</p>
              <ul className="divide-y divide-line border-y border-line">
                {capabilities.map((item) => (
                  <li key={item.name} className="py-3">
                    <span className="block font-medium text-parchment">{item.name}</span>
                    <span className="block text-sm">{item.proof}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="rounded border border-line bg-surface p-5">
                <h3 className="font-medium text-parchment">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{pillar.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="stack" aria-labelledby="stack-title" className={section}>
          <SectionHeading id="stack-title" num="04" label="STACK" note="What I build with, and what I bring to the room." />
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {stackGroups.map((group) => (
              <div key={group.title} className="border-t border-line pt-4">
                <h3 className="font-mono text-xs text-muted">{group.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-parchment">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="earlier-title" className={section}>
          <SectionHeading id="earlier-title" num="05" label="EARLIER INSTITUTIONAL & COMMS WORK" note="Grant writing, programme documentation and communications before the move into product." />
          <div className="grid gap-4 md:grid-cols-2">
            {earlierWork.map((job) => (
              <article key={job.organisation} className="rounded border border-line bg-surface p-5">
                <p className="font-mono text-xs text-muted">{job.period}</p>
                <h3 className="mt-2 font-medium text-parchment">{job.organisation}</h3>
                <p className="text-sm">{job.role}</p>
                <p className="mt-3 text-sm leading-relaxed">{job.did}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" aria-labelledby="contact-title" className="mt-8 bg-surface">
        <div className={`${wrap} py-12 sm:py-14`}>
          <SectionHeading id="contact-title" num="06" label="CONTACT" />
          <p className="max-w-2xl text-xl leading-snug text-parchment">{contactLead}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {contactRoutes.map((route) => (
              <li key={route.title} className="border-t border-line pt-4">
                <h3 className="font-medium text-parchment">{route.title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{route.line}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ExtLink href={profile.mailto} className={primary}>
              {profile.email}
            </ExtLink>
            <ExtLink href={profile.linkedin} className={secondary}>
              LinkedIn ↗
            </ExtLink>
            <ExtLink href={profile.github} className={secondary}>
              GitHub ↗
            </ExtLink>
          </div>
          <div className="mt-10 max-w-2xl border-t border-line pt-4">
            <h3 className="font-medium text-parchment">
              {advisory.title} — {advisory.imprint}
            </h3>
            <p className="mt-1 font-mono text-xs text-muted">{advisory.period}</p>
            <p className="mt-2 text-sm leading-relaxed">{advisory.body}</p>
          </div>
          <div className="mt-12 flex items-center gap-3 text-parchment">
            <NiChainMark className="h-8 w-auto shrink-0" />
            <p className="font-mono text-xs text-muted">
              &copy; {new Date().getFullYear()} {profile.name} · {profile.brand} · Nairobi, Kenya
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
