# Koqi Landing Page

Performance intelligence platform for real estate. Single-page cinematic landing page.

## Quick Reference

- **Design spec**: `.impeccable.md` in project root — read this before any visual work
- **Stack**: Next.js 14+ / Tailwind v4 / Framer Motion / GSAP + ScrollTrigger / Lenis
- **Fonts**: Geist (headlines 600, body) and Geist Mono (data labels) via next/font, matching the app. No italic accent words.
- **Colors**: the app's Ink and Sky: stone-950 `#0C0A09` / canvas `#FAFAF9` / ink `#1C1917` / sky `#0EA5E9` (`#38BDF8` on dark, `#0369A1` text on light)
- **Logo**: the app's logo, `src/components/KoqiLogo.tsx` (ink with sky stem and i-dot)

## Design Bar

Between Aesop and Linear. If it could be a Stripe site, too restrained. If it could be a crypto launchpad, too flashy.

## Build & Dev

```bash
npm run dev    # starts dev server
npm run build  # production build
npm run lint   # eslint
```

## Structure

```
src/components/  — Nav, KoqiLogo, AppStoreBadge, LenisProvider, MotionProvider
src/sections/    — home/ (Hero, Signals, DayTimeline, XRay, SellerCMA, FarmTrust, ProofBand, PageHero, FeatureRow, Closing) and FAQ
src/app/         — layout.tsx (fonts, Lenis), page.tsx (composes sections), globals.css (tokens)
```

## Animation Rules

- Framer Motion for component-level (hero stagger, word reveals, fade-ins)
- GSAP ScrollTrigger for scroll-driven (sticky features, ACCS ring)
- Cubic-bezier only — no bounce, no spring, no overshoot
- `prefers-reduced-motion` must disable all non-decorative animation
