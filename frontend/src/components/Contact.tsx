"use client";

import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";
import { sendMessage } from "@/lib/api";
import type { Profile } from "@/lib/types";

export function Contact({ profile }: { profile: Profile }) {
  const [form, setForm] = useState({ name: "", email: "", body: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      const msg = "Please enter your name (at least 2 characters).";
      setStatus("error");
      setError(msg);
      setToast({ type: "error", text: msg });
      return;
    }
    if (form.body.trim().length < 10) {
      const msg = "Please write a message of at least 10 characters.";
      setStatus("error");
      setError(msg);
      setToast({ type: "error", text: msg });
      return;
    }

    setStatus("loading");
    setError("");
    try {
      await sendMessage(form);
      setStatus("success");
      setForm({ name: "", email: "", body: "" });
      setToast({ type: "success", text: "Message sent! Thanks for reaching out." });
    } catch (err) {
      setStatus("error");
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(msg);
      setToast({ type: "error", text: msg });
    }
  }

  return (
    <section id="contact" className="section-pad border-b-2 border-border scroll-mt-20">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-50 border-2 border-[#141414] px-5 py-3 font-mono text-xs font-bold uppercase shadow-[4px_4px_0_0_#141414] ${
            toast.type === "success" ? "bg-accent text-[#141414]" : "bg-accent-2 text-[#141414]"
          }`}
        >
          {toast.text}
        </div>
      )}

      <div className="container-wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="section-label mb-4">Contact</p>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">
            Let&apos;s build something <span className="bg-accent px-2 text-[#141414]">smart.</span>
          </h2>
          <p className="mt-6 text-base text-muted max-w-md">
            Got a project, a question, or just want to say hi? Drop a message and I&apos;ll get back to you.
          </p>
          <div className="mt-8 space-y-4 font-mono text-sm">
            {profile.email && (
              <p>
                <span className="text-muted">Email -&gt; </span>
                <a className="font-semibold underline decoration-accent-2 underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
            )}
            {profile.github_url && (
              <p>
                <span className="text-muted">GitHub -&gt; </span>
                <a className="font-semibold underline decoration-accent-2 underline-offset-4" href={profile.github_url} target="_blank" rel="noreferrer noopener">{profile.github_url}</a>
              </p>
            )}
            {profile.linkedin_url && (
              <p>
                <span className="text-muted">LinkedIn -&gt; </span>
                <a className="font-semibold underline decoration-accent-2 underline-offset-4" href={profile.linkedin_url} target="_blank" rel="noreferrer noopener">{profile.linkedin_url}</a>
              </p>
            )}
            {profile.location && (
              <p><span className="text-muted">Based in -&gt; </span><span className="font-semibold">{profile.location}</span></p>
            )}
          </div>
          <div className="mt-10 brutal-card p-5 bg-bg-alt">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted mb-2">Tip</p>
            <p className="text-sm text-muted">I&apos;m especially interested in ML engineering, data products, and thoughtful full-stack work.</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="brutal-card p-6 sm:p-8 space-y-5" aria-label="Contact form">
            <div>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="body">Message</label>
              <textarea
                id="body"
                name="body"
                required
                minLength={10}
                maxLength={4000}
                rows={6}
                placeholder="Tell me about your project..."
                value={form.body}
                onChange={(e) => setForm({ ...form, body: e.target.value })}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="brutal-btn primary" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send message →"}
              </button>
              <p className="font-mono text-xs text-muted">Replies within a few days.</p>
            </div>

            <div aria-live="polite" className="min-h-6">
              {status === "success" && (
                <p className="font-mono text-sm font-semibold text-green-700 dark:text-green-400 border-l-4 border-green-500 pl-3">
                  Message sent. Thanks for reaching out!
                </p>
              )}
              {status === "error" && (
                <p className="font-mono text-sm font-semibold text-red-700 dark:text-red-400 border-l-4 border-red-500 pl-3">
                  {error}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
