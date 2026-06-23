# Salama — A Safer Nairobi, Driven by Community

Salama is an independent civic technology platform that connects Nairobi citizens with their ward officers through transparent, real-time incident reporting and public accountability.

## Overview

Citizens submit geo-tagged reports of public safety issues — potholes, flooding, broken streetlights, crime — which are automatically routed to the correct ward officer based on GPS coordinates matched against all 85 Nairobi ward boundaries. Resolution rates are tracked publicly, creating political pressure for timely response.

**Core principles:**
- Anonymous by default — phone numbers are bcrypt-hashed before storage; ward officers only see "Verified Community Member"
- Ward-accurate routing — reports land in the correct queue in under 60 seconds
- Public accountability — resolution rates and response times are published openly
- Community-first — upvotes surface the most urgent reports

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + inline styles |
| Icons | Phosphor Icons |
| Map | Leaflet.js (Google Maps tiles) |
| Fonts | Space Grotesk (headings) · DM Sans (body) |
| Animation | Framer Motion + CSS keyframes |

## Routes

| Path | Description |
|---|---|
| `/` | Home — hero map, live incident feed, how it works |
| `/map` | Full-screen interactive Nairobi incident map with sidebar |
| `/report` | 4-step report wizard (category → location → details → verify) |
| `/reports/[id]` | Individual incident detail with resolution timeline |
| `/stats` | Public safety dashboard — KPIs, ward leaderboard, open data |
| `/alerts` | Active safety alerts and advisories by ward |
| `/about` | Mission, design pillars, impact numbers |
| `/auth` | Phone-based authentication (OTP) |
| `/privacy` | Privacy policy and data handling |
| `/terms` | Terms of use |
| `/admin` | Admin dashboard (protected) |
| `/gov` | Government portal (protected) |

## Project Structure

```
salama/
├── app/
│   ├── (main)/           # Pages with Navbar + Footer
│   │   ├── page.tsx      # Home
│   │   ├── about/
│   │   ├── alerts/
│   │   ├── auth/
│   │   ├── privacy/
│   │   ├── report/
│   │   ├── reports/[id]/
│   │   ├── stats/
│   │   └── terms/
│   ├── (map)/            # Full-screen map (Navbar only, no footer)
│   │   └── map/
│   ├── admin/
│   ├── gov/
│   ├── globals.css
│   ├── icon.svg
│   └── layout.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── map/
│   │   └── MiniMap.tsx
│   └── sections/
│       ├── CategorySection.tsx
│       ├── HeroMap.tsx
│       ├── HowItWorksSection.tsx
│       ├── IncidentsSection.tsx
│       └── ReportCTASection.tsx
├── lib/
│   ├── data.ts           # Mock incidents, wards, categories
│   └── utils.ts          # Badge helpers, severity colors
└── public/
    └── images/           # Locally served photos (no external CDN)
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # Production build
npm run lint    # ESLint
```

## Images

All images are stored locally in `public/images/` and served from localhost — no external CDN dependencies. Topics are matched to their incident category (flood, pothole, CCTV cameras, etc.) and sourced from Wikimedia Commons under open licences.

## Notes

- This is a **prototype / demo** — there is no backend, database, or live API. All data is defined in `lib/data.ts`.
- The phone OTP flow is simulated; no SMS is actually sent.
- Ward routing uses hardcoded coordinates. Production would use a GeoJSON boundary file for all 85 wards.
- `@phosphor-icons/react` uses React Context internally and requires `'use client'` on any page that imports it.
- Next.js 15 `params` in dynamic routes is a `Promise` — unwrap with `React.use(params)`, not direct property access.

## Licence

MIT — built as a civic technology demonstration. Not affiliated with Nairobi City County or the Government of Kenya.
