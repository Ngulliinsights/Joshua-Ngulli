# Content to confirm

Everything on the site comes from three sources: your original brief, the Chanuka manifesto (verified-status
block governs) and the VALID defining document. The lines below are my wording or an inference, so confirm
or edit each one in `src/data/portfolio.ts`.

## My inference (not stated in your documents)
- Hero: the three-sentence opening ("Bills the public cannot read in time...") is new copy built from the problems in your documents.
- Workflow map: the five one-line descriptors under the stage names.
- VALID: "It became a physical card game, because the skill it builds is a spoken one", and "played together".
- Capabilities ledger: the six one-line proofs under "What you can hand me".
- Contact routes: the three one-liners. "Starting from how you work today" describes your coaching method.
- Advisory: "what to hand to AI, what to keep, and how to check the result".
- Earlier work: the two "Capability" lines.
- Role lines on the cards: "Technical PM & systems builder" and "Product & prototype design".
- Wazi has no live preview link; its button points to the GitHub profile. Add the repository URL if there is one.

## Wazi: reconciled with your current-state spec
- Earlier I removed the PPADA because DESCRIPTION.md says Wazi never judges legality. Your current-state spec reconciles both: the PPADA is policy pack #1, the engine returns FLAGGED / NO_DISCREPANCY / ABSTAIN verdicts that are always pending review, and no tool can judge legality. The site now says exactly that.
- "104 deliberately broken variants" and the EVALS.md baseline come from DESCRIPTION.md. The spec describes a post-audit architecture, so confirm the 104 is still the current count.
- "Built first for Kenyan public procurement" (README and spec), the four pipeline step labels and the role line are my wording.
- Paths and tool names shown on the Wazi page (`data/packs/`, `outbox/pending`, `file_brief`, `evaluate_tender`, `evaluate_named`) come from the spec. Remove any you would rather not publish.

## Chanuka claims to check against the manifesto's status block
- Pretext analysis and constitutional testing are worded as "built to", because the status block lists neither as implemented. Confirm and strengthen if they run.
- USSD is in your brief but not in the status block. Confirm it runs before the pilot.
- "A named reviewer signs every published finding" and "anonymised in public, logged internally": the manifesto marks "enforced by default?" as open. Confirm.
- Words you banned until evidence exists are absent from the site: battle-tested, production-ready, deployed, proven, mature, zero hallucination, fully local, tamper-proof, cryptographic, enforces, guardian, bypass, hidden ties, front companies.

## Removed earlier because no source supports them
- VALID: content reviewed with mental health practitioners before wider release.
- VALID: language designed to avoid diagnosis.
- VALID: playtest with peers, families and community health workers (as a next milestone).
- Chanuka: reviewer workflow, audit logging and USSD flows validated end to end.
- Wazi: broaden statutory coverage; test the review workflow with practitioners; PPADA compliance evaluation (restored, in the accurate form: rule packs and reviewable verdicts).
- Per-project technology tags (TypeScript, Python, LLM orchestration): your brief lists these as your stack, not per project.

## Still missing
- Real next milestones for Wazi and VALID, and which VALID editions exist today.
