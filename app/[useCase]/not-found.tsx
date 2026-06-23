import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center bg-paper px-8">
      <div className="text-center">
        <div className="font-mono text-[11px] tracking-[0.22em] text-blutic">
          USE CASE · COMING IN PHASE 2
        </div>
        <h1 className="mt-6 font-display text-[clamp(40px,5vw,72px)] font-light tracking-tightest text-ink">
          This brief isn't built yet.
        </h1>
        <p className="mx-auto mt-4 max-w-[480px] text-[16px] leading-[1.6] text-ink/60">
          We've fully developed the Scientific Literature Mining brief as the flagship. The remaining ten will follow the same design language.
        </p>
        <Link
          href="/scientific-literature-mining"
          className="mt-10 inline-flex items-center gap-3 rounded-full border border-ink/15 px-6 py-4 font-mono text-[11px] tracking-[0.22em] text-ink transition hover:border-blutic hover:bg-ink hover:text-white"
        >
          OPEN THE FLAGSHIP BRIEF →
        </Link>
      </div>
    </main>
  );
}
