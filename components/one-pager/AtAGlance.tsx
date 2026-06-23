"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function AtAGlance({ data }: { data: UseCase }) {
  const g = data.atAGlance;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const beforeOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.6, 0.55, 0.5]);
  const beforeFilter = useTransform(scrollYProgress, [0.2, 0.5, 0.8], ["blur(1.6px)", "blur(0px)", "blur(1.6px)"]);

  if (!g) return null;

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-paper">
      {/* faint mesh + grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]">
        <div className="absolute -left-32 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-blutic/12 blur-[160px]" />
        <div className="absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full bg-blutic-light/15 blur-[150px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "linear-gradient(to right, #0B1F3A 1px, transparent 1px), linear-gradient(to bottom, #0B1F3A 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }} />

      <div className="relative mx-auto max-w-[1440px] px-8 py-28 md:px-14 md:py-36">
        {/* Eyebrow + Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: easeApple }}
          className="mb-8 flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-ink/55"
        >
          <span className="h-px w-12 bg-ink/25" />
          AT A GLANCE
          <span className="h-px w-12 bg-ink/25" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, ease: easeApple }}
          className="max-w-[920px] font-display tracking-tightest text-[clamp(34px,4.6vw,68px)] font-light leading-[1.07] text-ink"
        >
          From <span className="italic font-normal text-ink/45">six weeks of guesswork</span> to <span className="italic font-normal text-blutic">eight seconds of evidence</span>.
        </motion.h2>

        {/* Before / After panel */}
        <div className="relative mt-16 grid grid-cols-1 overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_40px_120px_-30px_rgba(11,31,58,0.18)] md:grid-cols-2">
          {/* divider */}
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-ink/12 to-transparent md:block" />

          {/* center arrow chip */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.9, delay: 0.6, ease: easeApple }}
              className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-[0_18px_40px_-10px_rgba(30,108,232,0.45)]"
            >
              <svg width="18" height="14" viewBox="0 0 22 14" fill="none">
                <path d="M1 7 L20 7 M14 1 L20 7 L14 13" stroke="#7AB0FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </div>

          {/* BEFORE */}
          <motion.div
            style={{ opacity: beforeOpacity, filter: beforeFilter }}
            className="relative bg-[#F1F3F7] px-8 py-12 md:px-12 md:py-16"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.22em] text-ink/45">
                01 · {g.before.title.toUpperCase()}
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-ink/35 tabular">
                MANUAL
              </span>
            </div>

            {/* messy paper stack */}
            <div className="relative mt-10 h-[180px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24, rotate: 0 }}
                  whileInView={{ opacity: 0.55 - i * 0.06, y: 0, rotate: (i - 2) * 3 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: easeApple }}
                  className="absolute h-[156px] w-[122px] rounded-md border border-ink/15 bg-white shadow-[0_8px_24px_-10px_rgba(11,31,58,0.2)]"
                  style={{
                    left: `${30 + i * 22}px`,
                    top: `${i * 6}px`,
                  }}
                >
                  <div className="m-3 h-1 w-12 bg-ink/15" />
                  <div className="mx-3 h-0.5 w-16 bg-ink/10" />
                  <div className="mx-3 mt-1 h-0.5 w-14 bg-ink/10" />
                  <div className="mx-3 mt-1 h-0.5 w-16 bg-ink/10" />
                  <div className="mx-3 mt-1 h-0.5 w-10 bg-ink/10" />
                  <div className="mx-3 mt-1 h-0.5 w-14 bg-ink/10" />
                  <div className="mx-3 mt-1 h-0.5 w-12 bg-ink/10" />
                </motion.div>
              ))}
            </div>

            <ul className="mt-10 space-y-2.5">
              {g.before.descriptors.map((d, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.1, ease: easeApple }}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-ink/60"
                >
                  <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-ink/30" />
                  {d}
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 border-t border-ink/10 pt-5">
              <div className="font-mono text-[10px] tracking-[0.22em] text-ink/45">TIME TO INSIGHT</div>
              <div className="mt-1 font-display tabular text-[clamp(40px,4vw,60px)] font-light leading-none text-ink/65">
                {g.before.timestamp}
              </div>
            </div>
          </motion.div>

          {/* AFTER */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1.1, delay: 0.35, ease: easeApple }}
            className="relative bg-white px-8 py-12 md:px-12 md:py-16"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.22em] text-blutic">
                02 · {g.after.title.toUpperCase()}
              </span>
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-blutic">
                <span className="relative inline-flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-blutic" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blutic" />
                </span>
                LIVE
              </span>
            </div>

            {/* query bar + brief card mock */}
            <div className="mt-10">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.7, delay: 0.5, ease: easeApple }}
                className="flex items-center gap-3 rounded-xl border border-blutic/20 bg-mist px-4 py-3"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="6" cy="6" r="4.5" stroke="#1E6CE8" strokeWidth="1.4" />
                  <path d="M9.5 9.5 L12.5 12.5" stroke="#1E6CE8" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <span className="font-mono text-[12px] leading-tight text-ink/75">{g.after.query}</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.8, delay: 0.85, ease: easeApple }}
                className="mt-3 rounded-xl border border-ink/8 bg-white p-5 shadow-[0_12px_30px_-15px_rgba(11,31,58,0.18)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg width="12" height="12" viewBox="0 0 22 22" fill="none">
                      <path d="M3 11 L9 17 L19 5" stroke="#1E6CE8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-blutic">BRIEF READY</span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink/45 tabular">8.2s</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {g.after.descriptors.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-[12.5px] leading-[1.55] text-ink/75">
                      <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-blutic" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-ink/8 pt-3">
                  <Chip>23 papers</Chip>
                  <Chip>4 patents</Chip>
                  <Chip>2 FSSAI</Chip>
                </div>
              </motion.div>
            </div>

            <div className="mt-10 border-t border-ink/10 pt-5">
              <div className="font-mono text-[10px] tracking-[0.22em] text-blutic">TIME TO INSIGHT</div>
              <div className="mt-1 font-display tabular text-[clamp(40px,4vw,60px)] font-light leading-none text-ink">
                {g.after.timestamp}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 stat row */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-4">
          {g.cornerStats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: easeApple }}
              className="relative bg-paper px-6 py-8 md:px-8 md:py-10"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-display tabular text-[clamp(40px,4.4vw,68px)] font-light leading-none text-ink">
                  {s.value}
                </span>
                {s.unit && (
                  <span className="font-display text-[clamp(18px,1.8vw,26px)] font-light leading-none text-blutic">
                    {s.unit}
                  </span>
                )}
              </div>
              <div className="mt-3 font-mono text-[10px] tracking-[0.22em] text-ink/55">
                {s.label.toUpperCase()}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pipeline strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, delay: 0.3, ease: easeApple }}
          className="mt-14 flex flex-col gap-6"
        >
          <div className="font-mono text-[10px] tracking-[0.22em] text-ink/45">
            THE PIPELINE — FIVE STEPS, ONE OUTCOME
          </div>
          <div className="relative grid grid-cols-2 gap-y-6 md:grid-cols-5 md:gap-x-4">
            {/* connecting line */}
            <div className="pointer-events-none absolute left-0 right-0 top-[10px] hidden h-px bg-gradient-to-r from-blutic/30 via-blutic-light/40 to-blutic/30 md:block" />
            {g.pipeline.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.12, ease: easeApple }}
                className="relative flex flex-col items-start gap-3 md:items-center md:text-center"
              >
                <div className="relative grid h-5 w-5 place-items-center rounded-full border border-blutic/30 bg-paper">
                  <span className="h-2 w-2 rounded-full bg-blutic" />
                </div>
                <div className="font-display text-[clamp(16px,1.3vw,20px)] font-normal leading-tight text-ink">
                  {p.label}
                </div>
                <div className="font-mono text-[10px] leading-[1.5] tracking-[0.12em] text-ink/45">
                  {p.hint}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-blutic/20 bg-blutic/5 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-blutic">
      {children}
    </span>
  );
}
