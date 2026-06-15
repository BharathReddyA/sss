"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
import { IconArrow, IconPhone } from "./icons";

const SLATS = 18;

export default function Hero() {
  const slatsRef = useRef([]);
  const contentRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slats = slatsRef.current.filter(Boolean);
    let onScroll;

    // Safety: guarantee the hero is readable even if the animation never runs
    // (e.g. backgrounded tab freezing rAF, or a failed dynamic import).
    const safety = setTimeout(() => {
      if (contentRef.current && getComputedStyle(contentRef.current).opacity === "0") {
        contentRef.current.style.opacity = "1";
        slats.forEach((s) => {
          s.style.opacity = "0.12";
          s.style.transform = "rotateY(-70deg)";
        });
      }
    }, 2600);

    const run = async () => {
      const anime = (await import("animejs")).default;

      if (reduce) {
        slats.forEach((s) => {
          s.style.opacity = "0.12";
          s.style.transform = "rotateY(-70deg)";
        });
        if (contentRef.current) contentRef.current.style.opacity = "1";
        return;
      }

      anime
        .timeline({ easing: "easeOutQuart" })
        .add({
          targets: slats,
          rotateY: [0, -70],
          opacity: [1, 0.12],
          delay: anime.stagger(55, { start: 250 }),
          duration: 1300,
        })
        .add(
          {
            targets: contentRef.current,
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 1000,
          },
          "-=1000"
        );

      const base = -70;
      onScroll = () => {
        const k = Math.min(window.scrollY / 700, 1);
        slats.forEach((s, i) => {
          s.style.transform = `rotateY(${base - k * 14}deg) translateX(${-i * 0.4 - k * 10}px)`;
          s.style.opacity = String(Math.max(0.12 - k * 0.12, 0));
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    };

    run();
    return () => {
      clearTimeout(safety);
      onScroll && window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-bg">
        <img className="hero-photo" src={asset("/img/hero.jpg")} alt="" fetchPriority="high" />
      </div>

      <div className="hero-blinds" aria-hidden="true">
        {Array.from({ length: SLATS }).map((_, i) => (
          <div key={i} ref={(n) => (slatsRef.current[i] = n)} className="hero-vslat" />
        ))}
      </div>

      <div className="hero-inner">
        <div className="hero-content" ref={contentRef}>
          <span className="eyebrow">The Art of Attiring Your Windows</span>
          <h1>
            Created for you,<br />
            <em>perfected</em> in style.
          </h1>
          <p className="hero-sub">{site.heroHeadline}</p>
          <div className="hero-actions">
            <Link href="/consultation" className="btn btn-primary">
              Schedule A Consultation <IconArrow width={17} height={17} />
            </Link>
            <a href={site.contact.phoneHref} className="btn btn-line-light">
              <IconPhone width={17} height={17} /> {site.contact.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="hero-meta" aria-hidden="true">
        <span>Northern California</span>
        <span><b>350+</b> Projects Completed</span>
        <span>Free In-Home Consultation</span>
      </div>
    </section>
  );
}
