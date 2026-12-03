"use client";

import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nk-theme");
      if (saved) {
        document.documentElement.setAttribute("data-theme", saved);
      }
      const isDark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      setDark(isDark);
    } catch (e) {}
  }, []);

  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    setDark(!dark);
    try {
      localStorage.setItem("nk-theme", next);
    } catch (e) {}
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="brand" href="#top" aria-label={`${profile.name} home`}>
          {profile.initials.charAt(0)}
          <em>{profile.initials.charAt(1)}</em>
        </a>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Primary" onClick={() => setOpen(false)}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="pill-btn hire-btn" href="#contact">
            Hire me
          </a>
          <button className="pill-btn" onClick={toggleTheme} aria-label="Toggle colour theme">
            {dark ? "Light" : "Dark"}
          </button>
          <button className="pill-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Open menu">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
