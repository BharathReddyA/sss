"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site } from "@/lib/site";
import Brand from "./Brand";
import { IconMenu, IconClose, IconPhone } from "./icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <Link href="/" className="brand" aria-label="SSS Blinds home">
            <Brand height={52} />
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link href="/consultation" className="btn btn-primary nav-cta">
            Schedule A Consultation
          </Link>

          <button
            className="nav-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <IconMenu />
          </button>
        </div>
      </header>

      <div className={`drawer ${open ? "open" : ""}`}>
        <div className="drawer-scrim" onClick={() => setOpen(false)} />
        <div className="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer-head">
            <Brand height={46} variant="light" />

            <button
              className="nav-toggle"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <IconClose />
            </button>
          </div>

          <nav className="drawer-links" aria-label="Mobile">
            {navLinks.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                <span>{String(i).padStart(2, "0")}</span>
                {l.label}
              </Link>
            ))}
          </nav>

          <Link href="/consultation" className="btn btn-primary">
            Schedule A Consultation
          </Link>

          <div className="drawer-contact">
            <a href={site.contact.phoneHref} className="info-row" style={{ alignItems: "center" }}>
              <IconPhone width={18} height={18} />
              &nbsp;{site.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
