"use client";

import { useEffect, useRef } from "react";

/**
 * Generic scroll-into-view reveal. Adds `.in` to children that carry `.reveal`.
 * Supports an optional stagger (ms) applied to direct `.reveal` descendants.
 */
export default function Reveal({
  children,
  className = "",
  stagger = 0,
  as: Tag = "div",
  once = true,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targets = root.classList.contains("reveal")
      ? [root]
      : Array.from(root.querySelectorAll(".reveal"));

    if (reduce) {
      targets.forEach((t) => t.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = targets.indexOf(entry.target);
            entry.target.style.transitionDelay = `${Math.max(idx, 0) * stagger}ms`;
            entry.target.classList.add("in");
            if (once) io.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("in");
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [stagger, once]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
