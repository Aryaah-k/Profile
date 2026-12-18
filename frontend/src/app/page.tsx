import { getProfile, getProjects, getSkills, getEducation } from "@/lib/api";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { ProjectsSection } from "@/components/ProjectsSection";
import { KNNDemo } from "@/components/KNNDemo";
import { Contact } from "@/components/Contact";
import type { Profile, Project, Skill, Education } from "@/lib/types";

export const revalidate = 60;

const fallbackProfile: Profile = {
  name: "Arya K",
  headline: "MSc AI & ML Student · Python Full-Stack Developer",
  bio: "I build intelligent, end-to-end products — from data pipelines and ML models to polished web experiences. Currently pursuing an MSc in AI & ML, with a focus on practical machine learning and clean, scalable engineering.\n\nI enjoy turning messy problems into simple, reliable systems.",
  photo: "cloudinary://365414433464992:MOnY7o6L8chwqQbc1qKNSzxnrQM>@knirtvat",
  email: "aryakannan043@gmail.com",
  location: "India",
  github_url: "https://github.com/Aryaah-k",
  linkedin_url: "https://www.linkedin.com/in/arya-k-dev",
  twitter_url: "",
  website_url: "",
  resume_url: "",
};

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
