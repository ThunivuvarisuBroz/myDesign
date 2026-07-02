# Gridwork Studio — Website

A Next.js + TypeScript + Bootstrap website for a web design/development
startup, with FontAwesome icons, a 3D animated hero, and smooth
scroll-triggered reveal animations throughout.

## Stack
- **Next.js 14** (App Router) + **TypeScript**
- **Bootstrap 5** (grid & reboot, imported via Sass)
- **FontAwesome** (`react-fontawesome`, solid + brand icon sets)
- Custom SCSS design system (no Tailwind/UI kit — hand-built tokens)
- Native `IntersectionObserver` for scroll reveal + animated counters
- CSS 3D transforms (`perspective`, `rotateX/Y`, `translateZ`) for the hero
  stage and hover-tilt cards — no animation library required

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

For a production build:

```bash
npm run build
npm run start
```

## Structure

```
app/
  layout.tsx        # fonts (Google Fonts via <link>), metadata
  page.tsx           # assembles all sections
  globals.scss       # design tokens + all component styles
components/
  Header.tsx         # fixed nav: About Us / Our Works / Services / Clients / Careers
  Sidebar.tsx         # right-to-left slide-in info drawer (partial width)
  Hero.tsx           # 3D grid floor + floating mockup cards, mouse parallax
  About.tsx          # studio story + animated stat counters
  Services.tsx        # Web Development / Web Design / SEO / Digital Marketing
  Works.tsx           # portfolio grid, hover-tilt project cards
  Clients.tsx         # client badges + testimonials
  Careers.tsx         # hiring process + open roles
  Footer.tsx          # contact, sitemap, socials
  Reveal.tsx          # reusable scroll-reveal wrapper (IntersectionObserver)
lib/
  fontawesome.ts      # FontAwesome config (disables auto CSS injection)
```

## Notes

- The header's hamburger icon opens the **Sidebar** drawer from the right —
  it covers ~420px (not the full screen), and shows the logo, location,
  phone, email, hours, and social links, with a close (×) button.
- All content is placeholder copy for "Gridwork Studio" — update company
  name, copy, contact details, and open roles in the respective component
  files before shipping.
- Replace the `#` placeholder social links in `Sidebar.tsx` and
  `Footer.tsx` with real URLs.
- Fonts (Space Grotesk, Inter, JetBrains Mono) load client-side via a
  `<link>` tag in `app/layout.tsx` to avoid build-time network calls; you
  can switch to `next/font/google` for self-hosted fonts once you have a
  normal internet connection in your build environment.
