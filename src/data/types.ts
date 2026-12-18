export type CaseStudySlug = "chanuka" | "wazi" | "valid";

export interface ArchitectureNote {
  title: string;
  body: string;
}

export interface ExtraBlock {
  title: string;
  items: readonly ArchitectureNote[];
}

export interface CaseStudy {
  slug: CaseStudySlug;
  name: string;
  schematic: string;
  pipeline: readonly string[];
  role: string;
  period: string;
  status: string;
  tagline: string;
  what: string;
  why: string;
  how: string;
  summary: string;
  tags: readonly string[];
  externalUrl: string;
  externalLabel: string;
  problem: readonly string[];
  architecture: readonly ArchitectureNote[];
  extras?: readonly ExtraBlock[];
  tradeoffs: readonly string[];
  governance: readonly string[];
  milestones: readonly string[];
}
