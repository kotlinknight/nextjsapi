export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#050507] px-6 text-zinc-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_40%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-12rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-10rem] right-[-6rem] h-[22rem] w-[22rem] rounded-full bg-white/5 blur-3xl" />

      <section className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-[0.7rem] uppercase tracking-[0.35em] text-zinc-400 shadow-[0_0_40px_rgba(255,255,255,0.04)] backdrop-blur-md">
          Portfolio reboot
        </div>
        <h1 className="glow-text font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
          Coming Soon
        </h1>
        <p className="mt-5 text-sm uppercase tracking-[0.32em] text-zinc-400 sm:text-base">
          by Jithu Krishna Ju
        </p>
        <p className="mt-8 max-w-md text-sm leading-7 text-zinc-500 sm:text-[0.95rem]">
          A minimal personal portfolio is on the way, designed to showcase the
          work, tools, and ideas behind the builds.
        </p>
      </section>
    </main>
  );
}
