import type { Profile, Project, Skill, Education, ContactPayload } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

async function fetchJSON<T>(path: string, init?: RequestInit & { next?: { revalidate?: number; tags?: string[] } }): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  if (!res.ok) {
    throw new Error(`API ${path} failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getProfile(): Promise<Profile> {
  return fetchJSON<Profile>("/profile/", { next: { revalidate: 60 } });
}

export async function getProjects(featured?: boolean): Promise<Project[]> {
  const q = featured ? "?featured=true" : "";
  return fetchJSON<Project[]>(`/projects/${q}`, { next: { revalidate: 60 } });
}

export async function getProject(slug: string): Promise<Project> {
  return fetchJSON<Project>(`/projects/${slug}/`, { next: { revalidate: 60 } });
}

export async function getSkills(): Promise<Skill[]> {
  return fetchJSON<Skill[]>("/skills/", { next: { revalidate: 60 } });
}

export async function getEducation(): Promise<Education[]> {
  return fetchJSON<Education[]>("/education/", { next: { revalidate: 60 } });
}

export async function sendMessage(payload: ContactPayload): Promise<void> {
  const res = await fetch(`${API_BASE}/contact/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const message =
      typeof data === "object" && data
        ? Object.values(data).flat().join(" ")
        : "Failed to send message.";
    throw new Error(message || "Failed to send message.");
  }
}

export function formatDateRange(start: string, end: string | null): string {
  const fmt = (d: string) =>
    new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });
  return `${fmt(start)} – ${end ? fmt(end) : "Present"}`;
}
