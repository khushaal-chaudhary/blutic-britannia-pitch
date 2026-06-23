import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const COOKIE_NAME = "blutic_access";

async function submit(formData: FormData) {
  "use server";
  const password = String(formData.get("password") || "");
  const from = String(formData.get("from") || "/");
  const expected = process.env.SITE_PASSWORD || "britannia2026";
  if (password === expected) {
    const c = await cookies();
    c.set(COOKIE_NAME, expected, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });
    redirect(from && from !== "/gate" ? from : "/");
  }
  redirect(`/gate?from=${encodeURIComponent(from)}&err=1`);
}

export default async function GatePage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; err?: string }>;
}) {
  const sp = await searchParams;
  const from = sp.from || "/";
  const err = sp.err === "1";

  return (
    <main className="min-h-screen bg-ink text-white grain">
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blutic/25 blur-[200px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[520px] flex-col justify-center px-8 py-16">
        <div className="font-mono text-[10px] tracking-[0.32em] text-blutic-light">
          BLUTIC × BRITANNIA
        </div>
        <h1 className="mt-6 font-display text-[clamp(40px,5vw,64px)] font-light leading-[1.05] tracking-tightest text-white">
          Proprietary <span className="italic font-normal text-blutic-light">presentation</span>.
        </h1>
        <p className="mt-5 max-w-[400px] text-[15px] leading-[1.65] text-white/60">
          This is a confidential pitch deck for Britannia Industries. Enter the shared access key to continue.
        </p>

        <form action={submit} className="mt-10 flex flex-col gap-4">
          <input type="hidden" name="from" value={from} />
          <input
            name="password"
            type="password"
            autoFocus
            autoComplete="off"
            placeholder="Access key"
            className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-4 font-mono text-[14px] tracking-[0.04em] text-white outline-none placeholder:text-white/30 focus:border-blutic-light focus:bg-white/[0.06]"
          />
          {err && (
            <div className="font-mono text-[11px] tracking-[0.18em] text-amber">
              INCORRECT KEY — TRY AGAIN
            </div>
          )}
          <button
            type="submit"
            className="group mt-2 inline-flex items-center justify-between rounded-full border border-white/20 px-6 py-4 font-mono text-[11px] tracking-[0.22em] text-white transition hover:border-blutic-light hover:bg-blutic-light/10"
          >
            ENTER
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </form>

        <div className="mt-16 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.22em] text-white/30">
          PROPRIETARY &amp; CONFIDENTIAL · BRITANNIA
        </div>
      </div>
    </main>
  );
}
