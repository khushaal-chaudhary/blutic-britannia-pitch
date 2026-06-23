"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function Scenario({ data }: { data: UseCase }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30%" });
  const [stage, setStage] = useState(0); // 0 idle, 1 typing, 2 thinking, 3 result

  useEffect(() => {
    if (!inView) return;
    const t1 = setTimeout(() => setStage(1), 400);
    const t2 = setTimeout(() => setStage(2), 1800);
    const t3 = setTimeout(() => setStage(3), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [inView]);

  return (
    <section ref={ref} className="relative isolate bg-mist">
      <div className="mx-auto max-w-[1440px] px-8 py-32 md:px-14 md:py-44">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, ease: easeApple }}
          className="mb-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-ink/55"
        >
          <span className="h-px w-12 bg-ink/25" />
          AT BRITANNIA, IT FEELS LIKE THIS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: easeApple }}
          className="max-w-[860px] font-display tracking-tightest text-[clamp(34px,4.6vw,68px)] font-light leading-[1.08] text-ink"
        >
          A question that used to take a fortnight,{" "}
          <span className="italic font-normal text-blutic">answered in eight seconds.</span>
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.3fr] md:gap-14">
          <div className="flex flex-col justify-end">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-ink/90 font-display text-[14px] text-white">
                AR
              </div>
              <div>
                <div className="text-[14px] font-medium text-ink">
                  {data.scenario.persona.split("·")[0].trim()}
                </div>
                <div className="font-mono text-[10px] tracking-[0.18em] text-ink/50">
                  {data.scenario.persona.split("·")[1]?.trim().toUpperCase()}
                </div>
              </div>
            </div>
            <p className="mt-6 text-[15px] leading-[1.6] text-ink/60">
              A working day at Britannia's Bengaluru R&amp;D centre. A new product brief lands. Time-to-insight: minutes, not weeks.
            </p>
          </div>

          {/* mock product UI */}
          <div className="relative overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-[0_30px_80px_-20px_rgba(11,31,58,0.18)]">
            <div className="flex items-center justify-between border-b border-ink/8 px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] text-ink/40">
                BLUTIC · LITERATURE
              </div>
              <div className="w-12" />
            </div>

            <div className="space-y-5 px-6 py-7 md:px-8 md:py-9">
              {/* Prompt */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: stage >= 1 ? 1 : 0, y: stage >= 1 ? 0 : 12 }}
                transition={{ duration: 0.6, ease: easeApple }}
                className="flex justify-end"
              >
                <div className="max-w-[78%] rounded-2xl rounded-tr-md bg-ink px-4 py-3 text-[14px] leading-[1.5] text-white">
                  {data.scenario.prompt}
                </div>
              </motion.div>

              {/* Thinking */}
              {stage === 2 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-ink/50"
                >
                  <Spinner />
                  Searching 250M papers · 138M patents · FSSAI feed…
                </motion.div>
              )}

              {/* Response */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 14 }}
                transition={{ duration: 0.7, ease: easeApple }}
                className="rounded-2xl rounded-tl-md border border-blutic/15 bg-mist p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
                      <path d="M3 11 L9 17 L19 5" stroke="#1E6CE8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-blutic">
                      BLUTIC · BRIEF READY
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-ink/50 tabular">
                    {(data.scenario.response.timeMs / 1000).toFixed(1)}s
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {data.scenario.response.bullets.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: stage >= 3 ? 1 : 0, x: stage >= 3 ? 0 : -6 }}
                      transition={{ duration: 0.5, delay: 0.15 + i * 0.12, ease: easeApple }}
                      className="flex gap-2.5 text-[13.5px] leading-[1.55] text-ink/80"
                    >
                      <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-blutic" />
                      {b}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center gap-3 border-t border-blutic/10 pt-3">
                  {data.scenario.response.sources.map((s, i) => (
                    <span key={i} className="font-mono text-[10px] tracking-[0.18em] text-ink/55">
                      {s.count} {s.kind === "regulation" ? "FSSAI" : s.kind.toUpperCase() + "S"}
                    </span>
                  ))}
                  <span className="ml-auto font-mono text-[10px] tracking-[0.18em] text-blutic">
                    VIEW SOURCES →
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Spinner() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" className="animate-spin">
      <circle cx="7" cy="7" r="5.5" stroke="#0B1F3A" strokeOpacity="0.15" strokeWidth="1.5" fill="none" />
      <path d="M12.5 7 A 5.5 5.5 0 0 0 7 1.5" stroke="#1E6CE8" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
