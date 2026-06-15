"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * Scroll-driven VERTICAL blind that draws open across the panel.
 * A row of vertical slats rotates open (rotateY) in a cascade — left→right
 * when dir="ltr", right→left when dir="rtl" — revealing the window scene as
 * the section scrolls through the viewport. Responsive; mobile uses the same
 * scroll-linked motion. Honors prefers-reduced-motion.
 */
export default function BlindsReveal({
  image,
  count = 11,
  dir = "ltr",
  label,
  index,
  className = "",
  priority = false,
}) {
  const wrapRef = useRef(null);
  const slatRefs = useRef([]);
  const capRef = useRef(null);
  const rafRef = useRef(0);
  const visibleRef = useRef(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const slats = slatRefs.current.filter(Boolean);
    const n = slats.length;
    const ltr = dir !== "rtl";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = (p) => {
      const span = 0.6;
      for (let i = 0; i < n; i++) {
        // order index respects sweep direction
        const oi = ltr ? i : n - 1 - i;
        const start = (oi / n) * (1 - span);
        let lp = (p - start) / span;
        lp = lp < 0 ? 0 : lp > 1 ? 1 : lp;
        const e = 1 - Math.pow(1 - lp, 3);
        const angle = (ltr ? -1 : 1) * e * 76; // open around vertical axis
        const shift = (ltr ? 1 : -1) * e * 6;
        const op = 1 - e * 0.9;
        const s = slats[i];
        s.style.transform = `translateX(${shift}px) rotateY(${angle}deg)`;
        s.style.opacity = op.toFixed(3);
      }
      if (capRef.current) {
        const cc = (p - 0.45) / 0.3;
        const v = cc < 0 ? 0 : cc > 1 ? 1 : cc;
        capRef.current.style.opacity = v.toFixed(3);
        capRef.current.style.transform = `translateY(${(1 - v) * 14}px)`;
      }
    };

    if (reduce) {
      slats.forEach((s) => (s.style.opacity = "0"));
      if (capRef.current) capRef.current.style.opacity = "1";
      return;
    }

    const compute = () => {
      rafRef.current = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.9 - rect.top) / (vh * 0.6 + rect.height * 0.35);
      apply(raw < 0 ? 0 : raw > 1 ? 1 : raw);
    };
    const onScroll = () => {
      if (!visibleRef.current || rafRef.current) return;
      rafRef.current = requestAnimationFrame(compute);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0].isIntersecting;
        if (visibleRef.current) compute();
      },
      { threshold: 0 }
    );
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    compute();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [count, dir]);

  return (
    <div ref={wrapRef} className={`blind ${className}`} data-dir={dir}>
      <div className="blind-scene">
        <img
          className="blind-photo"
          src={asset(image)}
          alt=""
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
        {label && (
          <div ref={capRef} className="blind-caption">
            {index && <span className="blind-caption-idx">{index}</span>}
            <span className="blind-caption-title">{label}</span>
          </div>
        )}
      </div>

      <div className="blind-slats" aria-hidden="true">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} ref={(node) => (slatRefs.current[i] = node)} className="vslat" />
        ))}
      </div>

      <div className="blind-rail" aria-hidden="true" />
      <div className="blind-frame" aria-hidden="true" />
    </div>
  );
}
