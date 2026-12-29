# InternMatch AI — Frontend

Frontend for the project **"Design and Evaluation of a Machine Learning-Based Internship Recommendation System for Predictive Decision Support"**.

This is a React + Vite single-page application designed to integrate later with a Flask backend, MySQL database, and Scikit-learn recommendation pipeline.

## Tech Stack

- React 18
- Vite 6
- React Router DOM 6
- Axios (API service layer, ready for backend integration)
- Lucide React (icons)
- Plain CSS (custom design system, no heavy UI framework)

## Getting Started

### Option 1 — Open directly without any terminal/server (double-click `index.html`)

A ready-to-run standalone build is included in `dist/`.

- **Double-click `frontend/index.html`** in File Explorer (or `frontend/dist/index.html` directly).
  - `frontend/index.html` automatically opens the standalone build (`dist/index.html`) when opened via `file://`.
  - All CSS is inlined into `dist/index.html` and JavaScript loads from `dist/assets/app.js` (classic script, works offline from `file://` — no CORS/module issues).
  - Routing uses hash URLs (e.g. `index.html#/dashboard`), so refreshing or opening any page directly works without a server.
  - Keep `dist/index.html` and `dist/assets/app.js` together inside the `dist/` folder.

### Option 2 — Run with Vite development server (recommended for editing code)

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default (hot reload enabled; `index.html` does not redirect when served over `http://`).

### Build (regenerates the standalone `dist/`)

```bash
npm run build
npm run preview
```

`npm run build` writes `dist/index.html` + `dist/assets/app.js` so double-clicking `index.html` always opens the latest build.

> Note: Routes use hash URLs (e.g. `http://localhost:5173/#/dashboard` or `index.html#/dashboard`).

## Project Structure

```
frontend/
  src/
    assets/                 # Static assets
    components/
      common/               # Reusable UI (StatCard)
      layout/               # Navbar, Footer, Sidebar, AppLayout, ProtectedRoute
      internships/          # InternshipCard
    context/                # AppContext (demo auth + local state)
    data/                   # Mock internships, recommendations, student profile
    pages/                  # Route pages
      Home/                 # Landing page + NotFound
      Login/                # Login + Forgot password (demo)
      Register/             # Registration (demo)
      Dashboard/            # Student dashboard
      Resume/               # Resume upload & sample extraction preview
      Profile/              # Student profile form
      Internships/          # Browse + filters + details
      Recommendations/      # Ranked recommendations (demo data)
      SavedInternships/     # Saved internships
      Applications/         # Application tracking (demo)
      Settings/             # Preferences & account settings
    services/               # Axios API layer (future Flask integration)
    styles/                 # Global design system
    utils/                  # Formatting helpers
    App.jsx                 # Routes
    main.jsx                # Entry point
```

## Pages / Routes

| Route (after `#`) | Description |
|---|---|
| `/` | Landing page |
| `/login` | Student login (demo auth) |
| `/register` | Student registration (demo auth) |
| `/forgot-password` | Password reset interface (demo) |
| `/dashboard` | Student dashboard |
| `/resume` | Resume upload and extraction preview |
| `/profile` | Student profile management |
| `/internships` | Internship search and filters |
| `/internships/:id` | Internship details |
| `/recommendations` | Recommendation results (demo) |
| `/saved` | Saved internships |
| `/applications` | Application tracker (demo) |
| `/settings` | Settings and preferences |

## Demo Mode Notes (Important)

This frontend is built for future ML/backend integration. The following are **demo-only**:

- **Authentication**: Any valid email + 6+ char password logs in locally. No real auth.
- **Recommendations**: Sample ranked results from `src/data/mockRecommendations.js`. No ML model is called. No scores/accuracy are fabricated.
- **Resume extraction**: File selection/validation works; extracted fields shown are clearly labeled sample data (not parsed from the uploaded file).
- **Application tracking**: Personal tracking only; does not submit to external companies.
- **Data persistence**: Stored in browser `localStorage` (demo).

## Backend Integration (Planned)

The API layer is in `src/services/` with a central Axios client (`api.js`). Configure the backend URL via:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Planned endpoints (contracts, not implemented by this frontend):
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET/PUT /api/student/profile`
- `POST /api/resume/upload`, `GET /api/resume/extracted-details`
- `GET /api/internships`, `GET /api/internships/:id`
- `POST /api/recommendations`, `GET /api/recommendations`
- `GET/POST/DELETE /api/saved-internships`
- `GET /api/applications`

## Responsible / Data Constraints

- No fake ML predictions or accuracy/precision/recall/F1 claims.
- Missing internship fields are shown as "Not specified/disclosed" (never invented).
- Sample/demo data is clearly labeled in the UI.
- Indian and US datasets are not mixed (frontend uses sample Indian-style demo listings only).
- No unapproved resume datasets or scraping.

## License

Academic project (final-year B.Tech CSE).
