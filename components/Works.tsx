"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Reveal from "./Reveal";

const WORKS = [
  {
    name: "Northlane Finance",
    type: "Web Development · SEO",
    gradient: "linear-gradient(135deg, #5b4fe9, #1a1e2b)",
  },
  {
    name: "Marrow & Co.",
    type: "Web Design · Branding",
    gradient: "linear-gradient(135deg, #ff4d6d, #1a1e2b)",
  },
  {
    name: "Verdant Foods",
    type: "Digital Marketing",
    gradient: "linear-gradient(135deg, #46e8c6, #1a1e2b)",
  },
  {
    name: "Kestrel Health",
    type: "Web Development · Design",
    gradient: "linear-gradient(135deg, #8b82ff, #1a1e2b)",
  },
  {
    name: "Loom Interiors",
    type: "Web Design · SEO",
    gradient: "linear-gradient(135deg, #ff9f6b, #1a1e2b)",
  },
  {
    name: "Circuit Robotics",
    type: "Full-stack build",
    gradient: "linear-gradient(135deg, #46e8c6, #5b4fe9)",
  },
];

export default function Works() {
  return (
    <section id="works">
      <div className="container-xl">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Selected work</span>
            <h2>Sites built to be used, not just admired.</h2>
            <p>
              A sample of recent launches across finance, health, retail, and
              hardware &mdash; each shipped with measurable outcomes attached.
            </p>
          </div>
        </Reveal>

        <div className="gw-works-grid">
          {WORKS.map((work, i) => (
            <Reveal delay={(i % 4) as 0 | 1 | 2 | 3} key={work.name}>
              <a href="#contact" className="gw-work-card">
                <div
                  className="gw-work-thumb"
                  style={{ background: work.gradient }}
                >
                  <div className="gw-work-thumb-grid" />
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="gw-work-icon" />
                </div>
                <div className="gw-work-meta">
                  <h4>{work.name}</h4>
                  <span>{work.type}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
