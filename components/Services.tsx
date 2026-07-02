"use client";

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faPalette,
  faMagnifyingGlassChart,
  faBullhorn,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import Reveal from "./Reveal";

const SERVICES = [
  {
    icon: faCode,
    title: "Web Development",
    copy: "Custom-built, framework-first sites and apps that stay fast as they scale — React, Next.js, and headless CMS architectures.",
    tags: ["Next.js", "APIs", "Performance"],
  },
  {
    icon: faPalette,
    title: "Web Design",
    copy: "Interfaces designed around how people actually read and scroll, with a visual system your brand can grow into.",
    tags: ["UI/UX", "Design systems", "Prototyping"],
  },
  {
    icon: faMagnifyingGlassChart,
    title: "SEO",
    copy: "Technical audits, content structure, and on-page fixes that get you found by the people already searching for you.",
    tags: ["Technical SEO", "Content", "Analytics"],
  },
  {
    icon: faBullhorn,
    title: "Digital Marketing",
    copy: "Paid and organic campaigns tied back to real revenue metrics, not vanity impressions.",
    tags: ["Paid media", "Email", "Social"],
  },
];

export default function Services() {
  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--ry", `${x * 10}deg`);
    card.style.setProperty("--rx", `${-y * 10}deg`);
  };
  const resetTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--ry", `0deg`);
    e.currentTarget.style.setProperty("--rx", `0deg`);
  };

  return (
    <section id="services">
      <div className="grid-backdrop" aria-hidden="true" />
      <div className="container-xl">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Four disciplines. One accountable team.</h2>
            <p>
              We don&rsquo;t hand you off between vendors. The same studio
              that designs your site builds it, ranks it, and drives traffic
              to it.
            </p>
          </div>
        </Reveal>

        <div className="gw-services-grid">
          {SERVICES.map((service, i) => (
            <Reveal delay={(i % 4) as 0 | 1 | 2 | 3} key={service.title}>
              <div
                className="gw-service-card"
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
              >
                <div className="gw-service-icon">
                  <FontAwesomeIcon icon={service.icon} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <div className="gw-service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a href="#contact" className="gw-service-link">
                  Learn more
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
