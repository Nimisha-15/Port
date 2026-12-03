"use client";

import { useEffect } from "react";

// Installs page-wide interaction effects: custom cursor, magnetic elements and text scramble.
export default function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups = [];

    // Custom cursor
    if (finePointer && !reduce) {
      const dot = document.createElement("div");
      const ring = document.createElement("div");
      dot.className = "cursor-dot";
      ring.className = "cursor-ring";
      document.body.append(dot, ring);
      document.documentElement.classList.add("has-cursor");

      let x = window.innerWidth / 2;
      let y = window.innerHeight / 2;
      let rx = x;
      let ry = y;
      let raf = 0;

      const onMove = (e) => {
        x = e.clientX;
        y = e.clientY;
        dot.style.transform = `translate(${x}px, ${y}px)`;
        const target = e.target.closest?.("a, button, .index-row, .skill-col li");
        ring.classList.toggle("hot", !!target);
      };
      const loop = () => {
        rx += (x - rx) * 0.18;
        ry += (y - ry) * 0.18;
        ring.style.transform = `translate(${rx}px, ${ry}px)`;
        raf = requestAnimationFrame(loop);
      };
      window.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        cancelAnimationFrame(raf);
        dot.remove();
        ring.remove();
        document.documentElement.classList.remove("has-cursor");
      });
    }

    // Magnetic elements
    if (finePointer && !reduce) {
      document.querySelectorAll("[data-magnetic]").forEach((el) => {
        const strength = 0.3;
        const move = (e) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
        };
        const leave = () => {
          el.style.transform = "";
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
