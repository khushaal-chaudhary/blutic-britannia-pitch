import type { FunctionArea, UseCase } from "./types";
import { scientificLiteratureMining } from "./scientific-literature-mining";

type LockedStub = Pick<UseCase, "slug" | "index" | "functionArea" | "title" | "tagline" | "status">;

const lockedStubs: LockedStub[] = [
  {
    slug: "demand-sensing-forecasting",
    index: 2,
    functionArea: "Supply Chain",
    title: "Demand Sensing & Forecasting",
    tagline: "Anticipate shifts in retail demand before they hit your invoices.",
    status: "locked",
  },
  {
    slug: "supplier-risk-assessment",
    index: 3,
    functionArea: "Supply Chain",
    title: "Supplier Risk Assessment",
    tagline: "Map fragility across the supplier base before disruption finds you.",
    status: "locked",
  },
  {
    slug: "supplier-negotiation",
    index: 4,
    functionArea: "Supply Chain",
    title: "Supplier Negotiation",
    tagline: "Walk into every contract with data your supplier doesn't have.",
    status: "locked",
  },
  {
    slug: "route-optimization-fleet",
    index: 5,
    functionArea: "Supply Chain",
    title: "Route Optimization & Fleet Management",
    tagline: "Cut kilometres, fuel, and freshness loss in one optimisation pass.",
    status: "locked",
  },
  {
    slug: "dynamic-inventory-optimization",
    index: 6,
    functionArea: "Supply Chain",
    title: "Dynamic Inventory Optimization",
    tagline: "Right stock, right depot, right hour — recalculated continuously.",
    status: "locked",
  },
  {
    slug: "production-scheduling",
    index: 7,
    functionArea: "Supply Chain",
    title: "Production Scheduling",
    tagline: "Sequence every line to honour service levels and margins simultaneously.",
    status: "locked",
  },
  {
    slug: "demand-driven-production",
    index: 8,
    functionArea: "Manufacturing",
    title: "Demand-Driven Production Scheduling",
    tagline: "Match the plant to the shelf, in near real-time.",
    status: "locked",
  },
  {
    slug: "worker-safety-ergonomics",
    index: 9,
    functionArea: "Manufacturing",
    title: "Worker Safety & Ergonomics",
    tagline: "Computer vision that protects your people before incidents happen.",
    status: "locked",
  },
  {
    slug: "employee-churn-prediction",
    index: 10,
    functionArea: "HR",
    title: "Employee Churn Prediction",
    tagline: "See attrition months ahead — and intervene in time.",
    status: "locked",
  },
  {
    slug: "employee-sentiment",
    index: 11,
    functionArea: "HR",
    title: "Sentiment Analysis for Employee Feedback",
    tagline: "Turn unstructured employee voice into a leadership instrument.",
    status: "locked",
  },
];

export const allUseCases: (UseCase | LockedStub)[] = [
  scientificLiteratureMining,
  ...lockedStubs,
];

export const activeUseCases: UseCase[] = [scientificLiteratureMining];

export function getUseCase(slug: string): UseCase | undefined {
  return activeUseCases.find((u) => u.slug === slug);
}

export function functionColor(area: FunctionArea): string {
  switch (area) {
    case "R&D":
      return "#1E6CE8";
    case "Supply Chain":
      return "#0F4FBE";
    case "Manufacturing":
      return "#5A6A85";
    case "HR":
      return "#7AB0FF";
  }
}
