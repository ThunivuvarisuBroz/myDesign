"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faLinkedinIn,
  faXTwitter,
  faDribbble,
} from "@fortawesome/free-brands-svg-icons";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      <div
        className={`gw-overlay ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`gw-sidebar ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="gw-sidebar-head">
          <div className="gw-logo">
            <span className="gw-logo-mark">GW</span>
            <span className="gw-logo-word">
              Gridwork<em>Studio</em>
            </span>
          </div>
          <button className="gw-close" onClick={onClose} aria-label="Close panel">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <p className="gw-sidebar-tag">
          A design &amp; engineering studio building fast, findable, well-built
          websites for growing brands.
        </p>

        <div className="gw-sidebar-block">
          <span className="eyebrow">Visit</span>
          <div className="gw-info-row">
            <FontAwesomeIcon icon={faLocationDot} />
            <p>
              14th Floor, Prestige Cyber Towers
              <br />
              OMR, Chennai 600096, India
            </p>
          </div>
        </div>

        <div className="gw-sidebar-block">
          <span className="eyebrow">Talk to us</span>
          <div className="gw-info-row">
            <FontAwesomeIcon icon={faPhone} />
            <p>
              <a href="tel:+914412345678">+91 44 1234 5678</a>
            </p>
          </div>
          <div className="gw-info-row">
            <FontAwesomeIcon icon={faEnvelope} />
            <p>
              <a href="mailto:hello@gridworkstudio.com">hello@gridworkstudio.com</a>
            </p>
          </div>
          <div className="gw-info-row">
            <FontAwesomeIcon icon={faClock} />
            <p>Mon &ndash; Sat, 10:00 &ndash; 19:00 IST</p>
          </div>
        </div>

        <div className="gw-sidebar-block">
          <span className="eyebrow">Follow</span>
          <div className="gw-social">
            <a href="#" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} /></a>
            <a href="#" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedinIn} /></a>
            <a href="#" aria-label="X"><FontAwesomeIcon icon={faXTwitter} /></a>
            <a href="#" aria-label="Dribbble"><FontAwesomeIcon icon={faDribbble} /></a>
          </div>
        </div>

        <a href="#contact" className="btn-gw btn-gw-solid gw-sidebar-cta" onClick={onClose}>
          Start a project
        </a>
      </aside>
    </>
  );
}
