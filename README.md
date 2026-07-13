# QLine — Modern Clinic Queue Management

QLine is a premium, healthcare-friendly queue management platform that lets patients join a virtual queue remotely, track their real-time position, and arrive at the clinic exactly when it's their turn.

## Features

- **Virtual Queuing** — Patients join via QR code or link. No app downloads required.
- **Real-time Tracking** — Live position updates and estimated wait times.
- **Dashboard** — Clinic staff can manage the queue, call patients, and view analytics.
- **SMS / Email Notifications** — Alert patients when they're next in line.
- **HIPAA-Ready Architecture** — Designed with patient privacy in mind.

## Tech Stack

- **Frontend**: React 19, React Router 7, Recharts
- **Build Tool**: Vite 8 with Rollup code splitting
- **Styling**: Vanilla CSS with custom design tokens
- **Deployment**: Vercel (SPA rewrites configured)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

## Build for Production

```bash
npm run build
npm run preview
```

## Routes

| Route | Description |
|---|---|
| `/` | Landing page |
| `/join` | Patient join queue form |
| `/queue/:token` | Patient real-time queue tracker |
| `/dashboard` | Clinic overview & queue management |
| `/dashboard/analytics` | Queue analytics & charts |
| `/dashboard/settings` | Clinic settings |

## Deployment

A `vercel.json` is included that configures SPA rewrites so all routes are handled by `index.html`.

---

© 2025 QLine. All rights reserved.
