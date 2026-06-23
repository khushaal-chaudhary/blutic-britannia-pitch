import { notFound } from "next/navigation";
import { activeUseCases, getUseCase } from "@/content/use-cases";
import Hero from "@/components/one-pager/Hero";
import AtAGlance from "@/components/one-pager/AtAGlance";
import Challenge from "@/components/one-pager/Challenge";
import Objective from "@/components/one-pager/Objective";
import HowItWorks from "@/components/one-pager/HowItWorks";
import Architecture from "@/components/one-pager/Architecture";
import Outcomes from "@/components/one-pager/Outcomes";
import Scenario from "@/components/one-pager/Scenario";
import InvestmentBuild from "@/components/one-pager/InvestmentBuild";
import NextUp from "@/components/one-pager/NextUp";

export function generateStaticParams() {
  return activeUseCases.map((u) => ({ useCase: u.slug }));
}

export default async function UseCasePage({
  params,
}: {
  params: Promise<{ useCase: string }>;
}) {
  const { useCase } = await params;
  const data = getUseCase(useCase);
  if (!data) notFound();

  return (
    <main>
      <Hero data={data} />
      <AtAGlance data={data} />
      <Challenge data={data} />
      <Objective data={data} />
      <HowItWorks data={data} />
      <Architecture data={data} />
      <Outcomes data={data} />
      <Scenario data={data} />
      <InvestmentBuild data={data} />
      <NextUp data={data} />
    </main>
  );
}
