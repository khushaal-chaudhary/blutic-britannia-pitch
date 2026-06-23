"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function Hero({ data }: { data: UseCase }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const meshY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const meshScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const idx = String(data.index).padStart(2, "0");

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-paper">
      <motion.div
        style={{ y: meshY, scale: meshScale }}
        className="absolute inset-0 -z-10 mesh opacity-90 animate-shimmer will-change-transform"
      />
      <motion.div
        style={{ opacity }}
        className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-[1440px] items-center justify-between px-8 pt-10 md:px-14"
      >
        <BluticMark />
        <div className="font-mono text-[11px] tracking-widest text-ink/60">
          BLUTIC × BRITANNIA · USE CASE BRIEF
        </div>
      </motion.div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-0 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-center px-8 pb-28 pt-32 md:px-14"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easeApple }}
          className="mb-10 flex items-center gap-4"
        >
          <span className="font-mono text-[11px] tracking-[0.22em] text-blutic">
            {data.functionArea.toUpperCase()}
          </span>
          <span className="h-px w-12 bg-blutic/40" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-ink/50">
            USE CASE {idx} / 11
          </span>
        </motion.div>

        <h1 className="font-display tracking-tightest text-ink">
          {data.title.split(" ").map((word, i, arr) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.15 + i * 0.08, ease: easeApple }}
              className="mr-[0.25em] inline-block text-[clamp(56px,9vw,148px)] leading-[0.92]"
              style={{
                fontWeight: i === arr.length - 1 ? 300 : 500,
                fontStyle: i === arr.length - 1 ? "italic" : "normal",
                color: i === arr.length - 1 ? "#1E6CE8" : undefined,
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: easeApple }}
          className="mt-10 max-w-[680px] text-[clamp(18px,1.4vw,22px)] leading-[1.55] text-ink/70"
        >
          {data.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-8 right-8 flex items-end justify-between md:left-14 md:right-14"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-ink/55">
            <span className="relative inline-flex h-7 w-px overflow-hidden bg-ink/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-2 bg-blutic"
                animate={{ y: ["0%", "550%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: easeApple }}
              />
            </span>
            SCROLL TO EXPLORE
          </div>
          <FloatingPapers />
        </motion.div>
      </motion.div>
    </section>
  );
}

function BluticMark() {
  return (
    <div className="flex items-center gap-2.5">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M3 11 L9 17 L19 5" stroke="#1E6CE8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-[20px] font-medium tracking-tight text-ink">
        blutic
      </span>
    </div>
  );
}

function FloatingPapers() {
  return (
    <svg width="120" height="68" viewBox="0 0 120 68" className="opacity-90">
      <defs>
        <linearGradient id="paperFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#E8F1FF" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 + i * 0.12, duration: 0.8, ease: easeApple }}
        >
          <motion.rect
            x={6 + i * 26}
            y={10 + (i % 2) * 6}
            width="22"
            height="30"
            rx="2"
            fill="url(#paperFill)"
            stroke="#1E6CE8"
            strokeOpacity="0.35"
            strokeWidth="1"
            animate={{ y: [10 + (i % 2) * 6, 14 + (i % 2) * 6, 10 + (i % 2) * 6] }}
            transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <line x1={9 + i * 26} y1={18 + (i % 2) * 6} x2={25 + i * 26} y2={18 + (i % 2) * 6} stroke="#1E6CE8" strokeOpacity="0.3" />
          <line x1={9 + i * 26} y1={23 + (i % 2) * 6} x2={22 + i * 26} y2={23 + (i % 2) * 6} stroke="#1E6CE8" strokeOpacity="0.25" />
          <line x1={9 + i * 26} y1={28 + (i % 2) * 6} x2={24 + i * 26} y2={28 + (i % 2) * 6} stroke="#1E6CE8" strokeOpacity="0.2" />
        </motion.g>
      ))}
      <circle cx="105" cy="34" r="6" fill="#1E6CE8" />
      <circle cx="105" cy="34" r="11" fill="none" stroke="#1E6CE8" strokeOpacity="0.4" />
      <circle cx="105" cy="34" r="16" fill="none" stroke="#1E6CE8" strokeOpacity="0.2" />
    </svg>
  );
}
