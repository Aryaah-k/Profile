"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="section-pad">
      <div className="container-wrap">
        <div className="brutal-card max-w-xl p-8">
          <p className="section-label mb-4">Something went wrong</p>
          <h2 className="font-display text-3xl">Couldn&apos;t load this page.</h2>
          <p className="mt-3 text-[var(--muted)] font-mono text-sm break-words">
            {error.message || "Unexpected error."}
          </p>
          <button onClick={reset} className="brutal-btn primary mt-6">Try again</button>
        </div>
      </div>
    </div>
  );
}
