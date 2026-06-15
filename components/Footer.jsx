import Link from "next/link";
import { site, products } from "@/lib/site";
import Brand from "./Brand";
import {
  IconPhone,
  IconMail,
  IconPin,
  IconFacebook,
  IconInstagram,
  IconWhatsapp,
} from "./icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" className="brand" aria-label="SSS Blinds home">
              <Brand height={64} variant="light" />
            </Link>
            <p style={{ marginTop: "1.2rem" }}>{site.taglines[3]}</p>
            <p style={{ marginTop: "0.8rem", maxWidth: "34ch" }}>
              Custom Window Treatments in Northern California — Free In-Home
              Consultation.
            </p>
            <div className="footer-social">
              <a href={site.contact.facebook} aria-label="Facebook" target="_blank" rel="noreferrer">
                <IconFacebook />
              </a>
              <a href={site.contact.instagram} aria-label="Instagram" target="_blank" rel="noreferrer">
                <IconInstagram />
              </a>
              <a href={site.contact.whatsapp} aria-label="WhatsApp" target="_blank" rel="noreferrer">
                <IconWhatsapp />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Products</h4>
            <ul>
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/#gallery">Gallery</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
              <li><Link href="/consultation">Schedule A Consultation</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>
            <ul>
              <li>
                <a href={site.contact.phoneHref} style={{ display: "flex", gap: ".6rem", alignItems: "center" }}>
                  <IconPhone width={18} height={18} /> {site.contact.phone}
                </a>
              </li>
              <li>
                <a href={site.contact.emailHref} style={{ display: "flex", gap: ".6rem", alignItems: "center" }}>
                  <IconMail width={18} height={18} /> {site.contact.email}
                </a>
              </li>
              <li style={{ display: "flex", gap: ".6rem", alignItems: "flex-start" }}>
                <IconPin width={18} height={18} /> <span>{site.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} SSS Blinds. All rights reserved.</span>
          <span>The Art of Attiring Your Windows</span>
        </div>
      </div>
    </footer>
  );
}
