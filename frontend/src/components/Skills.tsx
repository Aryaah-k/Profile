import { Reveal } from "./Reveal";
import type { Skill } from "@/lib/types";

const categoryLabels: Record<string, string> = {
  language: "Languages",
  framework: "Frameworks",
  ml: "ML / AI",
  tool: "Tools",
  other: "Other",
};

const categoryOrder = ["language", "framework", "ml", "tool", "other"];

export function Skills({ skills }: { skills: Skill[] }) {
  const grouped = categoryOrder
    .map((cat) => ({
      key: cat,
      label: categoryLabels[cat],
      items: skills.filter((s) => s.category === cat),
    }))
    .filter((g) => g.items.length > 0);

  const marqueeItems = skills.length > 0 ? skills : [];

  return (
    <section id="skills" className="border-b-2 border-[var(--border)] bg-[var(--bg-alt)] scroll-mt-20">
      {marqueeItems.length > 0 && (
        <div
          className="overflow-hidden border-b-2 border-[var(--border)] bg-[var(--accent)] py-3 text-[#141414]"
          aria-label="Skills ticker"
        >
          <div className="animate-marquee">
            {[...marqueeItems, ...marqueeItems].map((s, idx) => (
              <span
                key={`${s.id}-${idx}`}
                className="mx-4 inline-flex items-center gap-3 font-mono text-sm font-bold uppercase tracking-wider whitespace-nowrap"
              >
                <span>{s.name}</span>
                <span className="inline-block h-2 w-2 bg-[#141414]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="section-pad">
        <div className="container-wrap">
          <Reveal>
            <p className="section-label mb-4">Skills</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl max-w-2xl">
              The tools I use to build things that <span className="text-[var(--accent-2)]">work.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {grouped.map((group, gi) => (
              <Reveal key={group.key} delay={gi * 0.05}>
                <div className="brutal-card h-full p-6">
                  <h3 className="mb-5 font-mono text-sm font-bold uppercase tracking-widest text-[var(--muted)]">
                    <span className="mr-2 inline-block h-2 w-2 bg-[var(--accent)] align-middle" />
                    {group.label}
                  </h3>
                  <div className="space-y-4">
                    {group.items.map((s) => (
                      <div key={s.id}>
                        <div className="mb-1 flex items-baseline justify-between gap-4">
                          <span className="font-semibold text-sm">{s.name}</span>
                          <span className="font-mono text-xs text-[var(--muted)]">{s.level}%</span>
                        </div>
                        <div className="h-2 w-full border border-[var(--border)] bg-[var(--bg)]" role="meter" aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name} proficiency`}>
                          <div
                            className="h-full bg-[var(--accent)]"
                            style={{ width: `${s.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
