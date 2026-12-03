"use client";

import { useEffect, useState } from "react";

// Cycles through roles with a slide-and-fade transition.
export default function RoleRotator({ words }) {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setOut(true);
      setTimeout(() => {
        setI((n) => (n + 1) % words.length);
        setOut(false);
      }, 380);
    }, 2600);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="rotator" aria-live="off">
      <span className={`rotator-word ${out ? "out" : ""}`}>{words[i]}</span>
    </span>
  );
}
