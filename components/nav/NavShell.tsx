"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import FloatingDock from "./FloatingDock";
import GridOverview from "./GridOverview";
import KeyboardNav from "@/components/providers/KeyboardNav";

export default function NavShell() {
  const pathname = usePathname();
  const slug = pathname?.replace(/^\//, "") || undefined;
  const [gridOpen, setGridOpen] = useState(false);

  return (
    <>
      <KeyboardNav currentSlug={slug} onToggleGrid={() => setGridOpen((v) => !v)} gridOpen={gridOpen} />
      <FloatingDock currentSlug={slug} onToggleGrid={() => setGridOpen(true)} />
      <GridOverview open={gridOpen} onClose={() => setGridOpen(false)} />
    </>
  );
}
