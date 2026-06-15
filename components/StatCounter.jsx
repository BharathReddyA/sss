"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to a numeric target when scrolled into view (anime.js).
 * For non-numeric values (e.g. "Free", "Premium") it just fades in.
 */
export default function StatCounter({ value, label }) {
  const ref = useRef(null);
  const numMatch = String(value).match(/^(\d+)(.*)$/);
  const target = numMatch ? parseInt(numMatch[1], 10) : null;
  const suffix = numMatch ? numMatch[2] : "";
  const [display, setDisplay] = useState(target !== null ? "0" : value);

  useEffect(() => {
    if (target === null) return;
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      setDisplay(String(target));
      return;
    }

    let started = false;
    const io = new IntersectionObserver(
      async (entries) => {
        if (!entries[0].isIntersecting || started) return;
        started = true;
        io.disconnect();
        const anime = (await import("animejs")).default;
        const obj = { n: 0 };
        anime({
          targets: obj,
          n: target,
          round: 1,
          duration: 1600,
          easing: "easeOutExpo",
          update: () => setDisplay(String(obj.n)),
        });
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div className="stat reveal" ref={ref}>
      <div className="stat-value tnum">
        {display}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
