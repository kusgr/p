# Project: [App name] – India Metro Guide

## Product
Complete, accurate information for every Indian city's metro system, for daily
commuters, tourists and first-time riders. Launch scope: India only.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS. Static generation (SSG) for all
city/line/station pages. Data lives in /data as JSON validated by a TypeScript
schema (no database yet).

## Data rules
- NEVER invent metro data. Use clearly marked sample data until real data is given.
- Every record has: source_url, last_verified (date).
- Show "Last updated" and an official-source link on every page.
- Adding a new city must only require adding data files, no code changes.

## Design rules
- Minimal, fast, search-first: any station/route reachable in 2 taps.
- Mobile-first, then tablet and desktop. Tap targets of at least 44px.
- Must NOT look like a generic AI template: no purple gradients, no stock
  card grids, no emoji-heavy sections, no filler copy.
- One accent color per metro line. Light/dark mode. WCAG AA accessibility.

## SEO rules
Unique title/meta per page, clean URLs, semantic HTML, JSON-LD (FAQPage,
BreadcrumbList, TrainStation, Organization), FAQ block on every city and
station page, sitemap.xml, robots.txt, canonical and Open Graph tags.

## Working rules
1. Do ONLY the step requested. Do not modify files outside its scope.
2. Before coding, list the files you will create or change.
3. After finishing, run lint, typecheck and build, and report what to test.
4. If something is ambiguous, ask before building.