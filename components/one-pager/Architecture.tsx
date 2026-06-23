"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function Architecture({ data }: { data: UseCase }) {
  const [active, setActive] = useState<string>(data.architecture.nodes[0].id);
  const activeNode = data.architecture.nodes.find((n) => n.id === active)!;

  return (
    <section className="relative isolate overflow-hidden bg-ink text-white grain">
      <div className="absolute inset-0 opacity-50">
        <div className="absolute left-1/4 top-1/3 h-[600px] w-[600px] rounded-full bg-blutic/25 blur-[200px]" />
        <div className="absolute right-1/4 bottom-0 h-[420px] w-[420px] rounded-full bg-blutic-light/15 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-8 py-32 md:px-14 md:py-44">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, ease: easeApple }}
          className="mb-16 flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] text-blutic-light"
        >
          <span className="h-px w-12 bg-blutic-light/60" />
          UNDER THE HOOD
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: easeApple }}
          className="font-display tracking-tightest text-[clamp(36px,5vw,76px)] font-light leading-[1.05] text-white"
        >
          Four layers.{" "}
          <span className="italic font-normal text-blutic-light">One coherent system.</span>
        </motion.h2>
        <p className="mt-6 max-w-[640px] text-[clamp(16px,1.15vw,19px)] leading-[1.65] text-white/60">
          Click any layer to understand what it does — in plain English. Nothing here is magic, but it has to be put together precisely.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          {/* SVG graph */}
          <div className="relative aspect-square w-full max-w-[640px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#7AB0FF" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#1E6CE8" stopOpacity="0.5" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="1.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* edges */}
              {data.architecture.edges.map((e, i) => {
                const from = data.architecture.nodes.find((n) => n.id === e.from)!;
                const to = data.architecture.nodes.find((n) => n.id === e.to)!;
                const isActive = e.from === active || e.to === active;
                return (
                  <motion.line
                    key={i}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={isActive ? "#7AB0FF" : "url(#edge)"}
                    strokeWidth={isActive ? 0.35 : 0.18}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: easeApple }}
                  />
                );
              })}

              {/* nodes */}
              {data.architecture.nodes.map((n, i) => {
                const isActive = n.id === active;
                return (
                  <motion.g
                    key={n.id}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: easeApple }}
                    onMouseEnter={() => setActive(n.id)}
                    onClick={() => setActive(n.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={isActive ? 9 : 6.5}
                      fill={isActive ? "#7AB0FF" : "#1E6CE8"}
                      filter="url(#glow)"
                      opacity={isActive ? 0.25 : 0.15}
                    />
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={isActive ? 4 : 3}
                      fill={isActive ? "#7AB0FF" : "#1E6CE8"}
                    />
                    <text
                      x={n.x}
                      y={n.y + (n.tier === "ui" ? -8 : 11)}
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="3"
                      fontFamily="var(--font-mono)"
                      letterSpacing="0.4"
                      opacity={isActive ? 1 : 0.7}
                    >
                      {n.label.toUpperCase()}
                    </text>
                  </motion.g>
                );
              })}
            </svg>

            {/* layer tier badges */}
            <div className="pointer-events-none absolute left-0 top-0 hidden flex-col gap-[18%] py-[5%] font-mono text-[10px] tracking-[0.22em] text-white/30 md:flex">
              <span>SURFACE</span>
              <span>ORCHESTRATION</span>
              <span>INTELLIGENCE</span>
            </div>
          </div>

          {/* Detail panel */}
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: easeApple }}
                className="glass-dark rounded-2xl p-8"
              >
                <div className="font-mono text-[11px] tracking-[0.22em] text-blutic-light">
                  {activeNode.sub.toUpperCase()}
                </div>
                <h3 className="mt-3 font-display text-[clamp(24px,2.2vw,34px)] font-normal leading-[1.15] text-white">
                  {activeNode.label}
                </h3>
                <p className="mt-5 text-[15px] leading-[1.65] text-white/75">
                  {activeNode.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap gap-2">
              {data.architecture.nodes.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setActive(n.id)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] transition ${
                    n.id === active
                      ? "border-blutic-light bg-blutic-light/15 text-white"
                      : "border-white/15 text-white/55 hover:border-white/30 hover:text-white/80"
                  }`}
                >
                  {n.label.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
