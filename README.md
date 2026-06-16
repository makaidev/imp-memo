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
