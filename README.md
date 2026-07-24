# Merciful Global Prayer Ministry — Website

Branding website for **Merciful Global Prayer Ministry** (Sanctuary of Answered
Prayer), Iju Ishaga, Lagos, Nigeria. Built with Next.js (App Router) and
Tailwind CSS.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Updating church details

All church information lives in one file: [`lib/site.ts`](lib/site.ts).
Edit it and every page updates automatically. Remaining `TODO`s:

- **Service times** — the weekly/monthly activities are in, but no start
  times yet.
- **Sunday service** — name and time need confirmation with the church.
- **Email** — currently `mercifulsteohen55@gmail.com` as provided; confirm
  the spelling ("steohen" vs "stephen").

## Images

Images in use (all in `public/` unless noted):

- `logo.png` — church crest, background made transparent (navbar, hero,
  footer). `app/icon.png` is the favicon cut from it.
- `founder.jpg` — founder page and home page card.
- `ministry-1.jpg`, `ministry-2.jpg`, `youth.jpg` — photo sections.

The original `Pasted image*.png` uploads are still in `public/` and are not
referenced — they can be deleted to slim down deploys.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, salvation message, service times, founder preview |
| `/about` | Story, mission, what we believe |
| `/founder` | Dr. Bishop Stephen Ogundileyele |
| `/contact` | Address, Google Map, contact details, prayer requests |
