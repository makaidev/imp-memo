# IMP-MEMO — Design Spec

**Date:** 2026-06-16
**Status:** Approved for planning
**Source documents:** `impMemo PRD prompt.md`, `QOM_Quick Ontology Memo_grammy.md`, `MEMO TERMINAL UI DESIGN GUIDELINE.md`

---

## 1. Overview

IMP-MEMO is a single-purpose, fully-offline note-taking app for writing **QOM (Quick Ontology Memo)** text and exporting it as structured, ontology-ready data.

- **Not** an AI app, **not** a knowledge-graph viewer. It is an ontology-oriented text input tool.
- **Primary goal:** capture thoughts fast, export structured data.
- Runs entirely client-side in the browser; installable on PC and phone as a PWA.
- No backend, no auth, no cloud, no API dependencies. Works 100% offline.

---

## 2. Tech Stack & Architecture

- **React + TypeScript + Vite + TailwindCSS** (per PRD).
- **IndexedDB** for local persistence (via the small `idb` helper).
- **PWA** via `vite-plugin-pwa` — offline caching + "Add to Home Screen" on phone/PC.
- Output is static files (`dist/`): run locally now, host on any free static host later (Vercel / GitHub Pages / Netlify) with no code change.

### Store-listing readiness (constraint)
The app must remain **static and webview-compatible** so it can be wrapped in the polishing phase:
- **Google Play:** PWA can be wrapped directly (TWA / PWABuilder).
- **Apple App Store:** wrap the same build with **Capacitor** (packages identical web build into native iOS + Android shells, no rewrite).
- Therefore: no server dependency, all storage in IndexedDB, no browser-only APIs that break inside a webview. Capacitor itself is **not** added in the MVP (YAGNI) — only kept unblocked.

---

## 3. QOM Engine (core)

A pure, independently-testable module: **QOM text → structured JSON**, parsed line-by-line per the grammar spec.

### Recognized syntax (from QOM v0.1)

| Symbol | Meaning | Output bucket |
|--------|---------|---------------|
| `@Name` | Entity | `entities` |
| `@@Type` | Type | `types` |
| `key: value` | Property | `properties` |
| `@A --rel--> @B` | Relation (human) | `relations` |
| `~~ @A --rel--> @B` | Relation (AI-inferred) | `relations` (flagged `inferred: true`) |
| `// text` | Free note | `notes` |
| `!! text` | Important | `important` |
| `?? text` | Question | `questions` |
| `:: text` | Decision | `decisions` |
| `> text` | Task | `tasks` (`done: false`) |
| `> > text` | Completed task | `tasks` (`done: true`) |
| `#tag` | Tag | `tags` |

### Rules
- Line-based: each line = one meaning unit.
- **Tolerant:** any unrecognized line becomes a plain `note` rather than an error.
- Human-written vs `~~` AI-inferred relations are kept distinguishable (`inferred` flag).
- Parser output shape:
  ```
  { entities, types, properties, relations, tasks, questions,
    decisions, important, tags, notes }
  ```
- Module is unit-tested (Vitest) and dependency-free, so it can be reused or published separately later.

---

## 4. Data Model

```ts
interface Note {
  id: string;          // uuid
  title: string;       // first non-empty line (or "Untitled")
  body: string;        // raw QOM text — this IS the .qom content
  createdAt: number;
  updatedAt: number;
  pinned: boolean;
  tags: string[];      // derived from #tags in body
}
```

- The **`.qom` file format** is simply `body` saved as a UTF-8 text file with the `.qom` extension. Any editor can open it.
- `title` and `tags` are derived on save; not separately authored.

---

## 5. UI (per Terminal Design Guideline)

"Looks like Windows Terminal, feels like Apple Notes." Dark `#0C0C0C`, monospace, no rounded corners / shadows / gradients.

- **Header (48px, `#111`)** — hamburger, current folder name, search, new note.
- **Sidebar (slide-in; 320px desktop / 85vw mobile)** — notes, pinned, tags, settings. Hidden by default, slides in on hamburger.
- **Note list** — Apple Notes style row (56px): title + modified time + 1-line preview. Active row `#264F78`. **Virtualized** for performance with many notes.
- **Editor** — monospace, bg `#0C0C0C`, blinking bar cursor `#CCCCCC`, padding 24px, line-height 1.8, centered max-width 900px. **Plain `<textarea>`** so Korean IME composition is 100% reliable.
- **Status bar (28px, `#111`)** — total notes, current folder, last-saved time.
- **Export bar (bottom)** — QOM / JSON / Markdown / CSV buttons.

### Colors / Type (reference)
- Text `#CCCCCC` / secondary `#808080` / muted `#666`; accent `#3A96DD`; selection bg `#264F78`; success `#13A10E`, warning `#F9F1A5`, error `#E74856`; borders `#303030` / `#202020`.
- Font: Cascadia Mono → Consolas → JetBrains Mono → monospace; Korean: D2Coding / Pretendard Mono / Galmuri.
- Sizes: sidebar 13 / body 15 / editor 16 / title 24px.
- Animation: sidebar slide 150–200ms, fade/hover 100ms. No bounce/spring/parallax.
- Accessibility: ≥4.5:1 contrast; keyboard nav (Tab / Shift+Tab / Enter / Esc).

### Deferred (not in MVP)
- Live QOM syntax-coloring in the editor — deferred to keep Korean IME typing flawless. Plain textarea now; highlighting is a later enhancement.
- Folder hierarchy beyond a single default folder — minimal in MVP.

---

## 6. Behaviors

- **Auto-save:** debounced (<100ms) write to IndexedDB; status bar shows "saved" + timestamp.
- **Parsing:** runs on a short idle debounce (~150ms), never per-keystroke — keeps typing instant even in very large notes. Used to derive tags/title and feed exports.
- **Search:** instant, in-memory full-text index over title + body; updated incrementally on save.
- **Tag filter:** click a tag to filter the note list.
- **Export:** current note (and "export all") to:
  - **QOM** — raw `body` text, `.qom`.
  - **JSON** — parser output (structured ontology data).
  - **Markdown** — readable rendering of the structured data.
  - **CSV** — flattened rows (e.g., entity/type/property/relation tables).
- **Import:** open a `.qom` file → creates a new note from its text.

---

## 7. Performance Targets

- Comfortably **edit and search 100,000+ characters**, with headroom toward ~300,000 — whether one large note or many notes.
  - Context: 100k Korean chars ≈ ~300 KB; 300k ≈ <1 MB. IndexedDB holds hundreds of MB–GB (≈1000× margin).
- Support **10,000+ notes** (PRD): virtualized list + incremental index.
- Auto-save under 100ms; search feels instant.
- Mitigations: debounced parse/save, incremental search index, list virtualization.

---

## 8. Error Handling

- Parser never throws on bad input — unrecognized lines degrade to plain notes.
- Malformed relation lines (e.g., missing target) → kept as a note, not dropped silently with no trace.
- Import of a non-text / unreadable file → error toast (`#E74856`), no partial state.
- IndexedDB write failure → surfaced in status bar; in-memory state preserved so no data loss on transient errors.

---

## 9. Testing & Deliverables

- **Vitest** unit tests for: the QOM parser (all symbols, tolerant fallback, `~~` flagging) and the four export transforms. These are the must-be-correct logic.
- Light component smoke tests optional.
- **Deliverables:** full source, clean folder structure, README (build / run / deploy / how-to-publish-later), the QOM parser module, example `.qom` notes (incl. the FlyingArms sample from the grammar spec).

---

## 10. Proposed Folder Structure

```
imp-memo/
  index.html
  package.json
  vite.config.ts
  tailwind.config.js
  tsconfig.json
  src/
    main.tsx
    App.tsx
    qom/
      types.ts          # QOM AST / output types
      parser.ts         # text -> structured JSON
      parser.test.ts
    storage/
      db.ts             # IndexedDB CRUD (idb)
    export/
      toQOM.ts  toJSON.ts  toMarkdown.ts  toCSV.ts
      export.test.ts
    import/
      importQom.ts
    search/
      index.ts          # incremental in-memory full-text index
    hooks/
      useNotes.ts  useAutoSave.ts  useSearch.ts
    components/
      Header.tsx  Sidebar.tsx  NoteList.tsx  Editor.tsx
      StatusBar.tsx  ExportBar.tsx  SearchBar.tsx  Toast.tsx
    styles/
      index.css         # Tailwind + theme tokens
    examples/
      flyingarms.qom    # sample notes
  README.md
```

---

## 11. Out of Scope (explicit)

No graph view, dashboards, project-management features, AI features, backend, accounts, or cloud sync. Single-purpose app.
