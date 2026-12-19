import Link from "next/link";
import { getProfile } from "@/lib/api";
import { profile as fallbackProfile } from "@/lib/profile";

export async function Footer() {
  let name = fallbackProfile.name;
  let github = fallbackProfile.github_url;
  let linkedin = fallbackProfile.linkedin_url;
  let email = fallbackProfile.email;
  try {
    const p = await getProfile();
    name = p.name;
    github = p.github_url;
    linkedin = p.linkedin_url;
    email = p.email;
  } catch {
    // fallback to defaults when API is unavailable at build time
  }

  return (
    <footer className="border-t-2 border-border bg-bg-alt">
      <div className="container-wrap flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl">{name}</p>
          <p className="mt-2 font-mono text-sm text-muted">
            Built with Django + Next.js. <span className="text-accent-2">© {new Date().getFullYear()}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 font-mono text-sm font-semibold">
          {github && (
            <a href={github} target="_blank" rel="noreferrer noopener" className="hover:underline decoration-accent-2 underline-offset-4">
              GitHub ?
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noreferrer noopener" className="hover:underline decoration-accent-2 underline-offset-4">
              LinkedIn ?
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="hover:underline decoration-accent-2 underline-offset-4">
              Email ?
            </a>
          )}
          <Link href="/#contact" className="hover:underline decoration-accent-2 underline-offset-4">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
