import { Reveal } from "./Reveal";
import type { Profile, Education } from "@/lib/types";
import { formatDateRange } from "@/lib/api";

export function About({ profile, education }: { profile: Profile; education: Education[] }) {
  return (
    <section id="about" className="section-pad border-b-2 border-border scroll-mt-20">
      <div className="container-wrap grid gap-12 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <p className="section-label mb-4">About</p>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">
            Building at the intersection of <span className="bg-accent px-2 text-[#141414]">AI</span> &amp; craft.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted whitespace-pre-line">
            {profile.bio}
          </p>
          <div className="mt-8 flex flex-wrap gap-4 font-mono text-sm">
            {profile.location && (
              <span className="brutal-card shadow-none! px-3 py-2">?? {profile.location}</span>
            )}
            {profile.email && (
              <a className="brutal-card shadow-none! px-3 py-2 hover:bg-accent hover:text-[#141414]" href={`mailto:${profile.email}`}>
                ? {profile.email}
              </a>
            )}
            {profile.github_url && (
              <a className="brutal-card shadow-none! px-3 py-2 hover:bg-accent hover:text-[#141414]" href={profile.github_url} target="_blank" rel="noreferrer noopener">
                GitHub
              </a>
            )}
            {profile.linkedin_url && (
              <a className="brutal-card shadow-none! px-3 py-2 hover:bg-accent hover:text-[#141414]" href={profile.linkedin_url} target="_blank" rel="noreferrer noopener">
                LinkedIn
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-label mb-4">Education</p>
          <div className="space-y-6">
            {education.map((ed) => (
              <article key={ed.id} className="brutal-card p-6">
                <p className="font-mono text-xs font-bold tracking-wider text-accent-2 uppercase">
                  {formatDateRange(ed.start_date, ed.end_date)}
                </p>
                <h3 className="mt-2 text-xl font-bold">{ed.title}</h3>
                <p className="mt-1 font-mono text-sm text-muted">{ed.institution}</p>
                {ed.description && <p className="mt-3 text-sm text-muted">{ed.description}</p>}
              </article>
            ))}
            {education.length === 0 && (
              <p className="text-muted font-mono text-sm">Add education entries in the admin.</p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
