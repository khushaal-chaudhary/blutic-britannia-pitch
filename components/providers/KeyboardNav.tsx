"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { allUseCases } from "@/content/use-cases";

function smoothScrollToSection(direction: 1 | -1) {
  const lenis = window.__lenis;
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
  if (!sections.length) return;

  const currentY = window.scrollY;
  // give some tolerance so we don't jump to the section we're already on
  const tolerance = 24;

  let target: HTMLElement | undefined;
  if (direction === 1) {
    target = sections.find((s) => s.offsetTop > currentY + tolerance);
  } else {
    // last section that starts at least `tolerance`px above current
    const above = sections.filter((s) => s.offsetTop < currentY - tolerance);
    target = above[above.length - 1];
  }
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function KeyboardNav({
  currentSlug,
  onToggleGrid,
  gridOpen,
}: {
  currentSlug?: string;
  onToggleGrid: () => void;
  gridOpen: boolean;
}) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (gridOpen) return; // let the grid handle its own keys

      const active = allUseCases.filter((u) => u.status === "active");

      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        onToggleGrid();
        return;
      }
      if (e.key === "ArrowDown" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        smoothScrollToSection(1);
        return;
      }
      if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        smoothScrollToSection(-1);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const idx = active.findIndex((u) => u.slug === currentSlug);
        const nextActive = active[(idx + dir + active.length) % active.length];
        if (nextActive && nextActive.slug !== currentSlug) router.push(`/${nextActive.slug}`);
        return;
      }
      if (e.key === "Home") {
        e.preventDefault();
        window.__lenis?.scrollTo(0, { duration: 1.6 }) ?? window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (e.key === "End") {
        e.preventDefault();
        const max = document.documentElement.scrollHeight;
        window.__lenis?.scrollTo(max, { duration: 1.6 }) ?? window.scrollTo({ top: max, behavior: "smooth" });
        return;
      }
      if (/^[1-9]$/.test(e.key)) {
        const target = allUseCases[parseInt(e.key, 10) - 1];
        if (target?.status === "active") router.push(`/${target.slug}`);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentSlug, onToggleGrid, gridOpen, router]);

  return null;
}
