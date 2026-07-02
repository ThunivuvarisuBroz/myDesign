"use client";

import Reveal from "./Reveal";

const CLIENTS = [
  "Northlane", "Marrow&Co", "Verdant", "Kestrel", "Loom", "Circuit",
  "Halcyon", "Fernbridge", "Solace", "Marrow", "Pinegate", "Auralis",
];

const TESTIMONIALS = [
  {
    quote:
      "They rebuilt our site in six weeks and organic traffic doubled within the quarter. The handoff docs alone were better than what our last two agencies shipped as final work.",
    name: "Priya Raman",
    role: "Head of Growth, Northlane Finance",
  },
  {
    quote:
      "Gridwork treated our SEO and design as one problem instead of two invoices. That's rare, and it shows in how the site performs.",
    name: "Daniel Osei",
    role: "Founder, Verdant Foods",
  },
];

export default function Clients() {
  return (
    <section id="clients">
      <div className="container-xl">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Trusted by</span>
            <h2>Brands that grew with us.</h2>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="gw-clients-grid">
            {CLIENTS.map((c) => (
              <div className="gw-client-badge" key={c}>
                {c}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="gw-testimonials">
          {TESTIMONIALS.map((t, i) => (
            <Reveal delay={(i + 1) as 1 | 2} key={t.name}>
              <blockquote className="gw-testimonial">
                <p>&ldquo;{t.quote}&rdquo;</p>
                <footer>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
