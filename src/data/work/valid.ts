import type { CaseStudy } from "../types";

export const valid: CaseStudy = {
  slug: "valid",
  name: "VALID",
  schematic: "VALID.FIRST_RESPONSE",
  pipeline: ["Scenario", "Scatter", "Contain & align", "Respond"],
  role: "Product & prototype design",
  period: "2026",
  status: "Prototype · MHIN invitation",
  tagline: "The space between knowing and responding.",
  what: "A skill-building system disguised as a card game. Players rehearse what to say to someone who is struggling, in a consequence-free setting, before it is needed in the moments that matter most.",
  why: "Most people know that validating someone helps. Far fewer can do it when a friend texts at 9pm, a sibling won’t leave the house, or a colleague says the wifi is reading their thoughts. Knowing what to say and saying it under pressure are different skills, and nobody rehearses the second.",
  how: "Three phases: scatter, contain and align, respond. You write your own instinct first, meet the full spectrum of responses, then commit to one thing you will say next time. No lecture, no score to beat.",
  summary: "VALID is a skill-building system disguised as a card game, for rehearsing what to say to someone who is struggling. Initiated in 2026 at the suggestion of Shamiri; invited to list on the Mental Health Innovation Network at LSHTM.",
  tags: ["Mental health", "Physical card game", "Skill practice", "Community health workers", "MHIN"],
  externalUrl: "https://valid-blush.vercel.app",
  externalLabel: "Live preview ↗",
  problem: [
    "VALID began in 2026 as a digital helper, at the suggestion of Shamiri. It became a physical card game, because the skill it builds is a spoken one. The Shamiri Edition carries it into community practice in Kenya.",
    "Scenarios span anxiety and spiral thinking, depression and withdrawal, and altered perception. Each register has its own typical failure: antagonising is most common in the first two, enabling in the third.",
  ],
  architecture: [
    { title: "1. Scatter: your first instinct", body: "Before any options appear, each player writes their natural, unguided response. This is the most important phase: it shows the gap between what you know and what you do." },
    { title: "2. Contain and align: the response spectrum", body: "The response cards are revealed together, each with a plain-language label explaining how it helps or harms. The contrast between your instinct and the spectrum is where change begins." },
    { title: "3. Respond: one commitment", body: "Each player names one specific thing they will say or do next time. Then they test it against five questions: did it name the feeling, say it makes sense, avoid fixing, stay curious, and leave the person in charge?" },
  ],
  extras: [
    {
      title: "The response spectrum",
      items: [
        { title: "The Wall: antagonising invalidation", body: "Challenges, dismisses, guilt-trips or confronts. The failure mode of the frustrated." },
        { title: "The Echo: enabling invalidation", body: "Agrees with the distortion to keep the peace. The failure mode of the empathetic." },
        { title: "The Bridge: partial validation", body: "Acknowledges, then fixes too fast. Better, and not enough." },
        { title: "The Reach: validating", body: "Names the feeling, stays, and lets the person lead. The learnable skill." },
      ],
    },
    {
      title: "The family",
      items: [
        { title: "Red Flags", body: "For anyone: the on-ramp. Light, fast, funny pattern recognition in relationships." },
        { title: "Real Talk", body: "For friends, families, colleagues and digital relationships. Warm, cooperative, tactile." },
        { title: "Therapeutic Connections", body: "For therapists, health workers and clinical teams. Precise and hushed: practice under pressure." },
        { title: "Shamiri Edition", body: "For community health workers, family supporters and youth in Kenya. Grounded and communal, built for community use." },
      ],
    },
  ],
  tradeoffs: [
    "Instinct first. Players write their own answer before any options appear, so the gap between knowing and doing becomes visible.",
    "Mechanism, not morality. Every label explains how a response lands. It never shames the player.",
    "Cooperative, not competitive. Players move forward together, and coins reward honesty, not right answers.",
    "Physical, not digital. VALID began as a digital helper and became a card game that is played together.",
  ],
  governance: [
    "VALID never says right or wrong. It says what a response does.",
    "Validation is not agreement. You can acknowledge someone’s pain without endorsing an altered perception.",
    "Any player can pass on any card, no explanation needed. Humour is allowed, and safety comes first.",
    "The tone never rises at someone who is hurting. Professional writing is precise and unhurried. Social writing is direct, human and a little funny.",
    "This site makes no clinical claims about VALID.",
  ],
  milestones: [
    "A prototype is live.",
    "Invited to list on the Mental Health Innovation Network (MHIN) at the London School of Hygiene & Tropical Medicine.",
    "Designed as a family of four editions: Red Flags, Real Talk, Therapeutic Connections and the Shamiri Edition.",
  ],
};
