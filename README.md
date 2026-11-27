# Gayatri Vidya Parishad Alumni Site (Unified High-Performance Edition)

A unified full-stack web application recreating the entire Gayatri Vidya Parishad & Gayatri Grads Association web portal inside a single folder without separate frontend/backend directories.

---

## ⚡ Key Architectural Highlights

1. **Single Folder Architecture**:
   - Express server (`server.js`), API routes (`server/api.js`), MongoDB models (`server/models.js`), and React JSX frontend (`src/*`) coexist in the single `alumni_site` project root.
2. **Lightning Fast & Compact**:
   - **Vite 6** bundler with automated Rollup manual chunking (Vendor chunk 313kB gzip 96kB, App chunk 470kB gzip 66kB).
   - **Tailwind CSS 3** with custom theme tokens matching Gayatri Grads identity (`#0a192f`, `#091528`, `#0284c7`, `#d4af37`, `#9a4a31`).
   - High-performance Mongoose pooling (`minPoolSize: 5`, `maxPoolSize: 20`) with `.lean()` queries, projections, and compound indexes.
3. **Exact UI Design & Page Fidelity**:
   - `AppLayout`: Sticky `MainHeader` on top, expandable `UnifiedSidebar` on the left, right main content area, and `.gvp-footer` with sheen animation and Google Maps embed below.
   - All 119 public image assets, logos, and invitations served with HTTP cache headers.
   - 24 complete pages covering all original routes.

---

## 📂 Page Directory

| Route Hash | Page Component | Description |
|---|---|---|
| `#home` | `HomePage.jsx` | Hero banner, GVPIHLR stamp, `HomeCarousel`, Vision & Mission |
| `#about-overview` | `AboutPage.jsx` | Overview, college profile & mission |
| `#about-messages` | `AboutPage.jsx` | Messages from GVP Chief Patrons |
| `#about-governing` | `AboutPage.jsx` | Governing body leadership roster |
| `#about-heritage` | `AboutPage.jsx` | GVP Heritage Center & Ramayana Parayanam PDF download |
| `#alumni-corner` | `AlumniCornerPage.jsx` | Community hub, engagement pillars |
| `#alumni-connect` | `AlumniConnectPage.jsx` | Direct interaction platform card |
| `#alumni-registration` | `AlumniRegistrationPage.jsx` | Membership categories & pricing (UG/PG, Annual, Life) |
| `#alumni-chapters` | `AlumniChaptersPage.jsx` | Hyderabad & Bangalore meets, start chapter form |
| `#alumni-stories` | `StoriesPage.jsx` | Alumni achievements & entrepreneur spotlights |
| `#alumni-gallery` | `GalleryPage.jsx` | Photo categories & interactive preview modal |
| `#alumni-messages` | `AlumniMessagesPage.jsx` | Under construction notice with animated badge |
| `#alumni-news` | `AlumniNewsPage.jsx` | Campus circulars & news bulletin |
| `#alumni-stack` | `AlumniStackPage.jsx` | Directory search with batch/branch/company filters |
| `#alumni-profile` | `ProfilePage.jsx` | Multi-step personal, academic & career profile form |
| `#events` | `EventsPage.jsx` | All events with RSVP system |
| `#upcoming-events` | `UpcomingEventsPage.jsx` | Upcoming events calendar & RSVP modal |
| `#previous-events` | `PreviousEventsPage.jsx` | Past reunions, photos, and meetups |
| `#events-sponsors` | `EventsSponsorsPage.jsx` | Corporate sponsors & sponsorship inquiry |
| `#giving-back` | `GivingBackPage.jsx` | UPI QR Code (`/images/Qr.webp`), bank details, receipt mailto |
| `#corporate-connect` | `CorporatePage.jsx` | Entrepreneur spotlight cards with gradients |
| `#careers` | `CareersPage.jsx` | Tech, AI, Core & Entrepreneurship paths |
| `#notices` | `NoticesPage.jsx` | Exam alerts, circulars, and announcements |
| `#contact-us` | `ContactPage.jsx` | Secretariat inquiry form & Rushikonda office address |
| `#dashboard` | `AdminPage.jsx` | Full administrative control console & metrics |
| `#user-dashboard` | `UserDashboardPage.jsx` | Alumni user portal, stats, and registration badge |
| `#login-selection` | `LoginSelectionPage.jsx` | Fullscreen portal selector (Alumni vs Administration) |
| `#user-login` | `UserLoginPage.jsx` | Alumni Sign In / Register account with burgundy theme |
| `#admin-login` | `AdminLoginPage.jsx` | Institutional administration gateway |

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start in Development Mode (API Server + Vite Live Reload)
```bash
npm run dev
```
- Frontend: `http://localhost:3000`
- API & Static Assets: `http://localhost:5000`

### 3. Build & Run Production Mode
```bash
npm run build
npm start
```
- Unified Production App: `http://localhost:5000`

### Deploy to Vercel

Vercel serves the Vite build from `dist` and routes `/api/*` requests through the Express serverless function in `api/[...path].js`. Configure `MONGO_URI` and `JWT_SECRET` in the Vercel project's environment variables before deploying; the alumni login dropdowns require the MongoDB database to be reachable.
