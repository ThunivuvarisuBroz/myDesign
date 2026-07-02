"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileLines,
  faComments,
  faLaptopCode,
  faHandshake,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import Reveal from "./Reveal";

const STEPS = [
  { icon: faFileLines, title: "Apply", copy: "Send your portfolio or repo. No cover letters required." },
  { icon: faComments, title: "Intro call", copy: "30 minutes, no whiteboard trivia — just your work and ours." },
  { icon: faLaptopCode, title: "Paid trial task", copy: "A real, scoped task from our backlog. You're paid for the time." },
  { icon: faHandshake, title: "Offer", copy: "Clear terms, transparent pay bands, decision within a week." },
];

const ROLES = [
  { title: "Senior Frontend Engineer", team: "Development", type: "Full-time · Remote" },
  { title: "Product Designer", team: "Design", type: "Full-time · Chennai" },
  { title: "SEO Strategist", team: "SEO", type: "Full-time · Remote" },
  { title: "Performance Marketing Lead", team: "Digital Marketing", type: "Full-time · Chennai" },
];

export default function Careers() {
  return (
    <section id="careers">
      <div className="container-xl">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Careers</span>
            <h2>Build the next generation of the web with us.</h2>
            <p>
              We&rsquo;re a small, senior team &mdash; every hire changes the
              studio&rsquo;s shape. Here&rsquo;s how the process works.
            </p>
          </div>
        </Reveal>

        <div className="gw-steps">
          {STEPS.map((step, i) => (
            <Reveal delay={(i % 4) as 0 | 1 | 2 | 3} key={step.title}>
              <div className="gw-step">
                <span className="gw-step-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="gw-step-icon">
                  <FontAwesomeIcon icon={step.icon} />
                </div>
                <h4>{step.title}</h4>
                <p>{step.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="gw-roles">
            <div className="gw-roles-head">
              <h3>Open roles</h3>
              <a href="mailto:careers@gridworkstudio.com" className="btn-gw btn-gw-ghost">
                Don&rsquo;t see your role? Reach out
              </a>
            </div>
            <ul className="gw-roles-list">
              {ROLES.map((role) => (
                <li key={role.title}>
                  <div>
                    <h5>{role.title}</h5>
                    <span>{role.team}</span>
                  </div>
                  <span className="gw-role-type">{role.type}</span>
                  <a href="mailto:careers@gridworkstudio.com" aria-label={`Apply for ${role.title}`}>
                    <FontAwesomeIcon icon={faArrowRight} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
