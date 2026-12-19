import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";
import { fallbackProjects } from "@/lib/fallbackProjects";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects across AI/ML and full-stack development.",
};

export default function ProjectsPage() {
  return (
    <div className="section-pad">
      <div className="container-wrap">
        <Reveal>
          <p className="section-label mb-4">All projects</p>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h1 className="font-display text-5xl leading-tight sm:text-6xl">
              Work &amp; <span className="text-[var(--accent-2)]">experiments.</span>
            </h1>
            <Link href="/#contact" className="brutal-btn self-start">Work with me →</Link>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-[var(--muted)]">
            A collection of things I&apos;ve built — from ML systems to full-stack products.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {fallbackProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
