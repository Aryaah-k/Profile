import type { Profile } from "./types";

export const profile: Profile = {
  name: "Arya K",
  headline: "MSc AI & ML Student · Python Full-Stack Developer",
  bio: "I build intelligent, end-to-end products — from data pipelines and ML models to polished web experiences. Currently pursuing an MSc in AI & ML, with a focus on practical machine learning and clean, scalable engineering.\n\nI enjoy turning messy problems into simple, reliable systems.",
  photo: "https://res.cloudinary.com/knirtvat/image/upload/v1797563494/portfolio_portrait.jpg",
  email: "aryakannan043@gmail.com",
  location: "India",
  github_url: "https://github.com/Aryaah-k",
  linkedin_url: "https://www.linkedin.com/in/arya-k-dev",
  twitter_url: "",
  website_url: "",
  resume_url: "",
};

export const profileInitials = profile.name
  .split(/\s+/)
  .map((part) => part[0] ?? "")
  .join("")
  .slice(0, 2)
  .toUpperCase();

export const metaDescription = profile.bio.split("\n\n")[0];
