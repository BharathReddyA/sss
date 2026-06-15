import Link from "next/link";
import Reveal from "./Reveal";
import BlindsReveal from "./BlindsReveal";
import { IconArrow } from "./icons";

/**
 * Editorial alternating "act": a vertical blind draws open on one side while
 * the content slides in from the opposite side. `reverse` flips the sides and
 * the sweep direction, producing the left↔right zigzag down the page.
 */
export default function Act({
  index,
  eyebrow,
  title,
  body,
  image,
  reverse = false,
  tags = [],
  href,
  ctaLabel,
  dark = false,
}) {
  const dir = reverse ? "rtl" : "ltr";
  const contentSlide = reverse ? "from-left" : "from-right";

  return (
    <section className={`section act ${dark ? "section--dark" : ""}`}>
      <div className="container">
        <Reveal className={`act-grid ${reverse ? "reverse" : ""}`}>
          <div className="act-visual reveal">
            <BlindsReveal
              image={image}
              dir={dir}
              count={11}
              index={index}
              label={title}
            />
          </div>

          <div className={`act-content reveal ${contentSlide}`}>
            {eyebrow && (
              <span className="eyebrow">
                {index} — {eyebrow}
              </span>
            )}
            <h2 className="section-title">{title}</h2>
            <p className="lead" style={{ marginTop: "1.4rem" }}>
              {body}
            </p>

            {tags.length > 0 && (
              <ul className="act-tags">
                {tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}

            {href && (
              <div style={{ marginTop: "2.2rem" }}>
                <Link href={href} className="tlink">
                  {ctaLabel || "Discover more"} <IconArrow width={17} height={17} />
                </Link>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
