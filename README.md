# purplelineco.com: Purple Line Consent (coming soon)

The coming-soon / early-access page for **Purple Line Consent**, the tattoo consent
kiosk from Purple Line Co. Built with Next.js (App Router) and plain CSS Modules.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Node 18.18+ (Node 20 or 22 recommended).

## Project structure

```
app/
  layout.js            Fonts (Inter), page title, social preview metadata
  page.js              Puts the sections in order
  globals.css          Brand tokens (colors, radii), buttons, base styles
components/
  Header.jsx           Logo + "Get early access"
  Hero.jsx             Headline, pitch, "Get early access" button
  Features.jsx         The three selling points
  EarlyAccess.jsx      Waitlist form (email, shop, artists) with validation + success state
  Footer.jsx           Logo, email
  Logo.jsx             Two-hands logo as inline SVG, colored by brand tokens
  icons.jsx            Inline Lucide-style SVG icons
  KioskDemo/
    KioskDemo.jsx      "Try it yourself" button, and which layout to show (iPad or compact)
    Kiosk.jsx          The click-through check-in: every screen, its copy and its state (saves nothing)
    Kiosk.module.css   Kiosk screen styles, drawn at a fixed size and scaled to fit
    IdShelf.jsx        The Lilitab ID Scan Shelf drawn beside the iPad
public/                Put logo.svg, favicon, og-image.png here
```

## Before launch: TODO

- [x] **Logo**: `components/Logo.jsx` (header + footer). Brand-purple copy in `public/logo.svg`.
- [x] **Waitlist form**: live on purplelineco.com via Formspree. `NEXT_PUBLIC_WAITLIST_ENDPOINT` is set in the host's
      project settings. Locally it's optional (copy `.env.example` to `.env.local`). Without it, signups aren't sent:
      the dev server fakes the success state, and a production build shows an error asking people to try again or email.
- [ ] **Founding-shop offer**: replace "a special launch rate" in `components/EarlyAccess.jsx` with the real offer.
- [ ] **Instagram**: add a link in `components/Footer.jsx` once the handle exists (removed for now).
- [x] **Favicon**: `app/icon.svg` + `app/apple-icon.png` (white logo on brand purple).
- [x] **Social image**: `app/opengraph-image.png` (1200×630; Next picks it up automatically). Alt text is in `app/opengraph-image.alt.txt`.
- [ ] **Email**: set up the hello@purplelineco.com mailbox, then point the `mailto:` links in `Footer.jsx` and `EarlyAccess.jsx` at it (they go to a personal Gmail for now).

## Deploy

1. Push to GitHub.
2. Import the repo in Vercel (or Netlify). No extra config needed.
3. Add `NEXT_PUBLIC_WAITLIST_ENDPOINT` in the project's environment variables.
4. Point purplelineco.com at it in the domain settings. Redirect tattooconsentform.com
   (and tattoorelease.com) to purplelineco.com with a permanent (301) redirect.
