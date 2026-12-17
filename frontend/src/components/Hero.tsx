// frontend/src/components/Hero.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DotGrid } from "./DotGrid";
import { TypingTitle } from "./TypingTitle";
import type { Profile } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as const;

const socialLinkClass =
  "underline decoration-[var(--accent-2)] underline-offset-4 hover:text-[var(--ink)] focus-visible:text-[var(--ink)]";

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Hero({ profile }: { profile: Profile }) {
  const reduce = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Free the blob URL when it is replaced or the component unmounts.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const photoSrc = previewUrl ?? profile.photo;

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow picking the same file again
    if (!file || !file.type.startsWith("image/")) return;
    setPreviewUrl(URL.createObjectURL(file));
  }

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden border-b-2 border-[var(--border)]"
    >
      <DotGrid />

      <div className="container-wrap relative z-10 grid min-h-[88vh] items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Copy */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="section-label mb-6">MSc AI &amp; ML · Python Full-Stack</p>

          <h1 className="max-w-4xl font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            I{" "}
            <span className="relative inline-block">
              <span className="relative z-10">
                <TypingTitle />
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 h-[0.45em] w-full bg-[var(--accent)]"
              />
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base text-[var(--muted)] sm:text-lg">
            Hi, I&apos;m <span className="font-bold text-[var(--ink)]">{profile.name}</span>.{" "}
            {profile.headline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="#projects" className="brutal-btn primary">
              See my work →
            </Link>
            <Link href="#contact" className="brutal-btn">
              Get in touch
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-6 font-mono text-xs tracking-wider text-[var(--muted)] uppercase">
            {profile.github_url && (
              <li>
                <a className={socialLinkClass} href={profile.github_url} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
            )}
            {profile.linkedin_url && (
              <li>
                <a className={socialLinkClass} href={profile.linkedin_url} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
            )}
            {profile.email && (
              <li>
                <a className={socialLinkClass} href={`mailto:${profile.email}`}>
                  Email ↗
                </a>
              </li>
            )}
          </ul>
        </motion.div>

        {/* Polaroid */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="isolate relative mx-auto w-full max-w-sm pt-4"
        >
          {/* Masking tape */}
          <div aria-hidden="true" className="tape absolute left-1/2 top-0 z-20 h-7 w-28 -translate-x-1/2" />

          {/* Offset backing card */}
          <div
            aria-hidden="true"
            className="absolute -right-3 top-2 -z-10 h-full w-full -rotate-2 border-2 border-[var(--border)] bg-[var(--accent-2)]"
          />

          <div className="polaroid brutal-card p-4 pb-6">
            <div className="relative aspect-[4/5] overflow-hidden border-2 border-[var(--border)] bg-[var(--bg)]">
              {photoSrc ? (
                <Image
                  src={photoSrc}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="(min-width: 1024px) 360px, 90vw"
                  priority
                  unoptimized={previewUrl !== null}
                  className="object-cover grayscale transition duration-500 hover:grayscale-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[linear-gradient(135deg,var(--bg)_0%,var(--bg-alt)_100%)] p-8 text-center">
                  <div
                    aria-hidden="true"
                    className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[var(--border)] bg-[var(--accent)] font-display text-4xl text-[#141414]"
                  >
                    {initialsOf(profile.name)}
                  </div>
                  <p className="font-mono text-xs text-[var(--muted)]">
                    <span className="font-bold text-[var(--ink)]">Placeholder avatar</span>
                    <br />
                    Add a photo in the Django admin.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                {profile.name}
              </span>

              <input
                ref={fileInputRef}
                id="photo-preview-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
                tabIndex={-1}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer border-2 border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors hover:bg-[var(--accent)] hover:text-[#141414] focus-visible:bg-[var(--accent)] focus-visible:text-[#141414]"
              >
                {previewUrl ? "Change preview" : "Preview photo"}
              </button>
            </div>
          </div>

          {/* Rotating badge */}
          <div
            role="img"
            aria-label="Open to work"
            className="absolute -bottom-5 -right-5 z-20 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#141414] bg-[var(--accent)] text-[#141414] shadow-[4px_4px_0_0_#141414]"
          >
            <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full animate-spin-slow">
              <defs>
                <path id="openToWorkPath" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
              </defs>
              <text className="fill-[#141414] font-mono text-[11.2px] font-bold uppercase tracking-[0.18em]">
                <textPath href="#openToWorkPath">OPEN TO WORK • OPEN TO WORK •</textPath>
              </text>
            </svg>
            <span
              aria-hidden="true"
              className="absolute h-3 w-3 rounded-full border-2 border-[#141414] bg-[var(--accent-2)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}