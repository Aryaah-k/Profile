import Link from "next/link";
import { Reveal } from "./Reveal";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/lib/types";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="section-pad border-b-2 border-[var(--border)] scroll-mt-20">
      <div className="container-wrap">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label mb-4">Selected work</p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                Things I&apos;ve <span className="text-[var(--accent-2)]">shipped.</span>
              </h2>
            </div>
            <Link href="/projects" className="brutal-btn self-start">
              All projects →
            </Link>
          </div>
        </Reveal>

        {/* Stacking sticky project cards */}
        <div className="mt-12 space-y-8">
          {projects.map((p, i) => (
            <div
              key={p.slug}
              className="sticky"
              style={{ top: `${88 + i * 24}px`, zIndex: i + 1 }}
            >
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <p className="mt-8 font-mono text-sm text-[var(--muted)]">
            No projects yet. Add some in the Django admin or run <code className="bg-[var(--bg-alt)] px-1 border border-[var(--border)]">python manage.py seed_demo</code>.
          </p>
        )}
      </div>
    </section>
  );
}
