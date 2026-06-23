"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { allUseCases } from "@/content/use-cases";
import { easeApple } from "@/lib/utils";

export default function FloatingDock({
  currentSlug,
  onToggleGrid,
}: {
  currentSlug?: string;
  onToggleGrid: () => void;
}) {
  const [shown, setShown] = useState(false);
  const [scrolledPct, setScrolledPct] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 1400);
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setScrolledPct(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const current = allUseCases.find((u) => u.slug === currentSlug);
  const active = allUseCases.filter((u) => u.status === "active");
  const idxInActive = active.findIndex((u) => u.slug === currentSlug);
  const prev = idxInActive > 0 ? active[idxInActive - 1] : undefined;
  const next = idxInActive < active.length - 1 ? active[idxInActive + 1] : undefined;

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ duration: 0.7, ease: easeApple }}
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
        >
          <div className="glass relative flex items-center gap-1 rounded-full px-2 py-2">
            {/* progress ring around current label */}
            <DockButton disabled={!prev} href={prev ? `/${prev.slug}` : undefined} aria="Previous use case">
              <Arrow direction="left" />
            </DockButton>

            <div className="relative mx-1 flex items-center gap-3 rounded-full bg-white/70 px-4 py-2">
              <div className="font-mono text-[10px] tracking-[0.18em] text-ink/55 tabular">
                {current ? String(current.index).padStart(2, "0") : "--"} / 11
              </div>
              <div className="h-4 w-px bg-ink/15" />
              <div className="font-display text-[13.5px] font-medium text-ink">
                {current?.title ?? "Britannia Pitch"}
              </div>
              <div className="ml-2 hidden h-1 w-16 overflow-hidden rounded-full bg-ink/10 md:block">
                <motion.div
                  className="h-full bg-blutic"
                  animate={{ width: `${scrolledPct * 100}%` }}
                  transition={{ ease: "linear", duration: 0.1 }}
                />
              </div>
            </div>

            <DockButton disabled={!next} href={next ? `/${next.slug}` : undefined} aria="Next use case">
              <Arrow direction="right" />
            </DockButton>

            <div className="mx-1 h-6 w-px bg-ink/12" />

            <button
              onClick={onToggleGrid}
              className="group grid h-9 w-9 place-items-center rounded-full transition hover:bg-ink hover:text-white"
              aria-label="Open use-case grid"
              title="Open grid (G)"
            >
              <GridIcon />
            </button>
          </div>

          <div className="mt-2 text-center font-mono text-[9.5px] tracking-[0.22em] text-ink/40">
            ←/→ NAVIGATE · G GRID · 1–9 JUMP
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DockButton({
  href,
  children,
  disabled,
  aria,
}: {
  href?: string;
  children: React.ReactNode;
  disabled?: boolean;
  aria: string;
}) {
  if (disabled || !href) {
    return (
      <div
        aria-label={aria}
        className="grid h-9 w-9 place-items-center rounded-full text-ink/25"
      >
        {children}
      </div>
    );
  }
  return (
    <Link
      href={href}
      aria-label={aria}
      className="group grid h-9 w-9 place-items-center rounded-full text-ink transition hover:bg-ink hover:text-white"
    >
      {children}
    </Link>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d={direction === "right" ? "M3 7 H11 M8 4 L11 7 L8 10" : "M11 7 H3 M6 4 L3 7 L6 10"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="2" y="2" width="4" height="4" rx="0.8" fill="currentColor" />
      <rect x="8" y="2" width="4" height="4" rx="0.8" fill="currentColor" />
      <rect x="2" y="8" width="4" height="4" rx="0.8" fill="currentColor" />
      <rect x="8" y="8" width="4" height="4" rx="0.8" fill="currentColor" />
    </svg>
  );
}
