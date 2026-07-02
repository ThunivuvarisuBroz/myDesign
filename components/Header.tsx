"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faBars } from "@fortawesome/free-solid-svg-icons";
import Sidebar from "./Sidebar";

const NAV_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Our Works", href: "#works" },
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#clients" },
  { label: "Careers", href: "#careers" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
  }, [sidebarOpen]);

  return (
    <>
      <header className={`gw-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-xl gw-header-inner">
          <nav className={`gw-nav ${menuOpen ? "is-open" : ""}`}>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#top" className="gw-logo">
            <span className="gw-logo-mark">GW</span>
            <span className="gw-logo-word">
              Gridwork<em>Studio</em>
            </span>
          </a>

          <div className="gw-header-actions">
            <a href="mailto:hello@gridworkstudio.com" className="btn-gw btn-gw-ghost d-none d-lg-inline-flex">
              <FontAwesomeIcon icon={faEnvelope} />
              hello@gridworkstudio.com
            </a>
            <a href="tel:+914412345678" className="btn-gw btn-gw-outline d-none d-md-inline-flex">
              <FontAwesomeIcon icon={faPhone} />
              +91 44 1234 5678
            </a>
            <button
              className="gw-burger"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open contact panel"
            >
              <FontAwesomeIcon icon={faBars} />
            </button>
            <button
              className="gw-mobile-toggle d-lg-none"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}
