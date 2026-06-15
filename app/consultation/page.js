import Link from "next/link";
import { site } from "@/lib/site";
import Reveal from "@/components/Reveal";
import ConsultationForm from "@/components/ConsultationForm";
import { IconPhone, IconMail, IconPin, IconClock } from "@/components/icons";

export const metadata = {
  title: "Schedule A Consultation",
  description:
    "Book a free in-home consultation with SSS Blinds. Custom window treatments in Northern California, measured and styled in your own home.",
};

export default function ConsultationPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal className="page-hero-inner reveal">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Schedule A Consultation</span>
            </nav>
            <span className="eyebrow">Free In-Home Consultation</span>
            <h1>Schedule A Consultation</h1>
            <p className="lead">
              Tell us about your windows and a specialist will visit your home to
              measure, advise, and bring samples — at no cost or obligation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="consult-grid">
            <div className="info-card reveal">
              <div className="info-row">
                <span className="ic"><IconPhone /></span>
                <div>
                  <div className="label">Call us</div>
                  <a className="value" href={site.contact.phoneHref}>
                    {site.contact.phone}
                  </a>
                </div>
              </div>
              <div className="info-row">
                <span className="ic"><IconMail /></span>
                <div>
                  <div className="label">Email</div>
                  <a className="value" href={site.contact.emailHref}>
                    {site.contact.email}
                  </a>
                </div>
              </div>
              <div className="info-row">
                <span className="ic"><IconPin /></span>
                <div>
                  <div className="label">Showroom</div>
                  <div className="value">{site.contact.address}</div>
                </div>
              </div>
              <div className="info-row">
                <span className="ic"><IconClock /></span>
                <div>
                  <div className="label">Service Area</div>
                  <div className="value">
                    Sacramento &amp; surrounding Northern California
                  </div>
                </div>
              </div>
              <hr className="rule" />
              <p style={{ color: "var(--color-muted-foreground)", fontSize: "0.95rem" }}>
                {site.about}
              </p>
            </div>

            <div className="reveal">
              <ConsultationForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
