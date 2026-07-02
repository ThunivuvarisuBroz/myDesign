"use client";

import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowDown,
  faCode,
  faPalette,
  faMagnifyingGlassChart,
  faBullhorn,
} from "@fortawesome/free-solid-svg-icons";

export default function Hero() {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tilt = tiltRef.current;
    if (!tilt) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      tilt.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="top" className="gw-hero">
      <div className="gw-hero-floor" aria-hidden="true">
        <div className="gw-hero-floor-grid" />
      </div>

      <div className="container-xl gw-hero-inner">
        <div className="gw-hero-copy">
          <span className="eyebrow">Web design &amp; engineering studio</span>
          <h1>
            We build the web&rsquo;s
            <br />
            next <span className="text-cyan">dimension.</span>
          </h1>
          <p>
            Gridwork Studio designs, builds, and grows websites for ambitious
            brands &mdash; from first sketch to first-page ranking. Development,
            design, SEO, and digital marketing, under one roof.
          </p>
          <div className="gw-hero-actions">
            <a href="#works" className="btn-gw btn-gw-solid">
              See our work
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
            <a href="#services" className="btn-gw btn-gw-outline">
              What we do
            </a>
          </div>

          <div className="gw-hero-stats">
            <div>
              <strong>120+</strong>
              <span>Sites shipped</span>
            </div>
            <div>
              <strong>98%</strong>
              <span>Clients retained</span>
            </div>
            <div>
              <strong>4.2s &rarr; 0.8s</strong>
              <span>Avg. load time cut</span>
            </div>
          </div>
        </div>

        <div className="gw-cube-stage">
          <div className="gw-cube-glow" aria-hidden="true" />
          <div className="gw-cube-tilt" ref={tiltRef}>
            <div className="gw-cube">
              <div className="gw-cube-face gw-cube-face--front">
                <span className="gw-cube-mark">GW</span>
                <span className="gw-cube-label">Gridwork Studio</span>
              </div>
              <div className="gw-cube-face gw-cube-face--back">
                <span className="gw-cube-tagline">
                  Design.
                  <br />
                  Build.
                  <br />
                  Rank.
                  <br />
                  Grow.
                </span>
              </div>
              <div className="gw-cube-face gw-cube-face--right">
                <FontAwesomeIcon icon={faPalette} />
                <span className="gw-cube-label">Web Design</span>
              </div>
              <div className="gw-cube-face gw-cube-face--left">
                <FontAwesomeIcon icon={faCode} />
                <span className="gw-cube-label">Web Development</span>
              </div>
              <div className="gw-cube-face gw-cube-face--top">
                <FontAwesomeIcon icon={faMagnifyingGlassChart} />
                <span className="gw-cube-label">SEO</span>
              </div>
              <div className="gw-cube-face gw-cube-face--bottom">
                <FontAwesomeIcon icon={faBullhorn} />
                <span className="gw-cube-label">Digital Marketing</span>
              </div>
            </div>
          </div>
          <div className="gw-cube-pedestal" aria-hidden="true" />
        </div>
      </div>

      <a href="#about" className="gw-scroll-cue">
        <FontAwesomeIcon icon={faArrowDown} />
        <span>Scroll</span>
      </a>
    </section>
  );
}
