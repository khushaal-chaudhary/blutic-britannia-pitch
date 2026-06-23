"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function HowItWorks({ data }: { data: UseCase }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = data.steps.length;
    const idx = Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999)));
    if (idx !== active) setActive(idx);
  });

  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative bg-paper">
      <div className="mx-auto max-w-[1440px] px-8 md:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.95fr_1.25fr] md:gap-20">
          {/* Sticky left rail */}
          <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center">
            <div className="mb-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-ink/55">
              <span className="h-px w-12 bg-ink/25" />
              HOW IT WORKS
            </div>

            <div className="relative">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: easeApple }}
              >
                <div className="font-display tabular text-[clamp(96px,12vw,184px)] font-light leading-none text-ink/10">
                  {data.steps[active].index}
                </div>
                <div className="mt-2 font-mono text-[11px] tracking-[0.22em] text-blutic">
                  {data.steps[active].techLabel.toUpperCase()}
                </div>
                <h3 className="mt-4 font-display tracking-tightest text-[clamp(28px,3vw,46px)] font-light leading-[1.1] text-ink">
                  {data.steps[active].name}
                </h3>
              </motion.div>
            </div>

            <div className="mt-10 hidden flex-col gap-2 md:flex">
              {data.steps.map((s, i) => (
                <div key={s.index} className="flex items-center gap-3">
                  <div className="relative h-px w-12 bg-ink/15">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-blutic"
                      animate={{ width: i <= active ? "100%" : "0%" }}
                      transition={{ duration: 0.6, ease: easeApple }}
                    />
                  </div>
                  <span
                    className={`font-mono text-[11px] tracking-[0.18em] transition-colors ${
                      i === active ? "text-ink" : "text-ink/40"
                    }`}
                  >
                    {s.index} · {s.name.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>

            {/* mobile progress bar */}
            <div className="mt-6 h-px w-full bg-ink/10 md:hidden">
              <motion.div style={{ width: progress }} className="h-full bg-blutic" />
            </div>
          </div>

          {/* Scrolling right column */}
          <div className="flex flex-col gap-[18vh] py-[20vh]">
            {data.steps.map((s, i) => (
              <motion.article
                key={s.index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-30% 0px -30% 0px" }}
                transition={{ duration: 0.9, ease: easeApple }}
                className="relative"
              >
                <StepGlyph index={i} />
                <h4 className="mt-8 font-display text-[clamp(24px,2.4vw,36px)] font-normal leading-[1.2] text-ink">
                  {s.analogy}
                </h4>
                <p className="mt-6 max-w-[520px] text-[15px] leading-[1.65] text-ink/60">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink/40">
                    UNDER THE HOOD —{" "}
                  </span>
                  {s.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepGlyph({ index }: { index: number }) {
  // 5 distinct minimalist glyphs
  const glyphs = [
    // 0 - documents flowing in
    <g key="0">
      <rect x="6" y="14" width="22" height="28" rx="2" fill="#fff" stroke="#1E6CE8" />
      <rect x="14" y="10" width="22" height="28" rx="2" fill="#fff" stroke="#1E6CE8" />
      <rect x="22" y="6" width="22" height="28" rx="2" fill="#fff" stroke="#1E6CE8" />
      <path d="M52 20 L68 20 M62 14 L68 20 L62 26" stroke="#1E6CE8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <circle cx="76" cy="20" r="6" fill="#1E6CE8" />
    </g>,
    // 1 - text with underlines
    <g key="1">
      <rect x="6" y="8" width="68" height="40" rx="3" fill="#fff" stroke="#1E6CE8" />
      <line x1="12" y1="18" x2="46" y2="18" stroke="#1E6CE8" strokeWidth="2" />
      <line x1="50" y1="18" x2="68" y2="18" stroke="#7AB0FF" strokeWidth="2" />
      <line x1="12" y1="28" x2="32" y2="28" stroke="#7AB0FF" strokeWidth="2" />
      <line x1="36" y1="28" x2="58" y2="28" stroke="#1E6CE8" strokeWidth="2" />
      <line x1="12" y1="38" x2="42" y2="38" stroke="#1E6CE8" strokeWidth="2" />
    </g>,
    // 2 - constellation of dots
    <g key="2">
      {[
        [16, 18], [30, 30], [44, 14], [58, 24], [72, 36], [22, 42], [48, 42], [62, 12],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3 : 2} fill="#1E6CE8" />
      ))}
      <line x1="16" y1="18" x2="30" y2="30" stroke="#1E6CE8" strokeOpacity="0.4" />
      <line x1="30" y1="30" x2="44" y2="14" stroke="#1E6CE8" strokeOpacity="0.4" />
      <line x1="44" y1="14" x2="58" y2="24" stroke="#1E6CE8" strokeOpacity="0.4" />
      <line x1="58" y1="24" x2="48" y2="42" stroke="#1E6CE8" strokeOpacity="0.4" />
    </g>,
    // 3 - conversational nodes
    <g key="3">
      <rect x="6" y="10" width="32" height="20" rx="10" fill="#1E6CE8" />
      <rect x="44" y="28" width="36" height="20" rx="10" fill="#fff" stroke="#1E6CE8" />
      <circle cx="14" cy="20" r="2" fill="#fff" />
      <circle cx="22" cy="20" r="2" fill="#fff" />
      <circle cx="30" cy="20" r="2" fill="#fff" />
      <line x1="52" y1="38" x2="74" y2="38" stroke="#1E6CE8" strokeWidth="2" />
    </g>,
    // 4 - graph
    <g key="4">
      <circle cx="22" cy="14" r="5" fill="#1E6CE8" />
      <circle cx="62" cy="20" r="6" fill="#1E6CE8" />
      <circle cx="14" cy="42" r="4" fill="#1E6CE8" />
      <circle cx="44" cy="38" r="7" fill="#7AB0FF" />
      <circle cx="74" cy="42" r="5" fill="#1E6CE8" />
      <line x1="22" y1="14" x2="44" y2="38" stroke="#1E6CE8" strokeOpacity="0.5" />
      <line x1="62" y1="20" x2="44" y2="38" stroke="#1E6CE8" strokeOpacity="0.5" />
      <line x1="14" y1="42" x2="44" y2="38" stroke="#1E6CE8" strokeOpacity="0.5" />
      <line x1="74" y1="42" x2="44" y2="38" stroke="#1E6CE8" strokeOpacity="0.5" />
      <line x1="22" y1="14" x2="62" y2="20" stroke="#1E6CE8" strokeOpacity="0.3" />
    </g>,
  ];
  return (
    <svg width="92" height="56" viewBox="0 0 92 56" fill="none">
      {glyphs[index]}
    </svg>
  );
}
