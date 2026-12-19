"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/#demo", label: "ML Demo" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const { theme, toggle, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  const isDark = mounted && theme === "dark";

  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-(--bg)/95 backdrop-blur">
      <div className="container-wrap flex items-center justify-end py-4">

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-mono text-sm font-semibold tracking-wide hover:underline decoration-accent-2 decoration-2 underline-offset-4"
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={toggle}
            className="brutal-btn px-3! py-2!"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title="Toggle theme"
          >
            {isDark ? "Light" : "Dark"}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggle} className="brutal-btn px-3! py-2!" aria-label="Toggle theme">
            {isDark ? "Light" : "Dark"}
          </button>
          <button
            className="brutal-btn px-3! py-2!"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t-2 border-border bg-bg md:hidden">
          <div className="container-wrap flex flex-col py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-3 font-mono text-sm font-semibold border-b border-(--border)/20 last:border-0"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}