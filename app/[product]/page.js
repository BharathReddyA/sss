import Link from "next/link";
import { notFound } from "next/navigation";
import { products, site } from "@/lib/site";
import Reveal from "@/components/Reveal";
import Act from "@/components/Act";
import BlindsReveal from "@/components/BlindsReveal";
import { IconArrow, IconPhone, IconRuler, IconShield, IconSun } from "@/components/icons";

const imageFor = {
  shades: "/img/shades.jpg",
  drapes: "/img/drapes.jpg",
  motorization: "/img/motorization.jpg",
  blinds: "/img/blinds.jpg",
  shutters: "/img/shutters.jpg",
  outdoor: "/img/outdoor.jpg",
};

const pad = (n) => String(n).padStart(2, "0");

export function generateStaticParams() {
  return products.map((p) => ({ product: p.slug }));
}

export function generateMetadata({ params }) {
  const p = products.find((x) => x.slug === params.product);
  if (!p) return {};
  return { title: p.name, description: p.intro };
}

export default function ProductPage({ params }) {
  const product = products.find((p) => p.slug === params.product);
  if (!product) notFound();

  const idx = products.findIndex((p) => p.slug === product.slug);
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 2);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal className="page-hero-inner reveal">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>{product.name}</span>
            </nav>
            <span className="eyebrow">{pad(idx + 1)} — Collection</span>
            <h1>
              {product.name}
            </h1>
            <p className="lead" style={{ marginTop: "1.4rem" }}>{product.tagline}</p>
          </Reveal>
        </div>
      </section>

      {/* detail */}
      <section className="section">
        <div className="container">
          <Reveal className="act-grid">
            <div className="act-visual reveal">
              <BlindsReveal
                image={imageFor[product.slug]}
                dir="ltr"
                count={12}
                index={pad(idx + 1)}
                label={product.name}
                priority
              />
            </div>
            <div className="act-content reveal from-right">
              <h2 className="section-title">{product.intro}</h2>
              <p className="lead" style={{ marginTop: "1.3rem" }}>{product.blurb}</p>

              <div className="variant-list">
                {product.variants.map((v, i) => (
                  <div className="variant-row" key={v}>
                    <span className="vnum">{pad(i + 1)}</span>
                    <span className="vname">{v}</span>
                  </div>
                ))}
              </div>

              <div className="hero-actions" style={{ marginTop: "2.2rem" }}>
                <Link href="/consultation" className="btn btn-primary">
                  Schedule A Consultation <IconArrow width={17} height={17} />
                </Link>
                <a href={site.contact.phoneHref} className="btn btn-line">
                  <IconPhone width={17} height={17} /> {site.contact.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* value props */}
      <section className="section section--dark">
        <div className="container">
          <Reveal className="features" stagger={90} style={{ background: "var(--line-dark)", borderColor: "var(--line-dark)" }}>
            {[
              { icon: <IconRuler />, title: "Made-to-Measure", desc: "Every piece is built to fit your windows precisely." },
              { icon: <IconShield />, title: "Premium Materials", desc: "Finishes selected for lasting quality and beauty." },
              { icon: <IconSun />, title: "Light, Your Way", desc: "Control privacy, glare, and mood with ease." },
            ].map((f, i) => (
              <div className="feature reveal" key={f.title} style={{ background: "var(--ink-2)", color: "var(--on-dark)" }}>
                <div className="feature-icon" style={{ color: "var(--brass-bright)" }}>{f.icon}</div>
                <span className="feature-idx" style={{ color: "var(--on-dark-muted)" }}>{pad(i + 1)}</span>
                <h3 style={{ color: "#fff" }}>{f.title}</h3>
                <p style={{ color: "var(--on-dark-muted)" }}>{f.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* related as acts */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal className="section-head reveal">
            <span className="eyebrow">Keep Exploring</span>
            <h2 className="section-title">More <em>collections.</em></h2>
          </Reveal>
        </div>
      </section>
      {others.map((p, i) => (
        <Act
          key={p.slug}
          index={pad(products.findIndex((x) => x.slug === p.slug) + 1)}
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

      <section className="section" style={{ paddingTop: "clamp(3rem,7vw,6rem)" }}>
        <div className="container">
          <Reveal className="cta-band reveal">
            <span className="eyebrow" style={{ color: "var(--brass-bright)", justifyContent: "center" }}>
              Free In-Home Consultation
            </span>
            <h2 className="section-title">Bring {product.name.toLowerCase()} <em>home.</em></h2>
            <p>Book a free in-home consultation and see {product.name.toLowerCase()} samples in your own light.</p>
            <div className="cta-actions">
              <Link href="/consultation" className="btn btn-primary">
                Schedule A Consultation <IconArrow width={17} height={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
