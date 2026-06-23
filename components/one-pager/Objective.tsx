"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

const LINES: Array<{ text: string; emphasis?: { word: string; replace: React.ReactNode } }> = [
  { text: "Automate and accelerate the discovery, synthesis, and extraction" },
  { text: "of critical knowledge from relevant scientific publications" },
  {
    text: "to uncover interdisciplinary insights that drive faster R&D,",
    emphasis: {
      word: "interdisciplinary insights",
      replace: <span className="italic font-normal text-blutic">interdisciplinary insights</span>,
    },
  },
  { text: "better product innovation, and lower cost." },
];

export default function Objective({ data }: { data: UseCase }) {
  void data;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const o1 = useTransform(scrollYProgress, [0.18, 0.32], [0.16, 1]);
  const o2 = useTransform(scrollYProgress, [0.28, 0.42], [0.16, 1]);
  const o3 = useTransform(scrollYProgress, [0.38, 0.52], [0.16, 1]);
  const o4 = useTransform(scrollYProgress, [0.48, 0.62], [0.16, 1]);
  const opacities = [o1, o2, o3, o4];

  return (
    <section ref={ref} className="relative isolate bg-paper">
      <div className="mx-auto max-w-[1440px] px-8 py-32 md:px-14 md:py-44">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: easeApple }}
          className="mb-16 flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-ink/55"
        >
          <span className="h-px w-12 bg-ink/25" />
          THE OBJECTIVE
        </motion.div>

        <div className="font-display tracking-tightest text-[clamp(32px,4.6vw,72px)] font-light leading-[1.1] text-ink">
          {LINES.map((line, i) => (
            <motion.div key={i} style={{ opacity: opacities[i] }} className="block py-1">
              {line.emphasis ? (
                <>
                  to uncover {line.emphasis.replace} that drive faster R&amp;D,
                </>
              ) : (
                line.text
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-20 hairline"
        />
      </div>
    </section>
  );
}
