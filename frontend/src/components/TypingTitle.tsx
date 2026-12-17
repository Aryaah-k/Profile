"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const phrases = [
  "build intelligent systems.",
  "ship full-stack products.",
  "turn data into decisions.",
];

export function TypingTitle() {
  const reduce = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const current = phrases[phraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
      }, 0);
    } else {
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1);
      timeout = setTimeout(() => setText(next), deleting ? 35 : 70);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex, reduce]);

  if (reduce) {
    return <span>{phrases[0]}</span>;
  }

  return (
    <span aria-label={phrases[phraseIndex]}>
      {text}
      <span className="ml-0.5 inline-block w-[0.55ch] animate-pulse bg-[var(--accent-2)] align-baseline text-transparent">
        |
      </span>
    </span>
  );
}
