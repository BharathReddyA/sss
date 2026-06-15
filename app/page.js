import Link from "next/link";
import { site, products } from "@/lib/site";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Act from "@/components/Act";
import StatCounter from "@/components/StatCounter";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import {
  IconArrow,
  IconShield,
  IconSparkle,
  IconRuler,
  IconSun,
  IconCheck,
  IconStar,
  IconPhone,
} from "@/components/icons";

const imageFor = {
  shades: "/img/shades.jpg",
  drapes: "/img/drapes.jpg",
  motorization: "/img/motorization.jpg",
  blinds: "/img/blinds.jpg",
  shutters: "/img/shutters.jpg",
  outdoor: "/img/outdoor.jpg",
};

const featureIcons = [
  <IconShield key="0" />,
  <IconSparkle key="1" />,
  <IconRuler key="2" />,
  <IconSun key="3" />,
  <IconCheck key="4" />,
];

const pad = (n) => String(n).padStart(2, "0");

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ---------- Manifesto ---------- */}
      <section className="section" id="about">
        <div className="container">
          <Reveal className="section-head center reveal" style={{ maxWidth: "1000px" }}>
            <span className="eyebrow">About SSS Blinds</span>
            <h2 className="display" style={{ fontSize: "clamp(2rem, 5vw, 4.2rem)" }}>
              We craft window coverings as a unique blend of{" "}
              <em>light, style</em>, and artistry.
            </h2>
            <p className="lead" style={{ marginTop: "1.8rem", marginInline: "auto" }}>
              {site.about}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Stats (dark) ---------- */}
      <section className="section--ink" style={{ paddingBlock: 0 }}>
        <div className="container">
          <Reveal className="stats" stagger={120}>
            {site.stats.map((s) => (
              <StatCounter key={s.label} value={s.value} label={s.label} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Collections intro ---------- */}
      <section className="section" id="gallery" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal className="section-head reveal">
            <span className="eyebrow">The Collections</span>
            <h2 className="section-title">
              Window treatments, <em>perfected.</em>
            </h2>
            <p className="lead">{site.galleryNote}</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Alternating product acts ---------- */}
      {products.map((p, i) => (
        <Act
          key={p.slug}
          index={pad(i + 1)}
          eyebrow="Collection"
          title={p.name}
          body={p.blurb}
          image={imageFor[p.slug]}
          reverse={i % 2 === 1}
          dark={i % 2 === 1}
          tags={p.variants}
          href={`/${p.slug}`}
          ctaLabel={`Discover ${p.name}`}
        />
      ))}

      {/* ---------- Features ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head reveal">
            <span className="eyebrow">Why SSS Blinds</span>
            <h2 className="section-title">
              The premier source for <em>custom</em> window treatments.
            </h2>
          </Reveal>

          <Reveal className="features" stagger={80}>
            {site.features.map((f, i) => (
              <div className="feature reveal" key={f.title}>
                <div className="feature-icon">{featureIcons[i]}</div>
                <span className="feature-idx">{pad(i + 1)}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
            <div
              className="feature reveal"
              style={{
                background: "var(--ink)",
                color: "var(--on-dark)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <h3 style={{ color: "#fff" }}>Ready to begin?</h3>
              <p style={{ color: "var(--on-dark-muted)", margin: "0.6rem 0 1.4rem" }}>
                Book your free in-home consultation today.
              </p>
              <Link href="/consultation" className="tlink" style={{ color: "var(--brass-bright)" }}>
                Get Started <IconArrow width={17} height={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Process (dark) ---------- */}
      <section className="section section--dark">
        <div className="container">
          <Reveal className="section-head reveal">
            <span className="eyebrow">How It Works</span>
            <h2 className="section-title">
              From first light to <em>flawless</em> finish.
            </h2>
          </Reveal>
          <Reveal className="process" stagger={120}>
            {site.process.map((p) => (
              <div className="process-step reveal" key={p.step}>
                <div className="process-num">{p.step}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section section--dark">
        <div className="container">
          <Reveal className="section-head center reveal">
            <span className="eyebrow">Loved by Homeowners</span>
            <h2 className="section-title">
              Great experience, <em>start to finish.</em>
            </h2>
          </Reveal>
          <Reveal className="reveal">
            <Testimonials items={site.testimonials} />
          </Reveal>
        </div>
      </section>

      {/* ---------- Service areas (dark) ---------- */}
      <section className="section section--dark">
        <div className="container">
          <Reveal className="section-head center reveal">
            <span className="eyebrow">Service Areas</span>
            <h2 className="section-title">
              Proudly serving <em>Northern California.</em>
            </h2>
          </Reveal>
          <Reveal className="reveal">
            <div className="areas">
              {site.serviceAreas.map((a) => (
                <span className="area-chip" key={a}>
                  {a}
                </span>
              ))}
              <span className="area-chip">+ surrounding areas</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section" id="faq">
        <div className="container">
          <Reveal className="section-head center reveal">
            <span className="eyebrow">Questions</span>
            <h2 className="section-title">Frequently asked.</h2>
          </Reveal>
          <Reveal className="reveal">
            <Faq items={site.faqs} />
          </Reveal>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-band reveal">
            <span className="eyebrow" style={{ color: "var(--brass-bright)", justifyContent: "center" }}>
              Free In-Home Consultation
            </span>
            <h2 className="section-title">
              Let’s dress your windows <em>in style.</em>
            </h2>
            <p>
              Custom window treatments in Northern California — measured, advised,
              and brought to life with samples in your own home, at no cost.
            </p>
            <div className="cta-actions">
              <Link href="/consultation" className="btn btn-primary">
                Schedule A Consultation <IconArrow width={17} height={17} />
              </Link>
              <a href={site.contact.phoneHref} className="btn btn-line-light">
                <IconPhone width={17} height={17} /> {site.contact.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
