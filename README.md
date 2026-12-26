# RaktSetu

**"Every Drop Connects. Every Connection Saves."**

RaktSetu is an India-focused Community Blood Donor and Emergency Volunteer Network built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Leaflet, Recharts, and i18next.

## Features

- Futuristic dark-mode UI with floating blood-cell-inspired visuals & ECG pulse accents
- Full-page interactive sections: Home, Find Blood, Become a Donor, Emergency Help Center (`112` / `108` access), Emergency Volunteers, Hospitals & Blood Banks, Community, About Us, FAQ & Support, Auth/Profile (DPDP consent controls), and Admin Analytics Dashboard
- **13 Indian languages** including **Urdu RTL** layout (`dir="rtl"`)
- Interactive **Leaflet + OpenStreetMap** facility and donor-area maps
- Installable **PWA** (manifest, service worker, offline fallback page)
- Backend-ready **Supabase PostgreSQL schema** with RLS policies (`supabase/schema.sql`) and clean service layer (`src/services/raktsetuService.ts`)

> **Demo Mode Notice:** When Supabase environment variables (`.env`) are omitted, the app runs in local **Demo Mode** with sample data persisted in `localStorage`. Never treat sample records as live blood stock or verified medical availability.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deployment

Includes SPA route rewrite configs for both **Vercel** (`vercel.json`) and **Netlify** (`public/_redirects`).
