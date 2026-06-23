"use client";

import { motion } from "framer-motion";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function InvestmentBuild({ data }: { data: UseCase }) {
  const inv = data.investment;
  if (!inv) return null;

  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -right-32 top-1/4 h-[460px] w-[460px] rounded-full bg-blutic-light/15 blur-[180px]" />
        <div className="absolute -left-24 bottom-0 h-[380px] w-[380px] rounded-full bg-amber/10 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-8 py-32 md:px-14 md:py-44">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, ease: easeApple }}
          className="mb-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-ink/55"
        >
          <span className="h-px w-12 bg-ink/25" />
          INVESTMENT &amp; BUILD
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: easeApple }}
          className="max-w-[920px] font-display tracking-tightest text-[clamp(34px,4.6vw,68px)] font-light leading-[1.07] text-ink"
        >
          A lean POC. <span className="italic font-normal text-blutic">Standing on open shoulders.</span>
        </motion.h2>

        <p className="mt-6 max-w-[680px] text-[clamp(16px,1.2vw,19px)] leading-[1.65] text-ink/60">
          We don't reinvent what the world's research community has already built. We compose proven open-source foundations and add the layer that matters most to Britannia — the one no vendor will sell you.
        </p>

        {/* Investment cards */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <InvestmentCard
            label="Proof of Concept"
            amount={inv.poc.amount}
            duration={inv.poc.duration}
            note={inv.poc.scope}
            accent="ink"
            delay={0}
          />
          <InvestmentCard
            label="Annual Run-Rate"
            amount={inv.runRate.amount}
            duration={inv.runRate.cadence}
            note={inv.runRate.note}
            accent="blutic"
            delay={0.15}
          />
        </div>

        {/* Reusable vs Custom */}
        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-2">
          <Column
            kind="reusable"
            title="What We Reuse"
            subtitle="Open foundations · Free at source"
            items={inv.reusableCustom.reusable}
          />
          <Column
            kind="custom"
            title="What We Build For Britannia"
            subtitle="The defensible delta"
            items={inv.reusableCustom.custom}
          />
        </div>

        {/* Versus context */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeApple }}
          className="mt-14 flex flex-col gap-2 border-t border-ink/10 pt-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] text-ink/45">
              FOR REFERENCE
            </div>
            <div className="mt-2 font-display text-[clamp(20px,1.8vw,28px)] font-light text-ink">
              Causaly / Patsnap enterprise: <span className="tabular text-ink/55">~₹3–5 Cr / year</span>, no Indian patent feed, no FSSAI overlay.
            </div>
          </div>
          <div className="font-mono text-[10px] tracking-[0.22em] text-blutic">
            BLUTIC · 30–50% LOWER · TENANT-PRIVATE
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InvestmentCard({
  label,
  amount,
  duration,
  note,
  accent,
  delay,
}: {
  label: string;
  amount: string;
  duration: string;
  note: string;
  accent: "ink" | "blutic";
  delay: number;
}) {
  const isBlutic = accent === "blutic";
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8, delay, ease: easeApple }}
      className={`relative overflow-hidden rounded-3xl p-10 md:p-12 ${
        isBlutic
          ? "bg-gradient-to-br from-blutic to-[#1659C7] text-white"
          : "bg-ink text-white"
      }`}
    >
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute -right-20 -top-20 h-[260px] w-[260px] rounded-full blur-[100px]"
          style={{ background: isBlutic ? "#7AB0FF" : "#1E6CE8" }}
        />
      </div>
      <div className="relative">
        <div className="font-mono text-[11px] tracking-[0.22em] text-white/65">
          {label.toUpperCase()}
        </div>
        <div className="mt-6 flex items-baseline gap-3">
          <span className="font-display tabular text-[clamp(56px,7vw,112px)] font-light leading-none">
            {amount}
          </span>
        </div>
        <div className="mt-4 font-display text-[clamp(16px,1.4vw,22px)] font-light text-white/75">
          {duration}
        </div>
        <div className="mt-10 max-w-[420px] border-t border-white/15 pt-5 text-[14px] leading-[1.6] text-white/70">
          {note}
        </div>
      </div>
    </motion.div>
  );
}

function Column({
  kind,
  title,
  subtitle,
  items,
}: {
  kind: "reusable" | "custom";
  title: string;
  subtitle: string;
  items: { label: string; note: string }[];
}) {
  const isCustom = kind === "custom";
  return (
    <div className={`relative px-8 py-12 md:px-12 md:py-16 ${isCustom ? "bg-mist" : "bg-paper"}`}>
      <div className="flex items-center justify-between">
        <div>
          <div className={`font-mono text-[10px] tracking-[0.22em] ${isCustom ? "text-blutic" : "text-ink/50"}`}>
            {isCustom ? "CUSTOM · BRITANNIA" : "OPEN · REUSED"}
          </div>
          <h3 className={`mt-3 font-display text-[clamp(22px,2.2vw,32px)] font-light leading-[1.1] ${isCustom ? "text-ink" : "text-ink"}`}>
            {title}
          </h3>
          <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-ink/45">
            {subtitle}
          </p>
        </div>
        <div className={`grid h-10 w-10 place-items-center rounded-full ${isCustom ? "bg-blutic text-white" : "bg-ink/8 text-ink/55"}`}>
          {isCustom ? <SparkIcon /> : <LayersIcon />}
        </div>
      </div>

      <ul className="mt-10 space-y-4">
        {items.map((item, i) => (
          <motion.li
            key={item.label}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.55, delay: 0.1 + i * 0.07, ease: easeApple }}
            className="flex items-start gap-3"
          >
            <span
              className={`mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
                isCustom ? "bg-blutic" : "bg-ink/30"
              }`}
            />
            <div className="flex-1">
              <div className={`font-display text-[15px] leading-[1.35] text-ink ${isCustom ? "font-normal" : "font-light"}`}>
                {item.label}
              </div>
              <div className="mt-1 text-[12.5px] leading-[1.55] text-ink/55">
                {item.note}
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function LayersIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
      <path d="M9 1 L17 5 L9 9 L1 5 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M1 9 L9 13 L17 9" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M1 13 L9 17 L17 13" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 0 L8.4 5.6 L14 7 L8.4 8.4 L7 14 L5.6 8.4 L0 7 L5.6 5.6 Z" fill="currentColor" />
    </svg>
  );
}
