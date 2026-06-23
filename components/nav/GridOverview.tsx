"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { allUseCases, functionColor } from "@/content/use-cases";
import { easeApple } from "@/lib/utils";

export default function GridOverview({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const lenis = window.__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-ink/95 backdrop-blur-2xl"
          data-lenis-prevent
        >
          {/* subtle mesh */}
          <div className="pointer-events-none fixed inset-0 opacity-30 mesh" />

          <div className="relative mx-auto max-w-[1440px] px-8 py-16 md:px-14 md:py-20">
            <div className="mb-12 flex items-center justify-between">
              <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-blutic-light">
                <span className="h-px w-12 bg-blutic-light/60" />
                AI/ML USE CASE LIBRARY · 11 BRIEFS
              </div>
              <button
                onClick={onClose}
                className="group flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] tracking-[0.22em] text-white/70 transition hover:border-white hover:text-white"
              >
                CLOSE
                <span className="font-mono text-[10px] opacity-60">ESC</span>
              </button>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: easeApple }}
              className="mb-16 max-w-[840px] font-display tracking-tightest text-[clamp(36px,4.4vw,64px)] font-light leading-[1.08] text-white"
            >
              Eleven briefs.{" "}
              <span className="italic font-normal text-blutic-light">
                One — fully built. Ten — coming.
              </span>
            </motion.h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allUseCases.map((u, i) => {
                const c = functionColor(u.functionArea);
                const locked = u.status === "locked";
                const card = (
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.04, ease: easeApple }}
                    whileHover={!locked ? { y: -4 } : undefined}
                    className={`group relative h-full overflow-hidden rounded-2xl border p-7 transition ${
                      locked
                        ? "border-white/8 bg-white/[0.02]"
                        : "border-white/15 bg-white/[0.04] hover:border-blutic-light/60 hover:bg-white/[0.07]"
                    }`}
                  >
                    {/* corner color tag */}
                    <div
                      className="absolute right-0 top-0 h-16 w-16"
                      style={{
                        background: `radial-gradient(circle at top right, ${c}30, transparent 70%)`,
                      }}
                    />
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono text-[10px] tracking-[0.22em]"
                        style={{ color: locked ? "rgba(255,255,255,0.4)" : c === "#5A6A85" ? "#A8B5CC" : c }}
                      >
                        {u.functionArea.toUpperCase()}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.22em] text-white/35 tabular">
                        {String(u.index).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-[clamp(20px,1.8vw,26px)] font-normal leading-[1.18] text-white">
                      {u.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-[1.55] text-white/55">{u.tagline}</p>

                    <div className="mt-7 flex items-center justify-between border-t border-white/8 pt-4">
                      {locked ? (
                        <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-amber">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                          PHASE 2
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-blutic-light">
                          <span className="relative inline-flex h-1.5 w-1.5">
                            <span className="absolute inset-0 animate-ping rounded-full bg-blutic-light" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blutic-light" />
                          </span>
                          LIVE
                        </span>
                      )}
                      <span
                        className={`font-mono text-[10px] tracking-[0.22em] transition ${
                          locked ? "text-white/25" : "text-white/55 group-hover:text-white"
                        }`}
                      >
                        {locked ? "LOCKED" : "OPEN →"}
                      </span>
                    </div>
                  </motion.div>
                );

                return locked ? (
                  <div key={u.slug} aria-disabled>
                    {card}
                  </div>
                ) : (
                  <Link key={u.slug} href={`/${u.slug}`} onClick={onClose} aria-label={u.title}>
                    {card}
                  </Link>
                );
              })}
            </div>

            <div className="mt-16 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.22em] text-white/40">
              BLUTIC × BRITANNIA · ALL BRIEFS PROPRIETARY &amp; CONFIDENTIAL
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
