# MCL Tech — portfolio

A responsive Vite + React portfolio with a custom dark visual identity, a floating 3D-style emblem, pointer-controlled card tilts, project categories and case-study dialogs. The visual effects are CSS-based (no WebGL or Three.js required), with reduced-motion support.

## Run locally

Install Node.js 18+ (Node 20+ recommended). In the extracted `mcl-tech` folder, open a terminal:

```bash
npm install
npm run dev
```

Open the local address printed by Vite (typically http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

Deploy the generated `dist` directory to your static hosting provider. Vite is configured with a relative base path.

## Customize

- `src/projects.js`: edit project titles, descriptions, categories, features, status, contact details and real project URLs. Add screenshot files to `public/` and set each `image` property to its relative URL (e.g. `./estate-screenshot.webp`). Add your actual email and GitHub URL to `site` as needed. The footer contains X, TikTok, Instagram, Facebook, WhatsApp and LinkedIn icons. WhatsApp links to `https://wa.me/256703974176` (Uganda: 0703974176). Set the remaining `x`, `tiktok`, `instagram`, `facebook` and `linkedin` properties in `site` to your full public profile URLs to activate them; until then, they are visible but not clickable.
- `src/App.jsx`: edit the hero text, biography, preview components, section layout and contact dialog.
- `src/styles.css`: design tokens, responsive layout, motion and mockup styles.
- `public/mcl-emblem.webp` and `public/mcl-icon.webp`: optimized versions of the approved MCL logo.

The collection includes nine projects: the three original editable showcases (Estate Management, Zeno Chat and Buhungiro Agro), and six publicly linked projects (FortEscape / PearlTrails, Kryptr, TradeVault, TradePulse, Kijura SACCO and HomeHub). Each linked project has an original themed cover and a direct Visit website link; the covers are portfolio artwork, not real screenshots. Descriptions reflect the project purpose supplied by the owner and the public page titles, not a verified feature audit. The original three entries still have no public URL. The Start a project dialog requires the visitor's name, email, project type and project details. Contact Us opens a new WhatsApp tab/app with a formatted, URL-encoded enquiry addressed to 0703974176 (+256 703 974 176). The visitor reviews the prefilled message and taps Send in WhatsApp. The website does not send automatically or store form data on a backend. Copy brief remains available as an alternative; a configured email also enables an optional email link. Update `site.whatsapp` in `src/projects.js` to change the destination for both the footer and form.

No external fonts, external images, paid services or API keys are required. Installation requires access to npm. The source files are intended to be run using Vite rather than opened directly from the filesystem.
