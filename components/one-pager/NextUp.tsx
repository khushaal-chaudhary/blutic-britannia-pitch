"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { allUseCases } from "@/content/use-cases";
import type { UseCase } from "@/content/use-cases/types";
import { easeApple } from "@/lib/utils";

export default function NextUp({ data }: { data: UseCase }) {
  const currentSlug = data.slug;
  const currentIndex = allUseCases.findIndex((u) => u.slug === currentSlug);
  const next = allUseCases[(currentIndex + 1) % allUseCases.length];

  return (
    <section className="relative isolate bg-paper">
      <div className="mx-auto max-w-[1440px] px-8 pb-40 pt-24 md:px-14 md:pb-52 md:pt-32">
        <div className="hairline mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9, ease: easeApple }}
          className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="font-mono text-[11px] tracking-[0.22em] text-ink/55">
              UP NEXT · USE CASE {String(next.index).padStart(2, "0")} / 11
            </div>
            <h3 className="mt-4 font-display tracking-tightest text-[clamp(40px,5.4vw,80px)] font-light leading-[1.05] text-ink">
              {next.title}
            </h3>
            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.6] text-ink/60">
              {next.tagline}
            </p>
          </div>

          {next.status === "active" ? (
            <Link
              href={`/${next.slug}`}
              className="group inline-flex items-center gap-4 rounded-full border border-ink/15 px-6 py-4 font-mono text-[11px] tracking-[0.22em] text-ink transition hover:border-blutic hover:bg-ink hover:text-white"
            >
              CONTINUE
              <span className="transition-transform duration-500 ease-apple group-hover:translate-x-1">→</span>
            </Link>
          ) : (
            <div className="inline-flex items-center gap-4 rounded-full border border-ink/15 bg-mist px-6 py-4 font-mono text-[11px] tracking-[0.22em] text-ink/50">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              COMING IN PHASE 2
            </div>
          )}
        </motion.div>

        {data.provenance && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: easeApple }}
            className="mt-24 border-t border-ink/10 pt-8"
          >
            <div className="font-mono text-[10px] tracking-[0.22em] text-ink/45">
              BUILT ON
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              {data.provenance.map((s, i) => (
                <span key={s.name} className="flex items-baseline gap-2">
                  <span className="font-display text-[15px] font-normal text-ink">{s.name}</span>
                  {s.detail && (
                    <span className="font-mono text-[10px] tracking-[0.12em] text-ink/45">
                      {s.detail}
                    </span>
                  )}
                  {i < data.provenance!.length - 1 && (
                    <span className="ml-3 inline-block h-1 w-1 rounded-full bg-ink/20" />
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        <div className="mt-16 flex items-center justify-between border-t border-ink/10 pt-8 font-mono text-[10px] tracking-[0.22em] text-ink/40">
          <span>BLUTIC · TRUST INNOVATION COMPETENCE</span>
          <span>PROPRIETARY &amp; CONFIDENTIAL · BRITANNIA</span>
        </div>
      </div>
    </section>
  );
}
