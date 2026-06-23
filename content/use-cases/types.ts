export type FunctionArea =
  | "R&D"
  | "Supply Chain"
  | "Manufacturing"
  | "HR";

export type Step = {
  index: string;
  name: string;
  techLabel: string;
  analogy: string;
  detail: string;
};

export type ArchNode = {
  id: string;
  label: string;
  sub: string;
  description: string;
  x: number; // 0-100 grid coords
  y: number;
  tier: "ui" | "orchestration" | "engine" | "data";
};

export type ArchEdge = { from: string; to: string };

export type OutcomeStat = {
  value: number;
  suffix: string;
  label: string;
  translation: string;
};

export type GlanceStat = {
  value: string;
  unit?: string;
  label: string;
};

export type GlancePipeline = {
  label: string;
  hint: string;
};

export type AtAGlance = {
  before: {
    title: string;
    descriptors: string[];
    timestamp: string;
  };
  after: {
    title: string;
    query: string;
    descriptors: string[];
    timestamp: string;
  };
  cornerStats: GlanceStat[]; // exactly 4
  pipeline: GlancePipeline[]; // 5
};

export type ReusableCustom = {
  reusable: { label: string; note: string }[];
  custom: { label: string; note: string }[];
};

export type Investment = {
  poc: {
    amount: string; // e.g. "₹40.8L"
    duration: string; // e.g. "8 weeks"
    scope: string;
  };
  runRate: {
    amount: string; // e.g. "₹148L"
    cadence: string; // "per year"
    note: string;
  };
  reusableCustom: ReusableCustom;
};

export type Source = {
  name: string;
  detail?: string;
};

export type UseCase = {
  slug: string;
  index: number;
  functionArea: FunctionArea;
  title: string;
  tagline: string;
  status: "active" | "locked";

  challenge: {
    eyebrow: string;
    headline: string;
    body: string;
    stats?: { value: string; label: string }[];
  };

  objective: string; // long sentence; will be split visually

  atAGlance?: AtAGlance;

  steps: Step[];

  architecture: {
    nodes: ArchNode[];
    edges: ArchEdge[];
  };

  outcomes: OutcomeStat[];

  scenario: {
    persona: string;
    prompt: string;
    response: {
      heading: string;
      bullets: string[];
      sources: { kind: "paper" | "patent" | "regulation"; count: number }[];
      timeMs: number;
    };
  };

  investment?: Investment;

  provenance?: Source[];
};
