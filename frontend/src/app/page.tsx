import { getProfile, getProjects, getSkills, getEducation } from "@/lib/api";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { ProjectsSection } from "@/components/ProjectsSection";
import { KNNDemo } from "@/components/KNNDemo";
import { Contact } from "@/components/Contact";
import type { Project, Skill, Education } from "@/lib/types";
import { profile as fallbackProfile } from "@/lib/profile";

export const revalidate = 60;

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export default async function Home() {
  const [profile, projects, skills, education] = await Promise.all([
    safe(() => getProfile(), fallbackProfile),
    safe(() => getProjects(true), [] as Project[]),
    safe(() => getSkills(), [] as Skill[]),
    safe(() => getEducation(), [] as Education[]),
  ]);

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} education={education} />
      <Skills skills={skills} />
      <ProjectsSection projects={projects} />
      <KNNDemo />
      <Contact profile={profile} />
    </>
  );
}
