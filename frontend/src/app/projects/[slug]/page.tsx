import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, getProjects } from "@/lib/api";
import { Reveal } from "@/components/Reveal";
import { fallbackProjects } from "@/lib/fallbackProjects";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    const slugs = (projects.length > 0 ? projects : fallbackProjects).map((p) => ({ slug: p.slug }));
    return slugs;
  } catch {
    return fallbackProjects.map((p) => ({ slug: p.slug }));
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const project = await getProject(slug);
    return {
      title: project.title,
      description: project.short_description || project.description.slice(0, 160),
      openGraph: {
        title: project.title,
        description: project.short_description || project.description.slice(0, 160),
        images: project.image ? [project.image] : [],
      },
    };
  } catch {
    const project = fallbackProjects.find((p) => p.slug === slug);
    if (!project) return { title: "Project" };
    return {
      title: project.title,
      description: project.short_description || project.description.slice(0, 160),
    };
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  let project;
  try {
    project = await getProject(slug);
  } catch {
    project = fallbackProjects.find((p) => p.slug === slug);
  }
  if (!project) notFound();

  return (
    <div className="section-pad">
      <div className="container-wrap">
        <Reveal>
          <Link href="/projects" className="font-mono text-sm font-bold hover:underline decoration-accent-2 underline-offset-4">
            ← Back to projects
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <Reveal>
            <p className="section-label mb-4">Project</p>
            <h1 className="font-display text-4xl leading-tight sm:text-6xl">{project.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted whitespace-pre-line">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tech_list.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              {project.github_url && (
                <a href={project.github_url} target="_blank" rel="noreferrer noopener" className="brutal-btn primary">
                  GitHub ↗
                </a>
              )}
              {project.demo_url && (
                <a href={project.demo_url} target="_blank" rel="noreferrer noopener" className="brutal-btn accent">
                  Live demo ↗
                </a>
              )}
              {!project.github_url && !project.demo_url && (
                <p className="font-mono text-sm text-muted">Links coming soon.</p>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="brutal-card overflow-hidden">
              <div className="aspect-4/3 bg-bg border-b-2 border-border">
                {project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[repeating-linear-gradient(-45deg,var(--bg),var(--bg)_12px,var(--bg-alt)_12px,var(--bg-alt)_24px)]">
                    <span className="font-display text-7xl text-muted/30">{project.title.charAt(0)}</span>
                  </div>
                )}
              </div>
              <div className="p-5 font-mono text-xs text-muted space-y-2">
                <p><span className="font-bold text-ink">Year:</span> {new Date(project.created_at).getFullYear()}</p>
                <p><span className="font-bold text-ink">Stack:</span> {project.tech_tags}</p>
                {project.featured && <p><span className="inline-block bg-accent text-[#141414] px-2 py-0.5 font-bold">FEATURED</span></p>}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}