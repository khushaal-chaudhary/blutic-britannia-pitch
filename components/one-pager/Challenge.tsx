"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function Challenge({ data }: { data: UseCase }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-ink text-white grain">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute -left-32 top-1/3 h-[520px] w-[520px] rounded-full bg-blutic/30 blur-[180px]" />
        <div className="absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-blutic-light/20 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-8 py-32 md:px-14 md:py-44">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: easeApple }}
          className="mb-14 flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-blutic-light"
        >
          <span className="h-px w-12 bg-blutic-light/60" />
          {data.challenge.eyebrow.toUpperCase()}
        </motion.div>

        <motion.h2
          style={{ y }}
          className="font-display tracking-tightest text-[clamp(36px,5.4vw,84px)] font-light leading-[1.05] text-white"
        >
          {data.challenge.headline.split(" ").map((word, i) => {
            const emphasised =
              /breakthrough|buried|read|chase|missed|lucky|frontier/i.test(word);
            return (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.7, delay: i * 0.025, ease: easeApple }}
                className="mr-[0.22em] inline-block"
                style={{
                  fontStyle: emphasised ? "italic" : "normal",
                  color: emphasised ? "#7AB0FF" : undefined,
                  fontWeight: emphasised ? 400 : 300,
                }}
              >
                {word}
              </motion.span>
            );
          })}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9, delay: 0.3, ease: easeApple }}
          className="mt-12 max-w-[760px] text-[clamp(17px,1.25vw,21px)] leading-[1.65] text-white/65"
        >
          {data.challenge.body}
        </motion.p>

        {data.challenge.stats && (
          <div className="mt-20 grid grid-cols-3 gap-8 border-t border-white/10 pt-12">
            {data.challenge.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: easeApple }}
              >
                <div className="font-display tabular text-[clamp(40px,4vw,68px)] font-light leading-none text-white">
                  {s.value}
                </div>
                <div className="mt-3 font-mono text-[11px] tracking-[0.18em] text-white/55">
                  {s.label.toUpperCase()}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
