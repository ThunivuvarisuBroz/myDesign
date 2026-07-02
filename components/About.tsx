"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const STATS = [
  { value: 120, suffix: "+", label: "Projects delivered" },
  { value: 46, suffix: "", label: "Brands we partner with" },
  { value: 8, suffix: " yrs", label: "Building on the web" },
  { value: 92, suffix: "%", label: "Projects launched on time" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !done.current) {
            done.current = true;
            const duration = 1400;
            const start = performance.now();
            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setCount(Math.floor(eased * value));
              if (progress < 1) requestAnimationFrame(tick);
              else setCount(value);
            };
            requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="container-xl">
        <div className="gw-about-grid">
          <Reveal>
            <span className="eyebrow">About us</span>
            <h2>
              A studio obsessed with the details most agencies skip.
            </h2>
            <p className="gw-about-lead">
              Gridwork Studio started in 2018 as a two-person freelance shop
              solving one problem: too many &ldquo;beautiful&rdquo; websites
              that loaded slowly, ranked nowhere, and never converted. Today
              we&rsquo;re a full-stack team of designers, engineers, and
              marketers who treat a website as a system, not a brochure.
            </p>
            <p className="gw-about-sub">
              Every engagement runs through the same loop: research, design,
              build, measure. We keep teams small and senior, so the person
              who scopes your project is the person who ships it.
            </p>
          </Reveal>

          <Reveal delay={1}>
            <div className="gw-stats-panel">
              {STATS.map((stat) => (
                <div className="gw-stat" key={stat.label}>
                  <div className="gw-stat-value">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="gw-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
