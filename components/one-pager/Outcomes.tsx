"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import type { UseCase, OutcomeStat } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function Outcomes({ data }: { data: UseCase }) {
  return (
    <section className="relative isolate bg-paper">
      <div className="mx-auto max-w-[1440px] px-8 py-32 md:px-14 md:py-44">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, ease: easeApple }}
          className="mb-12 flex items-center justify-between"
        >
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-ink/55">
            <span className="h-px w-12 bg-ink/25" />
            THE OUTCOMES
          </div>
          <div className="hidden font-mono text-[11px] tracking-[0.18em] text-ink/40 md:block">
            MEASURED · BRITANNIA PILOT TARGETS
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: easeApple }}
          className="max-w-[860px] font-display tracking-tightest text-[clamp(34px,4.6vw,68px)] font-light leading-[1.08] text-ink"
        >
          What this looks like, six months in.{" "}
          <span className="italic font-normal text-blutic">In numbers.</span>
        </motion.h2>

        <div className="mt-20 grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
          {data.outcomes.map((o, i) => (
            <StatCard key={o.label} stat={o} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index }: { stat: OutcomeStat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (inView) {
      const controls = animate(count, stat.value, {
        duration: 1.8,
        ease: easeApple,
        delay: 0.2 + index * 0.1,
      });
      return controls.stop;
    }
  }, [inView, count, stat.value, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: easeApple }}
      className="group relative"
    >
      <div className="absolute -left-6 top-3 hidden font-mono text-[10px] tracking-[0.22em] text-ink/30 md:block">
        0{index + 1}
      </div>

      <div className="flex items-baseline gap-2">
        <motion.span className="font-display tabular text-[clamp(96px,12vw,196px)] font-light leading-none text-ink">
          {rounded}
        </motion.span>
        <span className="font-display text-[clamp(40px,5vw,76px)] font-light leading-none text-blutic">
          {stat.suffix}
        </span>
      </div>

      <div className="mt-4 h-px w-16 bg-amber transition-all duration-700 ease-apple group-hover:w-32" />

      <div className="mt-5 font-display text-[clamp(22px,1.8vw,28px)] font-normal leading-[1.2] text-ink">
        {stat.label}
      </div>
      <p className="mt-3 max-w-[420px] text-[15px] leading-[1.6] text-ink/60">
        {stat.translation}
      </p>
    </motion.div>
  );
}
