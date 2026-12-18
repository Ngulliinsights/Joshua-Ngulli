import type { CaseStudy } from "../types";

export const wazi: CaseStudy = {
  slug: "wazi",
  name: "Wazi",
  schematic: "WAZI.READINESS_AGENT",
  pipeline: ["Read the tender", "Test against the pack", "Verify every claim", "Reviewer approves"],
  role: "Technical PM & systems builder",
  period: "2026",
  status: "Built in 2026",
  tagline: "Reads a tender and shows its working.",
  what: "A procurement-intelligence agent, built first for Kenyan public procurement. It prepares sourced, reviewer-ready tender briefs where every claim carries the field it came from, and a named human approves. Wazi is Swahili for “open”.",
  why: "Public procurement is supposed to be open. But the people who need to read it, procurement managers signing off a tender and small suppliers deciding whether to bid, rarely get a clear, checkable picture.",
  how: "An agent reads the tender and plans its own checks. The statutory rules are data, not code: Kenya’s PPADA is pack number one, and the engine tests each tender against a pack. Every rule ends in FLAGGED, NO_DISCREPANCY or ABSTAIN. The model only plans and writes; code verifies every claim.",
  summary: "Wazi is a procurement-intelligence agent that prepares sourced, reviewer-ready tender briefs. The statutory rules are data rather than code, every claim carries its source, and a named human approves what is published.",
  tags: ["OCDS", "Rules as data", "MCP", "LangGraph", "Local open-weights model", "Mutation testing"],
  externalUrl: "https://github.com/Ngulliinsights",
  externalLabel: "GitHub ↗",
  problem: [
    "The manager signing off a tender and the supplier weighing a bid need the same few answers. Has this buyer behaved like this before? Is the estimated value in line with past awards? Is the bidding window as long as it is for comparable tenders?",
    "The data is messy: buyers go missing, histories are thin, links die and dates are wrong. A summary that cannot be traced to its source is worth little in a decision someone has to defend. So Wazi does not score tenders or recommend a bid. It prepares a brief that shows its sources.",
    "The rules that matter are written in statute, and statute differs by country. Wazi keeps them as data. Kenya’s Public Procurement and Asset Disposal Act (PPADA) is the first policy pack, so a new jurisdiction means a new pack file, not new code.",
  ],
  architecture: [
    { title: "An agent that plans its own checks", body: "Given a tender, the agent chooses which checks to run and in what order. If one supplier wins most of a buyer’s awards, it checks whether peer buyers look the same before calling it a signal. When something is missing, such as a buyer, a history, a live link or a valid date, it recovers and records what it could not check." },
    { title: "Statutory rules as data", body: "Rules live in hash-pinned policy packs in `data/packs/`, not in code. The engine evaluates an OCDS release against a pack and emits a verdict: the rule, its citation, an outcome, a confidence and the structural evidence, always pending review." },
    { title: "Abstaining is an answer", body: "When a required OCDS path is missing, or confidence is low, the engine abstains. It does not guess, and “cannot be assessed” is a valid result that carries its provenance." },
    { title: "Narrow tools, built on MCP", body: "Wazi’s MCP server exposes narrow, deterministic read tools over a normalised OCDS store, plus one acting tool, `file_brief`, that queues a brief for a named human. The official Fetch server reads linked documents, and LangGraph orchestrates the run." },
    { title: "A model that only plans and writes", body: "An open-weights model runs locally. Free-tier endpoints are supported for development and recorded as REMOTE in every brief." },
  ],
  extras: [
    {
      title: "What code verifies",
      items: [
        { title: "Numbers", body: "Every number must appear verbatim in the evidence it cites." },
        { title: "Sources", body: "Every claim carries its source, an OCDS field path the record really has, and its evidence ids." },
        { title: "Evidence", body: "Free text is rejected as structural evidence." },
        { title: "Language", body: "Verdict and advice language is refused at verification." },
      ],
    },
  ],
  tradeoffs: [
    "Keep statutory rules as data, not code. A new jurisdiction is a new pack file, and the core stays jurisdiction-neutral.",
    "Give the agent narrow tools only. Reads are deterministic, and the one acting tool queues a brief and nothing more.",
    "Prefer an abstention to a guess. A brief may say less, and what it says can be defended.",
    "Let the model plan and write, nothing more. Code checks every number, citation and phrase, so unsupported text is rejected.",
  ],
  governance: [
    "It cannot award, rank, recommend or judge legality: no tool it can call is capable of those actions.",
    "Every verdict is PENDING_REVIEW. A finding describes a signal, not wrongdoing.",
    "A named human decides. Briefs wait in `outbox/pending` until a reviewer approves the exact brief fingerprint, so an edited brief cannot be approved. The agent cannot approve, publish or certify anything itself.",
    "Every brief carries a manifest: the data version, code version and model, every tool call with an output hash, the exact prompts and the cost.",
    "The audit chain is hash-linked, and a verify command replays the tool calls and re-derives the evidence.",
  ],
  milestones: [
    "Built in 2026.",
    "The current architecture is the post-audit one. `evaluate_tender` evaluates a stored tender and emits pre-verified finding drafts, and `evaluate_named` is the stateless boundary for external consumers.",
    "Runs locally with one command, `python run.py`, which creates the virtual environment, installs dependencies, loads sample data and starts the review UI at 127.0.0.1:8000.",
    "Tested with regression tests, adversarial cases and 104 deliberately broken variants of the code that the tests must catch.",
    "The evaluation harness is quota-aware, resumable and prices a run before spending anything.",
    "The synthetic-model evaluation in `EVALS.md` is a historical baseline, not a claim about performance after later changes. Its failures and limitations are reported.",
    "Documentation covers installation, architecture, an API reference and the strategic direction (ADR 001).",
  ],
};
