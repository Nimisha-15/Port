"use client";

import { useEffect, useRef, useState } from "react";

// Animates a number like "30%" or "2+" from zero once it scrolls into view.
export default function CountUp({ value }) {
  const match = value.match(/^(\d+)(.*)$/);
  const isNumeric = Boolean(match);
  // Primitive values only: a fresh regex match array every render would restart the effect.
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const [n, setN] = useState(target);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isNumeric || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        setN(0);
        const tick = (now) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setN(Math.round(target * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, isNumeric]);

  return (
    <span ref={ref}>
      {isNumeric ? n : ""}
      {suffix}
    </span>
  );
}
