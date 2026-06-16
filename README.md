# IMP-MEMO

Offline, single-purpose note app for **QOM (Quick Ontology Memo)**. Write
line-based notes and export structured ontology data. No backend, no accounts,
works fully offline. Installable as a PWA on PC and phone.

## QOM syntax

| Symbol | Meaning |
|--------|---------|
| `@Name` | Entity |
| `@@Type` | Type |
| `key: value` | Property |
| `@A --rel--> @B` | Relation |
| `~~ @A --rel--> @B` | AI-inferred relation |
| `// text` | Note |
| `!! text` | Important |
| `?? text` | Question |
| `:: text` | Decision |
| `> text` / `> > text` | Task / done |
| `#tag` | Tag |

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run test     # run unit tests
npm run build    # production build into dist/
npm run preview  # serve the built app
```

## Run locally / on your phone

1. `npm run build` then `npm run preview`.
2. Open the shown URL in a browser. In Chrome/Edge use "Install app" (or, on a
   phone on the same network, open the preview URL and "Add to Home Screen").
   The app then works offline.

## Use on iPhone (installable, offline)

A pure PWA can be installed to the iPhone home screen, but iOS only registers
the offline service worker over **HTTPS** (or `localhost`). So the reliable path is:

1. Deploy the built app to any free HTTPS host (Vercel / Netlify / GitHub Pages).
   `npm run build` produces a static `dist/` — upload that.
2. On the iPhone, open the deployed URL in **Safari**.
3. Tap the **Share** button → **Add to Home Screen**. It launches full-screen
   and works offline after the first load.

Quick LAN preview (same Wi-Fi) for testing the UI only — note iOS will NOT enable
offline/install over plain `http`:
- `npm run preview -- --host`, then open `http://<your-PC-IP>:4173` in Safari.

**Back up your notes.** iOS may clear a web app's local storage (IndexedDB) if the
app is unused for an extended period or under storage pressure. Periodically use the
**Export** buttons (QOM/JSON) to save copies.

## Deploy online (optional, later)

The `dist/` folder is fully static — drag it onto any static host
(Vercel / Netlify / GitHub Pages). No server or config needed.

## Publish to app stores (polishing phase)

The build is webview-compatible, so it can be wrapped without rewrite:
- **Google Play:** PWABuilder / TWA.
- **Apple App Store:** wrap the same build with Capacitor (`@capacitor/core`,
  `@capacitor/ios`, `@capacitor/android`).

## Data & files

Notes are stored locally in your browser (IndexedDB). The `.qom` file format is
just the note's raw text; export/import round-trips it.
