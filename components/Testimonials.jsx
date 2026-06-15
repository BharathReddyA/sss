"use client";

import { useState } from "react";
import { IconArrow, IconStar } from "./icons";

export default function Testimonials({ items }) {
  const [i, setI] = useState(0);
  const n = items.length;
  const go = (d) => setI((p) => (p + d + n) % n);
  const t = items[i];

  return (
    <div className="tslider">
      <div className="tslider-stage">
        <span className="tslider-mark" aria-hidden="true">
          &ldquo;
        </span>
        <div className="stars" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, k) => (
            <IconStar key={k} />
          ))}
        </div>
        <blockquote key={i} className="tslider-quote">
          {t.quote}
        </blockquote>
        <div className="tslider-author">— {t.author}</div>
      </div>

      <div className="tslider-controls">
        <button className="tslider-arrow" onClick={() => go(-1)} aria-label="Previous testimonial">
          <IconArrow width={20} height={20} style={{ transform: "rotate(180deg)" }} />
        </button>

        <div className="tslider-dots" role="tablist">
          {items.map((_, k) => (
            <button
              key={k}
              className={`tslider-dot ${k === i ? "active" : ""}`}
              aria-label={`Testimonial ${k + 1}`}
              aria-selected={k === i}
              onClick={() => setI(k)}
            />
          ))}
        </div>

        <button className="tslider-arrow" onClick={() => go(1)} aria-label="Next testimonial">
          <IconArrow width={20} height={20} />
        </button>
      </div>
    </div>
  );
}
