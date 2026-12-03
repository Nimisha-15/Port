"use client";

import { useEffect } from "react";

// Drives the top progress bar and the nav's shadow once the page scrolls.
export default function ScrollProgress() {
  useEffect(() => {
    const nav = document.querySelector(".nav");
    let ticking = false;

    function update() {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      document.documentElement.style.setProperty("--p", p.toFixed(4));
      if (nav) nav.classList.toggle("scrolled", h.scrollTop > 8);
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
