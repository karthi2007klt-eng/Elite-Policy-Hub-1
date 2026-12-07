# Elite Policy Hub — React

A React (Vite + React Router) conversion of the original static HTML/CSS/JS
"Elite Policy Hub" insurance website.

## Pages
- Home (`/`)
- About (`/about`)
- Services (`/services`)
- Claims (`/claims`)
- Contact (`/contact`)
- FAQ (`/faq`)
- Privacy (`/privacy`)
- Terms (`/terms`)
- Track Policy (`/policy-lookup`) — public lookup tool, see below

### Account area (after login)
- Dashboard (`/dashboard`)
- My Policies (`/dashboard/policies`)
- Claim History (`/dashboard/claims`)
- Profile (`/dashboard/profile`)

## Features (ported from the original site)
- Shared responsive navbar with mobile hamburger menu
- Dark mode toggle, persisted to `localStorage`
- Login modal (demo only)
- Hero image slider with autoplay, dots, and prev/next controls
- Animated statistics counters (IntersectionObserver-based)
- Claims form with file selection + validation + success message
- Contact form with live character counter + validation + success message
- FAQ accordion
- Scroll-to-top button
- Mock login (any email/password ≥6 chars works). Once logged in, the navbar
  switches to an account link + Logout, and a protected `/dashboard` area
  unlocks with:
  - **Dashboard** — summary cards (active policies, pending/resolved claims, member since) + quick actions
  - **My Policies** — table of mock policies
  - **Claim History** — table of claims; filing a claim on the public Claims
    page while logged in adds a new "Pending" entry here automatically
  - **Profile** — edit name/email/phone
  - All account data is mocked and persisted to `localStorage` (no real backend)
- **Track Policy** (`/policy-lookup`) — public tool, no login required. Enter a
  policy number to see monthly premium, total amount paid, sum insured,
  amount already claimed, and how much can still be claimed. Backed by a
  small mock dataset in `src/data/policyLookupData.js` — sample numbers:
  `POL-100234`, `POL-100587`, `POL-100912`, `POL-200145`, `POL-200378`, `POL-200556`

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  assets/images/      Images copied from the original site
  components/         Shared UI: Navbar, Footer, LoginModal, ScrollTop,
                       Layout, HeroSlider, Counter
  context/             ThemeContext (dark mode), AuthContext (mock auth + account data)
  pages/               One component per public route
  pages/account/        Dashboard, My Policies, Claim History, Profile
  styles/              Original CSS files, imported via styles/main.css
  App.jsx              Route definitions
  main.jsx             App entry point
```
