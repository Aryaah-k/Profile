export type Profile = {
  name: string;
  headline: string;
  bio: string;
  photo: string | null;
  email: string;
  location: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
  website_url: string;
  resume_url: string;
};

export type Project = {
  title: string;
  slug: string;
  short_description: string;
  description: string;
  tech_tags: string;
  tech_list: string[];
  image: string | null;
  github_url: string;
  demo_url: string;
  featured: boolean;
  order: number;
  created_at: string;
  updated_at?: string;
};

export type Skill = {
  id: number;
  name: string;
  category: "language" | "framework" | "ml" | "tool" | "other";
  level: number;
  order: number;
};

export type Education = {
  id: number;
  title: string;
  institution: string;
  start_date: string;
  end_date: string | null;
  description: string;
  order: number;
};

export type ContactPayload = {
  name: string;
  email: string;
  body: string;
};
