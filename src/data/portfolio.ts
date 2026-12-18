import type { CaseStudy } from "./types";
import { chanuka } from "./work/chanuka";
import { valid } from "./work/valid";
import { wazi } from "./work/wazi";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const profile = {
  name: "Joshua Ngulli",
  shortName: "Joshua Ngulli",
  role: "Technical Product Manager & Applied AI Systems Builder",
  seoTitle: "Joshua Ngulli (NgulliInsights) · Technical Product & AI Systems",
  brand: "NgulliInsights",
  alternateNames: ["Joshua Ngulli", "NgulliInsights"],
  logoPath: "/images/ni-mark.svg",
  location: "Nairobi, Kenya (Nairobi / Remote)",
  headline:
    "Turning institutional rules and messy human workflows into accountable AI systems.",
  valueProposition:
    "Bills the public cannot read in time. Tenders nobody can check. Hard conversations nobody has rehearsed. I build the tools that close those gaps, and I coach senior leaders one-to-one on rebuilding their working day around generative AI.",
  description:
    "Technical product manager in Nairobi building AI tools for legislation, public procurement and mental-health practice. Executive AI coaching via NgulliInsights.",
  email: "jomuski34@gmail.com",
  mailto: "mailto:jomuski34@gmail.com",
  linkedin: "https://www.linkedin.com/in/jngulli4real/",
  github: "https://github.com/Ngulliinsights",
} as const;

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export interface ProofItem {
  name: string;
  line: string;
  state: string;
  href: string;
}

export const statusAsOf = "Nov 2026";

export const lastUpdated = "2026-11-28";

export const proofStrip: readonly ProofItem[] = [
  { name: "Chanuka", line: "Reads Kenya’s bills as they are made. Nothing is published until a named human signs it.", state: "Pre-launch · staging live", href: "#chanuka" },
  { name: "Wazi", line: "Tests a tender against PPADA rules held as data, and shows its working.", state: "Built 2026", href: "#wazi" },
  { name: "VALID", line: "A card game for rehearsing what to say to someone who is struggling.", state: "Prototype · MHIN invitation", href: "#valid" },
  { name: "Executive AI advisory", line: "One-to-one coaching on rebuilding a working day around generative AI.", state: "2022–Present", href: "#contact" },
];

export interface WorkflowStage {
  index: string;
  label: string;
  note: string;
}

export const workflowStages: readonly WorkflowStage[] = [
  { index: "01", label: "Institutional signal", note: "Find the rule or routine that is failing people." },
  { index: "02", label: "Product scope", note: "Decide what the product will do, and what it will refuse to do." },
  { index: "03", label: "AI & audit loop", note: "Use AI for speed. A named person answers for the result." },
  { index: "04", label: "Multi-channel build", note: "Ship where people already are: web, USSD, a deck of cards." },
  { index: "05", label: "Measured adoption", note: "Count what gets used, and learn from it." },
];

export interface Metric {
  value: string;
  label: string;
  note: string;
}

export const metrics: readonly Metric[] = [
  { value: "100%", label: "Constitutional Scope", note: "Chanuka covers the whole Constitution, not one article." },
  { value: "17", label: "Nairobi Constituencies", note: "The pilot Chanuka is preparing." },
  { value: "3", label: "Funding Cycles", note: "Of donor reporting at Return to the Source." },
  { value: "3", label: "Applied Systems", note: "Chanuka, Wazi and VALID." },
  { value: "4+", label: "Yrs Executive AI Coaching", note: "One-to-one, with senior decision-makers." },
];

export type { ArchitectureNote, CaseStudy, CaseStudySlug, ExtraBlock } from "./types";

export const caseStudies: readonly CaseStudy[] = [chanuka, wazi, valid];

export interface Capability {
  name: string;
  proof: string;
}

export const aboutParagraphs: readonly string[] = [
  "Most of my work starts with a rulebook nobody enjoys reading: a Constitution, a procurement Act, the unwritten rules of a difficult conversation. I read it closely, find where it breaks down for the people it is meant to serve, and design the product that closes the gap.",
  "Then I build it, using AI where it saves time and keeping a named person responsible where it matters. I have done this for lawmaking, for public procurement and for community mental health. One-to-one, I help senior leaders apply the same discipline to their own working day.",
];

export const capabilities: readonly Capability[] = [
  { name: "Turn a law into a product", proof: "Chanuka reads bills against the whole Constitution. Wazi holds the PPADA as data, so a new jurisdiction is a new pack file." },
  { name: "Design AI a person can check", proof: "Wazi’s agent writes the brief but cannot approve it, and it abstains rather than guesses. Every claim cites its source." },
  { name: "Test the tests", proof: "Wazi’s tests are themselves tested: 104 deliberately broken variants of the code, each of which the suite must catch." },
  { name: "Build for the channel people have", proof: "USSD for Chanuka. A deck of cards for VALID." },
  { name: "Make a hard skill practisable", proof: "VALID turns validation into a game people can rehearse together." },
  { name: "Coach leaders through AI", proof: "One-to-one executive AI workflow advisory since 2022." },
  { name: "Write for funders and institutions", proof: "Grant writing and donor reporting across three funding cycles." },
];

export const backgroundLine =
  "Background: B.A. in Sociology and Political Science, University of Nairobi, 2017. ALX Data Science, 2023. ALX Founder Academy, 2024. McKinsey Forward.";

export interface Pillar {
  title: string;
  body: string;
}

export const pillars: readonly Pillar[] = [
  {
    title: "Product & Policy Judgment",
    body: "I can read a statute and tell you what a product must do, what it must refuse to do, and where the law is ambiguous.",
  },
  {
    title: "Auditable Architecture",
    body: "I design systems where every output traces to a source and every decision has an owner: provision-level records, review gates, hash-linked audit chains.",
  },
  {
    title: "Pragmatic Delivery",
    body: "I ship through the channel people already use, whether that is a web app, a USSD menu or a deck of cards.",
  },
];

export interface StackGroup {
  title: string;
  items: readonly string[];
}

export const stackGroups: readonly StackGroup[] = [
  {
    title: "Product & Governance",
    items: ["Product discovery & roadmapping", "Policy-to-spec translation", "Rules-as-data policy packs", "Architecture Decision Records", "Donor & stakeholder reporting"],
  },
  {
    title: "Systems & Data",
    items: ["TypeScript", "Python", "Node.js", "React", "PostgreSQL", "Neo4j", "Redis", "Drizzle ORM", "OCDS", "USSD"],
  },
  {
    title: "AI & Workflows",
    items: ["LLM orchestration", "MCP tool servers", "Prompt & eval design", "Mutation testing & eval harnesses", "Human-in-the-loop systems", "AST-based document parsing", "Executive AI workflow design"],
  },
  {
    title: "Domains",
    items: ["Legislative process", "Constitutional law", "Public procurement (PPADA)", "Open contracting", "Community mental health"],
  },
];

export interface EarlierWork {
  organisation: string;
  role: string;
  period: string;
  did: string;
}

export const earlierWork: readonly EarlierWork[] = [
  {
    organisation: "Return to the Source",
    role: "Grant Writer & Programme Documentation Lead",
    period: "2021–2024",
    did: "Wrote grants and led programme documentation, including donor reporting across three funding cycles.",
  },
  {
    organisation: "TripleCheck / African Property Trust",
    role: "Lead Communications",
    period: "Pre-launch",
    did: "Led communications at African Property Trust for the pre-launch TripleCheck initiative.",
  },
];

export const advisory = {
  title: "Executive AI Workflow Advisory",
  imprint: "NgulliInsights",
  period: "2022–Present",
  body: "One-to-one coaching for senior decision-makers rebuilding their routines around generative AI: what to hand to AI, what to keep, and how to check the result.",
} as const;

export const contactLead =
  "Bring me a rule that is hard to follow, a process that is hard to check, or a team that needs a new way of working with AI.";

export const contactRoutes: readonly { title: string; line: string }[] = [
  { title: "Technical Product Manager roles", line: "I scope the problem, write the product and build it with the team." },
  { title: "AI evaluation and governance fellowships", line: "I bring three applied systems and the decisions behind them." },
  { title: "Executive AI workflow advisory", line: "One-to-one, starting from how you work today." },
];

export const caseHeadings = {
  gap: "The gap",
  answer: "The answer",
  mechanism: "The mechanism",
} as const;

export const caseKickers = {
  problem: "The gap, and the context around it.",
  architecture: "How it works, and what each choice costs.",
  governance: "What it will not do, and what keeps it honest.",
  status: "What runs today, and what does not yet.",
} as const;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
