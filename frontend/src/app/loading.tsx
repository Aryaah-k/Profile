export default function Loading() {
  return (
    <div className="section-pad">
      <div className="container-wrap space-y-12">
        <div className="brutal-card inline-flex items-center gap-3 px-4 py-2 font-mono text-xs font-bold uppercase">
          <span className="inline-block h-2.5 w-2.5 animate-pulse bg-[var(--accent-2)]" />
          Waking backend API (free tier cold start may take ~50s)...
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
          <div className="space-y-4">
            <div className="h-4 w-40 animate-pulse bg-[var(--bg-alt)] border-2 border-[var(--border)]" />
            <div className="h-16 w-4/5 animate-pulse bg-[var(--bg-alt)] border-2 border-[var(--border)]" />
            <div className="h-6 w-2/3 animate-pulse bg-[var(--bg-alt)] border-2 border-[var(--border)]" />
            <div className="flex gap-4 pt-4">
              <div className="h-12 w-36 animate-pulse bg-[var(--accent)]/40 border-2 border-[var(--border)]" />
              <div className="h-12 w-36 animate-pulse bg-[var(--bg-alt)] border-2 border-[var(--border)]" />
            </div>
          </div>
          <div className="brutal-card mx-auto aspect-[4/5] w-full max-w-sm animate-pulse bg-[var(--bg-alt)]" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="brutal-card h-48 animate-pulse bg-[var(--bg-alt)]" />
          <div className="brutal-card h-48 animate-pulse bg-[var(--bg-alt)]" />
        </div>
      </div>
    </div>
  );
}
