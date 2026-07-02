"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faLinkedinIn,
  faXTwitter,
  faDribbble,
} from "@fortawesome/free-brands-svg-icons";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer id="contact" className="gw-footer">
      <div className="grid-backdrop" aria-hidden="true" />
      <div className="container-xl">
        <Reveal>
          <div className="gw-footer-cta">
            <h2>
              Have a site that needs to work harder? <span className="text-cyan">Let&rsquo;s talk.</span>
            </h2>
            <a href="mailto:hello@gridworkstudio.com" className="btn-gw btn-gw-solid">
              <FontAwesomeIcon icon={faEnvelope} />
              hello@gridworkstudio.com
            </a>
          </div>
        </Reveal>

        <div className="gw-footer-grid">
          <div className="gw-footer-col">
            <div className="gw-logo">
              <span className="gw-logo-mark">GW</span>
              <span className="gw-logo-word">Gridwork<em>Studio</em></span>
            </div>
            <p className="gw-footer-about">
              Web development, web design, SEO, and digital marketing for
              brands that plan to outgrow their current site.
            </p>
            <div className="gw-social">
              <a href="#" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} /></a>
              <a href="#" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedinIn} /></a>
              <a href="#" aria-label="X"><FontAwesomeIcon icon={faXTwitter} /></a>
              <a href="#" aria-label="Dribbble"><FontAwesomeIcon icon={faDribbble} /></a>
            </div>
          </div>

          <div className="gw-footer-col">
            <span className="eyebrow">Menu</span>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#works">Our Works</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#clients">Clients</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>

          <div className="gw-footer-col">
            <span className="eyebrow">Services</span>
            <ul>
              <li>Web Development</li>
              <li>Web Design</li>
              <li>SEO</li>
              <li>Digital Marketing</li>
            </ul>
          </div>

          <div className="gw-footer-col">
            <span className="eyebrow">Contact</span>
            <div className="gw-info-row">
              <FontAwesomeIcon icon={faLocationDot} />
              <p>14th Floor, Prestige Cyber Towers, OMR, Chennai 600096</p>
            </div>
            <div className="gw-info-row">
              <FontAwesomeIcon icon={faPhone} />
              <p><a href="tel:+914412345678">+91 44 1234 5678</a></p>
            </div>
          </div>
        </div>

        <div className="gw-footer-bottom">
          <span>&copy; {new Date().getFullYear()} Gridwork Studio. All rights reserved.</span>
          <div className="gw-footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
