import type { UseCase } from "./types";

export const scientificLiteratureMining: UseCase = {
  slug: "scientific-literature-mining",
  index: 1,
  functionArea: "R&D",
  title: "Scientific Literature Mining",
  tagline:
    "Surface every breakthrough relevant to Britannia — across 250 million papers and 138 million patents — before your competitors do.",
  status: "active",

  challenge: {
    eyebrow: "The Challenge",
    headline:
      "Today, the next breakthrough sits buried in a paper no one on your team had time to read.",
    body: "Britannia's R&D agenda is moving fast — millets under the IYM 2023 mandate, sugar reduction across NutriChoice and Good Day, micronutrient fortification under FSSAI v8 labelling, shelf-stable protein for tier-2 distribution. Each frontier sits on a literature base that doubles every nine years. Manual scans miss eight of every ten relevant studies and burn six weeks per cycle. Discovery becomes a function of luck, not capability.",
    stats: [
      { value: "250M+", label: "papers in OpenAlex" },
      { value: "138M", label: "patents in Lens.org" },
      { value: "6 wks", label: "per manual review cycle" },
    ],
  },

  objective:
    "Automate and accelerate the discovery, synthesis, and extraction of critical knowledge from relevant scientific publications to uncover interdisciplinary insights that drive faster R&D, better product innovation, and lower cost.",

  atAGlance: {
    before: {
      title: "Today",
      descriptors: [
        "Hundreds of PDFs, manually scanned",
        "8 in 10 relevant studies missed",
        "FSSAI updates tracked in spreadsheets",
      ],
      timestamp: "~6 weeks",
    },
    after: {
      title: "With Blutic",
      query: "Latest on millet protein extraction for shelf-stable bars?",
      descriptors: [
        "23 OpenAlex papers · 4 InPASS patents · 2 FSSAI updates",
        "Cited brief with cross-domain links",
        "Karnataka suppliers surfaced from adjacent literature",
      ],
      timestamp: "8 seconds",
    },
    cornerStats: [
      { value: "388M", unit: "+", label: "Sources Indexed" },
      { value: "8", unit: "sec", label: "To a Cited Brief" },
      { value: "75", unit: "%", label: "Time Saved" },
      { value: "₹40.8L", label: "POC · 8 Weeks" },
    ],
    pipeline: [
      { label: "Ingest", hint: "OpenAlex · PubMed · Lens · FSSAI" },
      { label: "Mine", hint: "PubMedBERT · GROBID · Nougat" },
      { label: "Embed", hint: "pgvector · semantic map" },
      { label: "Synthesise", hint: "Claude · RAG agents" },
      { label: "Insight", hint: "Graph · brief · citations" },
    ],
  },

  steps: [
    {
      index: "01",
      name: "Ingest the World's Knowledge",
      techLabel: "Data Ingestion & Parsing",
      analogy:
        "A tireless librarian reading every new OpenAlex paper, PubMed abstract, Lens.org patent, FSSAI notification, and supplier datasheet the moment it's published.",
      detail:
        "Continuous pipelines pull 250M papers from OpenAlex, 36M biomedical records from PubMed, 138M patents from Lens.org, and the FSSAI/InPASS feeds — normalising messy PDFs into structured records with GROBID and Nougat.",
    },
    {
      index: "02",
      name: "Read Between the Lines",
      techLabel: "Text & Image Mining",
      analogy:
        "Not just reading the words — recognising every ingredient, mechanism, and outcome mentioned, the way a senior Britannia scientist would.",
      detail:
        "PubMedBERT and food-science NER models extract molecules, processes, dosages, and contextual signals from prose and figures. A custom Britannia ontology layers in millet varieties, regional suppliers, and FSSAI claim categories.",
    },
    {
      index: "03",
      name: "Build a Searchable Brain",
      techLabel: "Vectorization",
      analogy:
        "Every paragraph becomes a coordinate in a vast semantic map — so 'plant-based emulsifier' instantly finds 'lecithin alternative', even when the words don't match.",
      detail:
        "Embeddings (Voyage / Cohere) stored in pgvector or Qdrant on AWS Mumbai enable semantic, multi-modal retrieval far beyond keyword search.",
    },
    {
      index: "04",
      name: "Synthesise, Don't Summarise",
      techLabel: "LLM Query & Synthesis",
      analogy:
        "Your R&D lead asks a plain-English question; specialist AI agents debate, cross-check, and produce one trustworthy answer with citations.",
      detail:
        "A multi-agent RAG framework (LlamaIndex + LangGraph + DSPy) coordinates retrievers, stylists, and critic agents on Claude Sonnet 4.6 and Haiku 4.5 — all on Bedrock Mumbai with zero-retention.",
    },
    {
      index: "05",
      name: "See the Whole Map",
      techLabel: "Knowledge Graph & Insights",
      analogy:
        "Discover that a 2024 Wageningen paper, an InPASS patent from CSIR, and a Karnataka supplier's datasheet all point to the same ingredient breakthrough — none of which were searchable together before.",
      detail:
        "Graph architectures (Neo4j) reveal overlapping themes, white-space opportunities, and cross-domain correlations — including supplier overlays and FSSAI compliance posture per claim.",
    },
  ],

  architecture: {
    nodes: [
      {
        id: "ui",
        label: "User Interface",
        sub: "Chat · Search · Visualisation",
        description:
          "A clean, conversational surface for your R&D team. Ask anything in natural language; receive cited briefs, mind-maps, or structured tables in seconds. Branded for Britannia, SSO-secured.",
        x: 50,
        y: 10,
        tier: "ui",
      },
      {
        id: "orch",
        label: "Agent Orchestration",
        sub: "LlamaIndex · LangGraph · DSPy",
        description:
          "Specialist agents plan the search, refine queries, and critically peer-review each other's outputs before they ever reach the user. Retrievers, stylists, visualisers, and a critic agent enforce factual grounding.",
        x: 50,
        y: 38,
        tier: "orchestration",
      },
      {
        id: "llm",
        label: "Bedrock LLM Engine",
        sub: "Claude Sonnet 4.6 · Haiku 4.5 · ap-south-1",
        description:
          "Frontier reasoning hosted on AWS Bedrock Mumbai, in a Britannia VPC with PrivateLink and zero data retention. Cheap Haiku for retrieval-judging, Sonnet for synthesis — routing controlled per query class.",
        x: 22,
        y: 72,
        tier: "engine",
      },
      {
        id: "data",
        label: "Knowledge Layer",
        sub: "pgvector · Neo4j · S3 corpus",
        description:
          "Every paper, patent, table, and figure indexed for semantic retrieval — and connected in a graph that makes hidden relationships visible. FSSAI and InPASS feeds layered on the open corpus.",
        x: 78,
        y: 72,
        tier: "data",
      },
    ],
    edges: [
      { from: "ui", to: "orch" },
      { from: "orch", to: "llm" },
      { from: "orch", to: "data" },
      { from: "llm", to: "data" },
    ],
  },

  outcomes: [
    {
      value: 75,
      suffix: "%",
      label: "Time Saved",
      translation:
        "Six-week literature reviews become 90-minute working sessions.",
    },
    {
      value: 35,
      suffix: "%",
      label: "Lower R&D Cost",
      translation:
        "Less external consulting, fewer dead-end formulations, leaner cycles.",
    },
    {
      value: 50,
      suffix: "%",
      label: "More Discoveries",
      translation:
        "Cross-domain links your scientists would never have found in time.",
    },
    {
      value: 50,
      suffix: "%",
      label: "Sharper Precision",
      translation:
        "Citation-grounded answers your formulation board can actually act on.",
    },
  ],

  scenario: {
    persona: "Dr. Anjali Rao · Lead Scientist, Nutrition R&D",
    prompt:
      "What's the latest on millet protein extraction for low-cost, shelf-stable nutrition bars?",
    response: {
      heading: "Brief ready in 8 seconds",
      bullets: [
        "Pearl-millet protein isolates now reach 78% purity via alkaline extraction — three new papers since March (OpenAlex).",
        "Two open InPASS patents from CSIR describe enzyme-assisted extraction reducing energy cost by 41%.",
        "Cross-link: dairy shelf-stabilisation work (Wageningen, 2024) directly applies to your bar matrix.",
        "Two suppliers in Karnataka mentioned in adjacent literature — both newly Britannia-grade certified.",
        "FSSAI v8 advisory: 'high-protein' claim threshold updated last month — flagged for your labelling team.",
      ],
      sources: [
        { kind: "paper", count: 23 },
        { kind: "patent", count: 4 },
        { kind: "regulation", count: 2 },
      ],
      timeMs: 8200,
    },
  },

  investment: {
    poc: {
      amount: "₹40.8L",
      duration: "8 weeks",
      scope: "Millet-protein corpus · InPASS Indian patents · FSSAI watch · 1 R&D pod",
    },
    runRate: {
      amount: "₹148L",
      cadence: "per year",
      note: "Pilot → Production. Includes Bedrock inference, infra, and a 4-person Blutic pod.",
    },
    reusableCustom: {
      reusable: [
        { label: "OpenAlex · PubMed · Lens.org", note: "Open corpora, free at source" },
        { label: "GROBID · Nougat · PubMedBERT", note: "OSS parsing + NER, battle-tested" },
        { label: "LlamaIndex · LangGraph · DSPy", note: "Agent orchestration, MIT/Apache" },
        { label: "pgvector · Neo4j community", note: "Vector + graph persistence" },
        { label: "AWS Bedrock · Mumbai zero-retention", note: "Hosted Claude + Llama, no data exposure" },
      ],
      custom: [
        { label: "FSSAI v8 + Codex feed", note: "Compliance overlay on every claim" },
        { label: "InPASS Indian patent scraper", note: "What Causaly & Patsnap don't index" },
        { label: "Food-science ontology", note: "Millet varieties, regional suppliers, claim taxonomy" },
        { label: "Internal Britannia corpus indexing", note: "Three decades of R&D memos, made searchable" },
        { label: "Claim-substantiation workflow", note: "Marketing claim → cited evidence pack in one click" },
        { label: "Britannia-branded UI + SSO", note: "Lives inside your Microsoft tenant" },
      ],
    },
  },

  provenance: [
    { name: "OpenAlex", detail: "250M+ scholarly works" },
    { name: "PubMed", detail: "36M biomedical records" },
    { name: "Lens.org", detail: "138M global patents" },
    { name: "FSSAI", detail: "v8 labelling feed" },
    { name: "InPASS", detail: "Indian patents" },
    { name: "AWS Bedrock", detail: "ap-south-1 · zero-retention" },
  ],
};
