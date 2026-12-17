"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/types";

function TiltCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  function onMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="brutal-card group flex h-full flex-col overflow-hidden"
    >
      <Link href={`/projects/${project.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-[var(--border)] bg-[var(--bg)]">
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[repeating-linear-gradient(-45deg,var(--bg),var(--bg)_10px,var(--bg-alt)_10px,var(--bg-alt)_20px)]">
              <span className="font-display text-4xl text-[var(--muted)]/40">{project.title.charAt(0)}</span>
            </div>
          )}
          {project.featured && (
            <span className="absolute left-3 top-3 border-2 border-[#141414] bg-[var(--accent)] px-2 py-1 font-mono text-[10px] font-bold text-[#141414] shadow-[2px_2px_0_0_#141414]">
              FEATURED
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {project.tech_list.slice(0, 4).map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <h3 className="font-display text-2xl leading-tight group-hover:underline decoration-[var(--accent-2)] decoration-2 underline-offset-4">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] flex-1">
            {project.short_description || project.description.slice(0, 140)}
          </p>
          <div className="mt-5 flex items-center justify-between font-mono text-xs font-bold">
            <span className="text-[var(--accent-2)]">View project →</span>
            <span className="text-[var(--muted)]">{new Date(project.created_at).getFullYear()}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function ProjectCard(props: { project: Project; index: number }) {
  return <TiltCard {...props} />;
}
