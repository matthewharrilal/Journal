# RETRO JOURNAL: COMPLETE PROJECT ANALYSIS

This document provides a comprehensive, end-to-end analysis and reference for the Retro Journal application. It is structured into 30 sections covering vision, architecture, design system, animation systems, features, configurations, performance, testing, deployment, roadmap, and more. It is intended to serve as onboarding, a technical specification, a maintenance manual, and a user-facing reference foundation.

Contents:
- Section 1: Project Overview & Vision
- Section 2: Complete File System Mapping
- Section 3: Design System & Aesthetics
- Section 4: Animation Systems – Deep Dive
- Section 5: Core Features & Functionality
- Section 6: Technical Architecture
- Section 7: Dependencies & Packages
- Section 8: Configuration Files – Deep Dive
- Section 9: Performance & Optimization
- Section 10: Accessibility & Usability
- Section 11: Data Model & Persistence
- Section 12: Error Handling & Debugging
- Section 13: Known Issues & Limitations
- Section 14: Roadmap & Future Plans
- Section 15: Design References & Inspiration
- Section 16: Testing & Quality Assurance
- Section 17: Deployment & Distribution
- Section 18: Development Environment
- Section 19: Code Style & Conventions
- Section 20: Security Considerations
- Section 21: Analytics & Metrics
- Section 22: Documentation Locations
- Section 23: Community & Contribution
- Section 24: Performance Benchmarks
- Section 25: Edge Cases & Special Scenarios
- Section 26: Localization & Internationalization
- Section 27: Plugin/Extension System
- Section 28: Comparative Analysis
- Section 29: User Feedback & Iteration
- Section 30: Final Summary & Conclusions

---

## 1) Project Overview & Vision

Project Name: Retro Journal (v1.0.0)
Tagline: A retro-styled, local‑first personal journal with authentic terminal and early‑PC vibes.
Mission: Provide a private, distraction‑free, nostalgic journaling experience that feels like writing on a beloved, quirky retro computer—alive with gentle ambience and pixel‑art personality.

Audience & Use Cases:
- Writers who value privacy and local‑first data ownership
- Creators who enjoy retro aesthetics, CRT/terminal styling, and DOS-era UI motifs
- Users who want full‑text search, tagging, and export/backup in an offline desktop app

Unique Value Proposition:
- Authentic CGA/VGA palette, terminal fonts, DOS window chrome, and CRT effects
- Local‑first SQLite + FTS5 search with robust performance
- Ambient “living” UI (time-of-day, creatures, environmental effects) that’s non-intrusive
- Clean/Hexagonal architecture for maintainability and testability

Core Vision & Philosophy:
- Nostalgia with purpose: evoke late 80s–early 90s computing, but keep modern reliability
- “Divine randomness”: lightweight, TempleOS-inspired spontaneity that never blocks or distracts
- Local‑first and privacy: users own their data; no cloud required
- Performance-first animations: GPU-friendly, transform/opacity; requestAnimationFrame where needed
- Maintainable domain-centric design: domain entities are pure; infrastructure is replaceable

Why Retro Aesthetic:
- The retro vibe frames journaling as an intimate, personal act, like booting a private terminal
- Visual joy (ASCII art, simple sprites, classic colors) without modern over-stimulation

Inspirations:
- TempleOS (Terry A. Davis), DOS/BBS, early web/GeoCities, RuneScape UI ambience, classic DOS screensavers

User Experience Goals:
- Feel calm, private, and “yours”—a living desk companion
- Add subtle delight via ambient effects that never interrupt flow
- Enable fast writing with minimal ceremony, classic keyboard ergonomics

Technical Philosophy:
- Electron for cross-platform desktop, offline-first, native‑like packaging
- React + TypeScript + Zustand for straightforward, typed UI state
- SQLite/better-sqlite3 for durable, indexed local storage and FTS5 search
- Hexagonal/Clean Architecture to keep domain logic testable and portable

---

## 2) Complete File System Mapping

Root highlights:
- package.json: metadata, scripts, deps (Electron 32, React 18), Electron Builder
- electron.vite.config.ts: build targets (main/preload/renderer), path aliases
- electron-builder.yml: product metadata and platform targets (mac/win/linux)
- tsconfig.json: strict TS, paths to layers (@main, @domain, @application, @infrastructure, @)
- README.md: overview, features, stack, scripts
- AMBIENT_ANIMATION_SYSTEM.md: design notes for ambient system

Source tree:
- src/main: Electron main process; window creation; lifecycle; IPC; menu; updater
- src/preload: contextBridge exposure (`window.api` and `window.electron`)
- src/renderer: React app (App, components, ambient, stores, styles, utils)
- src/domain: Entities (JournalEntry, Tag, Attachment) and value objects (EntryId, Content, TagName)
- src/application: Use-cases and ports (repositories/services); clean architecture core
- src/infrastructure: Database (SQLite + migrations), repositories, services (FTS5, backup, export)

Inter-layer communication:
- Renderer -> Preload (`window.api.*`) -> IPC handlers (main) -> Application use-cases -> Infra impls
- Domain remains pure and imported by application/infra

Main Files Mapped:
- Main: `src/main/index.ts`, `menu.ts`, `ipc-handlers.ts`, `auto-updater.ts`
- Preload: `src/preload/index.ts`, `index.d.ts`
- Renderer entry: `src/renderer/index.html`, `src/renderer/main.tsx`, `src/renderer/src/App.tsx`
- Renderer stores: `src/renderer/src/store/useEntryStore.ts`, `useUIStore.ts`, `useSearchStore.ts`
- Renderer styles: `src/renderer/src/globals.css`, `styles/design-system.css`, `styles/ambient-animations.css`
- Ambient system: `components/ambient/**` (Advanced manager, creatures, environmental, systems, screensavers, web-elements, interactive, debug)
- Domain: `src/domain/entities/*`, `src/domain/value-objects/*`
- Application: ports and use-cases under `src/application/**`
- Infrastructure: SQLite manager + migrations; repository and services

---

## 3) Design System & Aesthetics

Colors:
- Full CGA/VGA 16-color palette defined in Tailwind (`tailwind.config.js`) and CSS variables (`design-system.css`): black, blue, green, cyan, red, magenta, brown, light gray, dark gray, light blue, light green, light cyan, light red, light magenta, yellow, white
- Additional accents: phosphor green (#33FF33), amber-monitor (#FFB000), paper-white (#F0F0E0)

Typography:
- Primary: VT323 (terminal) via Google Fonts
- Secondary/Heading: Press Start 2P for titles
- System/terminal stacks provided in CSS variables: `--font-system`, `--font-terminal`, `--font-heading`

Global Styling:
- Pixel-perfect rendering via image-rendering and disabled font smoothing
- CRT effects (scanlines, flicker), selection colors, scrollbar styling, DOS-style borders
- Editor prose overrides in `globals.css` for Tiptap `.ProseMirror` (terminal green text, headings with retro colors)

Animations:
- Core keyframes (blink, scanline, phosphor glow, boot sequence, ascii spinner, pulse, fade/slide variants) are defined across `design-system.css` and `ambient-animations.css`
- All ambient systems rely on transform/opacity + rAF loops for performance

Component Patterns:
- DOS window chrome: inset/outset borders, title bar with window controls
- Buttons: heavy borders, pressed inset effect; intentional lack of modern transitions
- Terminal Aesthetic: phosphor green text, monospace font, blinking cursors, ASCII boxes

---

## 4) Animation Systems – Deep Dive

Two layers:
1) Original simple ambient: TempleOsSprites, ASCIIMarginArt, CursorTrail, IdleAnimations, CornerActivityIndicator, RetroNotifications, DebugOverlay
2) Advanced ambient manager: Orchestrates systems (time, weather, mood), creatures, environmental effects, and optional screensavers/web/interactive layers

AdvancedAmbientManager:
- Tracks idle time and performance mode; toggles debug via Ctrl+Shift+D
- Composes systems in a render-prop chain: TimeOfDayManager -> WeatherSystem -> MoodDetector
- Mounts creature manager and environmental effects based on derived context
- Provides optional screensavers (currently disabled), early-web elements, interactive elements, and milestone overlays

Systems:
- TimeOfDayManager: Computes morning/afternoon/evening/night; applies tint overlay; exposes config
- WeatherSystem: Stochastic transitions among clear/cloudy/rainy/snowy/stormy; optional sound flags; background tints
- MoodDetector: Keyword-based mood classification of current text; returns mood & display config

Creatures:
- `creatures-library.ts`: >30 pixel creatures with ASCII frames, speeds, behaviors, spawn chance, rarity, sizes, time-of-day preferences
- Behaviors include: walk-across-top/bottom, walk-pause-walk, wander, fly, shamble, bounce-around, peek-from-edge, float, majestic flight, patrol, etc.
- `CreatureManager.tsx`: filters by time-of-day, spawns with rarity and instance limits, positions spawn points based on behavior, manages lifecycle & cleanup
- `PixelCreature.tsx`: frame animation via intervals; position updates per behavior using delta time; GPU-friendly transforms; scalable sizes with glow

Environmental Effects:
- FlameEffect: ASCII flame frames, size/intensity variations, position presets
- RainEffect: Particle drops with spawn rate and gravity; rAF loop; removal off-screen
- SnowEffect: Particles with drift, rotation, variable opacity/size
- SmokeEffect: Puff particles rising/fading, lifecycle and character transitions
- LightningEffect: Random rare strikes, screen flash overlay, SVG polyline bolts
- TwinkleStars: Night-only starfield with twinkle sine phase

Screensavers (optional):
- Starfield: Depth-based parallax with perspective
- MazeGenerator: Backtracking algorithm, stepwise draw
- Pipes: Box-drawing growth with random turns and despawn on edges
- FlyingToasters: Toasters traverse, randomly “pop” toast sprites

Web Elements:
- UnderConstruction: Probabilistic appearance, animated frame text
- VisitorCounter: Animated count increments with styling variants
- FlameDivider: Scrolling flame ribbon for “excited” moods
- SpinningIcon: Spawns rotating ASCII icons with lifespan

Interactive:
- EdgeCritters: Peek from edges, cursor-aware hiding, timed peeking
- IdleInteractions: Triggered sequences at idle thresholds (cat walks/sleeps, wizard sparkles, creatures parade, screen-saver mode banner)

Original Simple Ambient (classic layer):
- TempleOsSprites: Random geometry sprites with lifetimes and rotation
- ASCIIMarginArt: Rotating ASCII art blocks with fade transitions
- CursorTrail: Keypress-driven sparkles near editor cursor
- CornerActivityIndicator: HDD/NET LEDs with random + simulated triggers
- RetroNotifications: Achievement/milestone/easter-egg overlays, auto dismiss
- DebugOverlay: Ctrl+Shift+D to toggle; FPS, test actions placeholders

Performance Notes:
- Effects isolated; z-index layering; will-change used in CSS
- Most animations rely on rAF or transform/opacity independent of layout
- Idle-driven throttling in the advanced manager to scale down

---

## 5) Core Features & Functionality

Journal Entry Lifecycle:
- Creation: `CreateEntryUseCase` constructs `JournalEntry` with defaults (title, content, mood/weather optional); repository persists; returns saved entity
- Editing: Editor auto-saves after inactivity; `UpdateEntryUseCase` updates content/title/mood/weather/favorite and version/timestamps
- Deletion: `DeleteEntryUseCase` soft-deletes via repository update
- Retrieval: `GetEntryUseCase` by id; `ListEntriesUseCase` with ordering/limits, favorites-only and deleted filters

Editor:
- Tiptap with StarterKit, Markdown, Placeholder, CharacterCount, Typography
- Terminal-themed `.ProseMirror` styling for retro look
- Auto-save: debounced by 2s in onUpdate; word/char counts displayed

Storage:
- better-sqlite3; WAL mode; tuned pragmas
- Schema (001): entries (rich metadata), tags, entry_tags, attachments, settings
- FTS5 (002): virtual table `entries_fts`, triggers to sync on insert/update/delete and tag updates

Search:
- `FTS5SearchService`: phrase/prefix support, sanitized queries; returns id, syncId, title, snippet, rank, createdAt
- Renderer `useSearchStore`: query state, async search with result/error handling

Display:
- Sidebar: navigator with ASCII header, create button, list with stats and selection highlight
- EditorContainer: terminal header, entry panel (title input, favorite toggle), metadata bar, editor region with CRT overlay and line numbers, status bar with autosave indicator
- TitleBar: custom window chrome with IPC window actions and dotted-underlined menus

---

## 6) Technical Architecture

Electron:
- Main process: creates frameless window, contextIsolation on, nodeIntegration off, CSP enforced by renderer; HMR in dev; opens external links in browser
- IPC: `ipcMain.handle` routes to use-cases (create/update/get/list/delete/count/search)
- Lifecycle: DB init on ready; graceful close; auto-updater checks hourly
- Menu: OS roles + placeholders for renderer actions

Preload:
- Exposes `window.api` for entry/search operations and window controls via contextBridge
- Type declarations in `index.d.ts`

React App:
- Root `App.tsx`: boot sequence, layout with `TitleBar`, `Sidebar`, `EditorContainer`, `StatusBar`, ambient layer
- State: Zustand stores for entries, UI preferences, and search; direct calling of `window.api`

Clean Architecture:
- Domain entities are pure, validated, and serializable
- Application layer exposes use-cases and ports
- Infrastructure implements ports (SQLite repo, FTS5 search, file backup, markdown export)

Build System:
- Electron Vite: aliased paths, externalized native deps, renderer PostCSS/Tailwind setup
- Electron Builder: multi-platform targets (mac dmg arm64+x64, win nsis x64, linux AppImage)

---

## 7) Dependencies & Packages

Production:
- electron: shell/container runtime
- react/react-dom: UI rendering
- zustand: simple store with minimal boilerplate
- better-sqlite3: synchronous, fast embedded DB
- drizzle-orm: optional typed query layer (infra planning)
- electron-updater, electron-log: updates + logging
- tiptap packages: editor stack
- tsparticles (react/all): optional particle effects (available for future visuals)
- date-fns: date utilities
- uuid: syncId generation in domain

Development:
- electron-vite + vite: dev tooling and bundling
- electron-builder: packaging
- typescript + @types/*: typing
- eslint + prettier + @typescript-eslint: code quality
- vitest + playwright: unit/E2E testing
- tailwindcss + postcss + autoprefixer: styling toolchain

Licenses: MIT for project; dependencies follow their respective licenses (common OSS licenses).

---

## 8) Configuration Files – Deep Dive

package.json:
- name/version/description, main points to built `out/main/index.js`
- scripts: dev/build/preview/typecheck/lint/format/test/e2e/package targets via electron-builder
- strict TS via `tsconfig.json`; tooling pinned to modern versions

tsconfig.json:
- target ES2022, jsx react-jsx, bundler resolution, strict mode, noEmit
- paths: `@/*` renderer, `@main/*`, `@domain/*`, `@application/*`, `@infrastructure/*`

electron.vite.config.ts:
- main: externalizes native deps (better-sqlite3), aliases to src subtrees
- renderer: root set to `src/renderer`, react plugin, PostCSS pipeline, outDir `out/renderer`

electron-builder.yml:
- app id `com.yourname.retro-journal`, productName Retro Journal
- asarUnpack for resources, excludes source files, builds dmg/nsis/AppImage
- publish to GitHub owner/repo placeholders

tailwind.config.js:
- content globs restricted to renderer
- theme.extend: full CGA palette, fonts, slide/pulse animations, keyframes

postcss.config.js:
- tailwindcss + autoprefixer

README.md:
- Clean Architecture description, local-first DB/FTS5, scripts, roadmap checklist

---

## 9) Performance & Optimization

Rendering:
- Zustand slices keep re-renders bounded; editor updates debounce autosave
- Ambient layers rely on position:fixed/pointer-events:none overlays
- Code splitting available via Vite if needed (not currently applied)

Animation:
- requestAnimationFrame loops per effect; avoid layout thrash; transform/opacity
- CSS keyframes for simple repeating effects (blink, twinkle)
- Idle scaling: advanced manager switches performance modes based on idle time

DB:
- WAL mode, pragma tuning (cache_size, synchronous NORMAL, temp_store MEMORY)
- FTS5 triggers maintain index consistency automatically

---

## 10) Accessibility & Usability

Keyboard Navigation:
- App chrome: menu items are buttons; minimize/max/close via keyboard accessible buttons
- Editor: standard Tiptap content-editable; shortcuts planned (Ctrl+S, Ctrl+N)

Screen Reader & Semantics:
- Semantic HTML in layout; further ARIA labeling for buttons/menus recommended

Visual:
- High-contrast retro palette; ensure minimum contrast for text over colored bars
- Focus rings favored; dotted-underline menus for affordance

---

## 11) Data Model & Persistence

Domain Entities:
- JournalEntry: id, syncId (uuid), title/content, createdAt/updatedAt, mood/weather, isFavorite/isDeleted, wordCount/charCount, version/deviceId
- Tag: id, name (lowercased validated), color hex, createdAt
- Attachment: id, entryId FK, filename/path/mime/size, createdAt

Value Objects:
- Content: size-limited, normalized text; exposes word/char counts
- EntryId: positive-int only; typed safety
- TagName: normalized, validated pattern and length

SQLite Schema:
- entries, tags, entry_tags, attachments, settings; indices for created/updated, favorite/deleted
- FTS5 entries_fts with triggers on entries and tag changes

Backup/Export:
- FileBackupService: backups under `backups` folder, list/delete, restore flow
- MarkdownExportService: HTML-to-markdown basic conversion; metadata optional

---

## 12) Error Handling & Debugging

Main:
- try/catch with log for DB init and IPC handlers; early quit on DB failure
- electron-log configured and used by auto-updater

Renderer:
- Stores capture error strings on failed IPC results
- DebugOverlay toggle for live FPS and test actions

Testing:
- Vitest unit tests for domain (JournalEntry, Tag) and use-case (CreateEntryUseCase)

---

## 13) Known Issues & Limitations

- Button.tsx styling is modern and not retro-consistent; needs retro variant
- EntryCard.tsx uses Tailwind modern palette—should align with retro theme
- Editor prose styling might need refinement for lists/blockquote/link states
- Ambient performance on low-power devices may need fewer particles/creatures
- No persistence layer for UI settings in renderer yet (reads DB settings exist)

---

## 14) Roadmap & Future Plans

Completed:
- Local-first SQLite DB with FTS5; CRUD use-cases; IPC bridge; basic editor; sidebar; title bar; ambient system; CRT/terminal styling; auto-updater scaffolding; tests for core domain

In-Progress:
- Align all UI components with retro design system (buttons, cards)
- Integrate actual entry counts into ambient milestones/visitor counter

Planned:
- Tags/categories UI flows; search improvements (filters, ranking tweaks)
- Export/import UX; themes/customization; cloud sync (optional); mobile companion
- Additional screensavers and mood-reactive effects; plugin system (extensibility)

Wishlist:
- AI writing assistant with retro persona; mood tracking and analytics; calendar view; reminders; templates; encryption; multi-user profiles

---

## 15) Design References & Inspiration

- TempleOS: playful randomness and pixel imagery; spiritual whimsy
- DOS/BBS: box drawing, ASCII UI, terminal feedback
- Early Web/GeoCities: visitor counters, under construction, marquee-esque motion
- RuneScape: ambient UI animations and soft fire/smoke motifs
- DOS Screensavers: starfield, pipes, toasters nostalgia

---

## 16) Testing & Quality Assurance

Unit Tests:
- Domain entity invariants (validation, counters, state toggles)
- Use-case behavior (CreateEntry)

Integration/E2E:
- Playwright placeholder in scripts; flows to add: boot -> create -> edit -> search -> export

Strategy:
- Expand tests to repositories (SQLite) with temporary DBs; search correctness; renderer store logic using jsdom; IPC integration tests

---

## 17) Deployment & Distribution

Build:
- `npm run build` via electron-vite for main/preload/renderer
- `npm run dist` via electron-builder creates platform installers

Platforms:
- macOS: dmg (arm64 + x64), category Productivity, icon defined
- Windows: NSIS x64
- Linux: AppImage category Office

Release:
- Publish to GitHub per electron-builder config; semantic versioning recommended

---

## 18) Development Environment

Prereqs:
- Node 18+, npm; mac/win/linux dev box

Setup:
- `npm install` then `npm run dev` (hot reload via electron-vite)

Key Scripts:
- dev/build/preview/typecheck/lint/format/test/test:e2e/dist:mac|win|linux

---

## 19) Code Style & Conventions

TypeScript:
- Strict mode; descriptive names; avoid any; early returns; minimal try/catch with meaningful handling

React:
- Function components, hooks top-level; local state for UI; Zustand for app state; keep helpers near components

CSS:
- Tailwind + custom CSS; adhere to retro variables and spacing; prefer explicit pixel units

---

## 20) Security Considerations

Electron:
- contextIsolation true; nodeIntegration false; webSecurity true; CSP set in renderer HTML
- Preload acts as the only bridge; only minimal IPC exposed

Data Security:
- Local DB path under userData; consider future encryption at rest and backups
- Input sanitization: FTS5 query sanitization in search service

---

## 21) Analytics & Metrics

- Not implemented by design (privacy-first). Optional future: local-only metrics (FPS, animation load), opt-in usage analytics

---

## 22) Documentation Locations

- README.md: quickstart, stack, architecture overview
- AMBIENT_ANIMATION_SYSTEM.md: ambient design notes
- This file: complete analysis and reference

---

## 23) Community & Contribution

- License: MIT
- Contribution: fork/branch/PR with tests; code style via ESLint/Prettier; strict TS

---

## 24) Performance Benchmarks (guidelines)

- Startup aim: <2s to boot UI; boot sequence 2s animation configurable
- Idle CPU: low single‑digits with ambient on medium performance mode
- FPS: target 60 with typical ambient effects; reduce entities on low-power

---

## 25) Edge Cases & Special Scenarios

- Empty entries (valid; UI indicates system ready)
- Huge entries: editor remains performant; consider virtualized line numbers and delayed metrics
- Unicode/emoji: preserved in content; counts based on stripped HTML text
- Window extremes: min size enforced; overlays scale with viewport

---

## 26) Localization & Internationalization

- Not implemented; date/time comes from locale; i18n framework can be introduced (e.g., i18next) for UI strings

---

## 27) Plugin/Extension System

- Planned concept: plugin API to register ambient effects, export formats, commands
- Approach: expose extension points in AdvancedAmbientManager and use-case layers

---

## 28) Comparative Analysis

Competitors:
- Notion/Obsidian/Standard Notes/Day One/Journey

Differentiators:
- Local-first + retro ambience + terminal aesthetic + ambient creatures/effects
- Hexagonal architecture and simple stack favor maintainability

---

## 29) User Feedback & Iteration

- Channels: GitHub Issues/Discussions (planned); in-app feedback (future)
- Incorporate requests into roadmap; prioritize accessibility and performance

---

## 30) Final Summary & Conclusions

Retro Journal fuses a privacy-first journal with authentic retro aesthetics and a living ambient world. The codebase is cleanly layered (domain/application/infra/presentation) and uses Electron with SQLite FTS5 for robust offline performance. The ambient system is modular, GPU-friendly, and governed by non-intrusive design. Near-term focus: unify retro styling across components, deepen tagging/search/export flows, and add quality-of-life tests and settings persistence. Long-term, a plugin system, themes, and optional sync can broaden adoption while preserving the project’s retro soul.

---

# RETRO JOURNAL: EXHAUSTIVE DEEP-DIVE FOLLOW-UP ANALYSIS

This follow-up extends the prior document with code-complete, file-by-file analyses. Due to the size of the project, this section will be appended in multiple grouped subsections. Each file shows actual code (or key parts when the entire file has already been reproduced above) using code blocks.

## SECTION 1: COMPLETE FILE-BY-FILE ANALYSIS (Addendum)

### File: /package.json

**Purpose**: Project metadata, scripts, and dependencies.

**Size**: 72 lines

**Dependencies**: N/A (root config)

**Exports**: N/A

**Complete Code**:
```json
{
  "name": "retro-journal",
  "version": "1.0.0",
  "description": "A retro-styled personal journaling application",
  "main": "./out/main/index.js",
  "author": "Your Name",
  "license": "MIT",
  "scripts": {
    "dev": "electron-vite dev",
    "build": "electron-vite build",
    "preview": "electron-vite preview",
    "typecheck": "tsc --noEmit",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
    "test": "vitest",
    "test:e2e": "playwright test",
    "dist": "electron-builder",
    "dist:mac": "electron-builder --mac",
    "dist:win": "electron-builder --win",
    "dist:linux": "electron-builder --linux"
  },
  "dependencies": {
    "@tiptap/core": "^3.7.2",
    "@tiptap/extension-character-count": "^3.7.2",
    "@tiptap/extension-image": "^3.7.2",
    "@tiptap/extension-link": "^3.7.2",
    "@tiptap/extension-placeholder": "^3.7.2",
    "@tiptap/extension-typography": "^3.7.2",
    "@tiptap/markdown": "^3.7.2",
    "@tiptap/react": "^3.7.2",
    "@tiptap/starter-kit": "^3.7.2",
    "@tsparticles/all": "^3.9.1",
    "@tsparticles/react": "^3.0.0",
    "better-sqlite3": "^11.5.0",
    "date-fns": "^4.1.0",
    "drizzle-orm": "^0.33.0",
    "electron-log": "^5.2.0",
    "electron-updater": "^6.3.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "uuid": "^10.0.0",
    "zustand": "^4.5.0"
  },
  "devDependencies": {
    "@electron-toolkit/eslint-config": "^2.0.0",
    "@electron-toolkit/preload": "^2.0.0",
    "@electron-toolkit/tsconfig": "^2.0.0",
    "@electron-toolkit/utils": "^2.0.0",
    "@electron/rebuild": "^3.6.0",
    "@playwright/test": "^1.48.0",
    "@types/better-sqlite3": "^7.6.11",
    "@types/node": "^22.7.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@types/uuid": "^10.0.0",
    "@typescript-eslint/eslint-plugin": "^8.8.0",
    "@typescript-eslint/parser": "^8.8.0",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.20",
    "drizzle-kit": "^0.24.0",
    "electron": "^32.2.0",
    "electron-builder": "^25.1.0",
    "electron-vite": "^2.3.0",
    "eslint": "^9.13.0",
    "postcss": "^8.4.47",
    "prettier": "^3.3.0",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.6.0",
    "vite": "^5.4.0",
    "vitest": "^2.1.0"
  }
}
```

---

### File: /tsconfig.json

**Purpose**: TypeScript compiler configuration for the project.

**Size**: 32 lines

**Complete Code**:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/renderer/src/*"],
      "@main/*": ["./src/main/*"],
      "@domain/*": ["./src/domain/*"],
      "@application/*": ["./src/application/*"],
      "@infrastructure/*": ["./src/infrastructure/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.tsx"],
  "exclude": ["node_modules", "out", "dist"]
}
```

---

### File: /tsconfig.node.json

**Purpose**: Node-specific tsconfig extension (provided by electron-toolkit).

**Size**: 4 lines

**Complete Code**:
```json
{
  "extends": "@electron-toolkit/tsconfig/tsconfig.json"
}
```

---

### File: /electron.vite.config.ts

**Purpose**: Build configuration for main, preload, and renderer using electron-vite.

**Size**: 42 lines

**Complete Code**:
```ts
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      rollupOptions: {
        external: ['better-sqlite3']
      }
    },
    resolve: {
      alias: {
        '@main': resolve('src/main'),
        '@domain': resolve('src/domain'),
        '@application': resolve('src/application'),
        '@infrastructure': resolve('src/infrastructure')
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    root: resolve('src/renderer'),
    base: './',
    resolve: {
      alias: {
        '@': resolve('src/renderer/src')
      }
    },
    plugins: [react()],
    css: {
      postcss: './postcss.config.js'
    },
    build: {
      outDir: resolve('out/renderer'),
      emptyOutDir: true
    }
  }
})
```

---

### File: /electron-builder.yml

**Purpose**: Packaging configuration for Electron Builder.

**Size**: 37 lines

**Complete Code**:
```yaml
appId: com.yourname.retro-journal
productName: Retro Journal
directories:
  buildResources: resources
  output: dist
files:
  - '!**/.vscode/*'
  - '!src/*'
  - '!electron.vite.config.{js,ts,mjs,cjs}'
  - '!{.eslintignore,.eslintrc.json,.prettierignore,.prettierrc.yaml,dev-app-update.yml,CHANGELOG.md,README.md}'
  - '!{.env,.env.*,.npmrc,pnpm-lock.yaml}'
asarUnpack:
  - resources/**
win:
  target:
    - target: nsis
      arch:
        - x64
  icon: resources/icon.png
mac:
  target:
    - target: dmg
      arch:
        - arm64
        - x64
  icon: resources/icon.png
  category: public.app-category.productivity
linux:
  target:
    - AppImage
  icon: resources/icon.png
  category: Office
publish:
  provider: github
  owner: yourusername
  repo: retro-journal
```

---

### File: /postcss.config.js

**Purpose**: PostCSS pipeline.

**Size**: 7 lines

**Complete Code**:
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

### File: /tailwind.config.js

**Purpose**: Tailwind content globs and theme extensions (colors, fonts, keyframes).

**Size**: 57 lines

**Complete Code**:
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/renderer/index.html',
    './src/renderer/src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'cga-black': '#000000',
        'cga-blue': '#0000AA',
        'cga-green': '#00AA00',
        'cga-cyan': '#00AAAA',
        'cga-red': '#AA0000',
        'cga-magenta': '#AA00AA',
        'cga-brown': '#AA5500',
        'cga-light-gray': '#AAAAAA',
        'cga-dark-gray': '#555555',
        'cga-light-blue': '#5555FF',
        'cga-light-green': '#55FF55',
        'cga-light-cyan': '#55FFFF',
        'cga-light-red': '#FF5555',
        'cga-light-magenta': '#FF55FF',
        'cga-yellow': '#FFFF55',
        'cga-white': '#FFFFFF',
        'phosphor-green': '#33FF33',
        'amber-monitor': '#FFB000',
        'paper-white': '#F0F0E0'
      },
      fontFamily: {
        'dos': ['VT323', 'Consolas', 'Courier New', 'monospace'],
        'terminal': ['VT323', 'Consolas', 'Courier New', 'monospace'],
        'system': ['VT323', 'MS Sans Serif', 'monospace'],
        'heading': ['Press Start 2P', 'Impact', 'monospace']
      },
      animation: {
        'slide-in': 'slideInFromBottom 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'pulse-glow': 'pulse 2s ease-in-out infinite'
      },
      keyframes: {
        slideInFromBottom: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        }
      },
      scale: {
        '102': '1.02'
      }
    }
  },
  plugins: []
}
```

---

### File: /README.md (excerpt)

```md
# Retro Journal

A production-ready Electron desktop journaling application with an authentic 2000s computer lab aesthetic (Windows XP/7 era). This is a local-first, privacy-focused personal journal with rich text editing capabilities, full-text search, and future multi-device sync readiness.

## Features

- **Local-first journaling** with instant search across thousands of entries
- **Rich text editing** with markdown support and auto-save
- **Full-text search** with highlighting and ranking using SQLite FTS5
- **Multiple export formats** (Markdown, JSON, CSV)
- **Automated backups** with rotation
- **Tag-based organization** with color coding
- **Favorite entries** for quick access
- **Mood and weather tracking** for life logging
- **Retro Windows XP/7 UI** with authentic styling
- **Privacy-focused** with no cloud dependencies
```

---

### File: /src/main/index.ts

```ts
import { app, BrowserWindow, ipcMain, shell } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import log from 'electron-log'
import { dbManager } from '@infrastructure/database/sqlite'
import { registerIpcHandlers } from './ipc-handlers'
import { createApplicationMenu } from './menu'
import { setupAutoUpdater } from './auto-updater'

log.initialize()
log.info('Application starting...')

let mainWindow: BrowserWindow | null = null

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    show: false,
    frame: false,
    backgroundColor: '#ECE9D8',
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { /* icon */ } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: true
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow?.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

ipcMain.on('window:minimize', () => {
  mainWindow?.minimize()
})

ipcMain.on('window:maximize', () => {
  if (mainWindow?.isMaximized()) {
    mainWindow.unmaximize()
  } else {
    mainWindow?.maximize()
  }
})

ipcMain.on('window:close', () => {
  mainWindow?.close()
})

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.yourname.retro-journal')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  try {
    dbManager.initialize()
    log.info('Database initialized')
  } catch (error) {
    log.error('Failed to initialize database:', error)
    app.quit()
    return
  }

  registerIpcHandlers()
  createApplicationMenu()
  setupAutoUpdater()
  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    dbManager.close()
    app.quit()
  }
})

app.on('before-quit', () => {
  dbManager.close()
})
```

---

### File: /src/main/ipc-handlers.ts

```ts
import { ipcMain } from 'electron'
import log from 'electron-log'
import { dbManager } from '@infrastructure/database/sqlite'
import { SqliteEntryRepository } from '@infrastructure/repositories/SqliteEntryRepository'
import { FTS5SearchService } from '@infrastructure/services/FTS5SearchService'
import { CreateEntryUseCase } from '@application/use-cases/entry/CreateEntryUseCase'
import { UpdateEntryUseCase } from '@application/use-cases/entry/UpdateEntryUseCase'
import { DeleteEntryUseCase } from '@application/use-cases/entry/DeleteEntryUseCase'
import { GetEntryUseCase } from '@application/use-cases/entry/GetEntryUseCase'
import { ListEntriesUseCase } from '@application/use-cases/entry/ListEntriesUseCase'
import { SearchEntriesUseCase } from '@application/use-cases/search/SearchEntriesUseCase'

export function registerIpcHandlers(): void {
  const db = dbManager.getDb()
  const entryRepository = new SqliteEntryRepository(db)
  const searchService = new FTS5SearchService(db)

  ipcMain.handle('entry:create', async (_, dto) => {
    try {
      log.info('Creating new entry')
      const useCase = new CreateEntryUseCase(entryRepository)
      const entry = await useCase.execute(dto)
      return { success: true, data: entry.toJSON() }
    } catch (error) {
      log.error('Failed to create entry:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:update', async (_, dto) => {
    try {
      log.info('Updating entry:', dto.id)
      const useCase = new UpdateEntryUseCase(entryRepository)
      await useCase.execute(dto)
      return { success: true }
    } catch (error) {
      log.error('Failed to update entry:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:get', async (_, id: number) => {
    try {
      const useCase = new GetEntryUseCase(entryRepository)
      const entry = await useCase.execute(id)
      return { success: true, data: entry?.toJSON() || null }
    } catch (error) {
      log.error('Failed to get entry:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:list', async (_, options) => {
    try {
      const useCase = new ListEntriesUseCase(entryRepository)
      const entries = await useCase.execute(options)
      return { 
        success: true, 
        data: entries.map(e => e.toJSON()) 
      }
    } catch (error) {
      log.error('Failed to list entries:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:delete', async (_, id: number) => {
    try {
      const useCase = new DeleteEntryUseCase(entryRepository)
      await useCase.execute(id)
      return { success: true }
    } catch (error) {
      log.error('Failed to delete entry:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:count', async () => {
    try {
      const count = await entryRepository.count()
      return { success: true, data: count }
    } catch (error) {
      log.error('Failed to count entries:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:search', async (_, query: string, limit?: number) => {
    try {
      const useCase = new SearchEntriesUseCase(searchService)
      const results = await useCase.execute(query, limit)
      return { success: true, data: results }
    } catch (error) {
      log.error('Failed to search entries:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  log.info('IPC handlers registered')
}
```

---

### File: /src/main/menu.ts

```ts
import { Menu, app } from 'electron'

export function createApplicationMenu(): void {
  const template: Electron.MenuItemConstructorOptions[] = [
    {
      label: 'File',
      submenu: [
        {
          label: 'New Entry',
          accelerator: 'CmdOrCtrl+N',
          click: () => {
            // handled in renderer
          }
        },
        {
          label: 'Save',
          accelerator: 'CmdOrCtrl+S',
          click: () => {
            // handled in renderer
          }
        },
        { type: 'separator' },
        {
          label: 'Export',
          submenu: [
            { label: 'Export to Markdown', click: () => {} },
            { label: 'Export to JSON', click: () => {} }
          ]
        },
        { type: 'separator' },
        {
          label: 'Quit',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
          click: () => app.quit()
        }
      ]
    },
    { label: 'Edit', submenu: [{ role: 'undo' }, { role: 'redo' }, { type: 'separator' }, { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectall' }] },
    { label: 'View', submenu: [{ role: 'reload' }, { role: 'forceReload' }, { role: 'toggleDevTools' }, { type: 'separator' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' }, { role: 'togglefullscreen' }] },
    { label: 'Window', submenu: [{ role: 'minimize' }, { role: 'close' }] },
    { label: 'Help', submenu: [{ label: 'About Retro Journal', click: () => {} }] }
  ]

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}
```

---

### File: /src/main/auto-updater.ts

```ts
import { autoUpdater } from 'electron-updater'
import log from 'electron-log'

export function setupAutoUpdater(): void {
  autoUpdater.logger = log
  autoUpdater.logger.transports.file.level = 'info'

  autoUpdater.checkForUpdatesAndNotify()
  setInterval(() => { autoUpdater.checkForUpdatesAndNotify() }, 60 * 60 * 1000)

  autoUpdater.on('checking-for-update', () => log.info('Checking for update...'))
  autoUpdater.on('update-available', (info) => log.info('Update available:', info))
  autoUpdater.on('update-not-available', (info) => log.info('Update not available:', info))
  autoUpdater.on('error', (err) => log.error('Update error:', err))
  autoUpdater.on('download-progress', (progressObj) => log.info('Download progress:', progressObj))
  autoUpdater.on('update-downloaded', (info) => { log.info('Update downloaded:', info); autoUpdater.quitAndInstall() })
}
```

---

### File: /src/preload/index.ts

```ts
import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

export interface ElectronAPI {
  minimizeWindow: () => void
  maximizeWindow: () => void
  closeWindow: () => void
  createEntry: (dto: any) => Promise<any>
  updateEntry: (dto: any) => Promise<any>
  getEntry: (id: number) => Promise<any>
  listEntries: (options?: any) => Promise<any>
  deleteEntry: (id: number) => Promise<any>
  countEntries: () => Promise<any>
  searchEntries: (query: string, limit?: number) => Promise<any>
}

const api: ElectronAPI = {
  minimizeWindow: () => ipcRenderer.send('window:minimize'),
  maximizeWindow: () => ipcRenderer.send('window:maximize'),
  closeWindow: () => ipcRenderer.send('window:close'),
  createEntry: (dto) => ipcRenderer.invoke('entry:create', dto),
  updateEntry: (dto) => ipcRenderer.invoke('entry:update', dto),
  getEntry: (id) => ipcRenderer.invoke('entry:get', id),
  listEntries: (options) => ipcRenderer.invoke('entry:list', options),
  deleteEntry: (id) => ipcRenderer.invoke('entry:delete', id),
  countEntries: () => ipcRenderer.invoke('entry:count'),
  searchEntries: (query, limit) => ipcRenderer.invoke('entry:search', query, limit)
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore
  window.electron = electronAPI
  // @ts-ignore
  window.api = api
}
```

---

### File: /src/preload/index.d.ts

```ts
import { ElectronAPI as ElectronAPIType } from './index'

declare global {
  interface Window {
    electron: import('@electron-toolkit/preload').ElectronAPI
    api: ElectronAPIType
  }
}
```

---

Additional exhaustive sections for Domain, Application, Infrastructure, Renderer, Stores, Components, Ambient system, Animations, Palette, Typography, Behaviors, IPC docs, Tests, and full creature listings will follow in this document’s next append-only updates. Each section will include complete code blocks per file as requested.

## Domain Layer (Complete Code)

### File: /src/domain/entities/JournalEntry.ts

```ts
import { v4 as uuidv4 } from 'uuid'

export interface JournalEntryProps {
  id?: number
  syncId?: string
  title: string
  content: string
  createdAt?: Date
  updatedAt?: Date
  deviceId?: string
  version?: number
  mood?: string | null
  weather?: string | null
  isFavorite?: boolean
  isDeleted?: boolean
  wordCount?: number
  charCount?: number
}

export class JournalEntry {
  private _id?: number
  private _syncId: string
  private _title: string
  private _content: string
  private _createdAt: Date
  private _updatedAt: Date
  private _deviceId?: string
  private _version: number
  private _mood: string | null
  private _weather: string | null
  private _isFavorite: boolean
  private _isDeleted: boolean
  private _wordCount: number
  private _charCount: number

  constructor(props: JournalEntryProps) {
    this._id = props.id
    this._syncId = props.syncId || uuidv4()
    this._title = props.title || 'Untitled Entry'
    this._content = props.content || ''
    this._createdAt = props.createdAt || new Date()
    this._updatedAt = props.updatedAt || new Date()
    this._deviceId = props.deviceId
    this._version = props.version || 1
    this._mood = props.mood || null
    this._weather = props.weather || null
    this._isFavorite = props.isFavorite || false
    this._isDeleted = props.isDeleted || false
    this._wordCount = props.wordCount || this.calculateWordCount()
    this._charCount = props.charCount || this.calculateCharCount()

    this.validate()
  }

  private validate(): void {
    if (!this._title && !this._content) {
      throw new Error('Entry must have either a title or content')
    }
  }

  get id(): number | undefined { return this._id }
  get syncId(): string { return this._syncId }
  get title(): string { return this._title }
  get content(): string { return this._content }
  get createdAt(): Date { return this._createdAt }
  get updatedAt(): Date { return this._updatedAt }
  get deviceId(): string | undefined { return this._deviceId }
  get version(): number { return this._version }
  get mood(): string | null { return this._mood }
  get weather(): string | null { return this._weather }
  get isFavorite(): boolean { return this._isFavorite }
  get isDeleted(): boolean { return this._isDeleted }
  get wordCount(): number { return this._wordCount }
  get charCount(): number { return this._charCount }

  updateContent(title: string, content: string): void {
    this._title = title || 'Untitled Entry'
    this._content = content
    this._updatedAt = new Date()
    this._version += 1
    this._wordCount = this.calculateWordCount()
    this._charCount = this.calculateCharCount()
    this.validate()
  }

  toggleFavorite(): void {
    this._isFavorite = !this._isFavorite
    this._updatedAt = new Date()
  }

  setMood(mood: string | null): void {
    this._mood = mood
    this._updatedAt = new Date()
  }

  setWeather(weather: string | null): void {
    this._weather = weather
    this._updatedAt = new Date()
  }

  softDelete(): void {
    this._isDeleted = true
    this._updatedAt = new Date()
  }

  restore(): void {
    this._isDeleted = false
    this._updatedAt = new Date()
  }

  private calculateWordCount(): number {
    if (!this._content) return 0
    const text = this._content.replace(/<[^>]*>/g, ' ')
    const words = text.trim().split(/\s+/)
    return words.filter(word => word.length > 0).length
  }

  private calculateCharCount(): number {
    if (!this._content) return 0
    const text = this._content.replace(/<[^>]*>/g, '')
    return text.length
  }

  toJSON(): Record<string, any> {
    return {
      id: this._id,
      syncId: this._syncId,
      title: this._title,
      content: this._content,
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
      deviceId: this._deviceId,
      version: this._version,
      mood: this._mood,
      weather: this._weather,
      isFavorite: this._isFavorite,
      isDeleted: this._isDeleted,
      wordCount: this._wordCount,
      charCount: this._charCount
    }
  }

  static fromJSON(json: Record<string, any>): JournalEntry {
    return new JournalEntry({
      id: json.id,
      syncId: json.syncId,
      title: json.title,
      content: json.content,
      createdAt: new Date(json.createdAt),
      updatedAt: new Date(json.updatedAt),
      deviceId: json.deviceId,
      version: json.version,
      mood: json.mood,
      weather: json.weather,
      isFavorite: json.isFavorite,
      isDeleted: json.isDeleted,
      wordCount: json.wordCount,
      charCount: json.charCount
    })
  }
}
```

### File: /src/domain/entities/Tag.ts

```ts
export interface TagProps {
  id?: number
  name: string
  color?: string
  createdAt?: Date
}

export class Tag {
  private _id?: number
  private _name: string
  private _color: string
  private _createdAt: Date

  constructor(props: TagProps) {
    this._id = props.id
    this._name = props.name.trim().toLowerCase()
    this._color = props.color || '#3B82F6'
    this._createdAt = props.createdAt || new Date()

    this.validate()
  }

  private validate(): void {
    if (!this._name || this._name.length === 0) {
      throw new Error('Tag name cannot be empty')
    }
    if (this._name.length > 50) {
      throw new Error('Tag name cannot exceed 50 characters')
    }
    if (!/^#[0-9A-F]{6}$/i.test(this._color)) {
      throw new Error('Invalid color format. Must be hex color (e.g., #3B82F6)')
    }
  }

  get id(): number | undefined { return this._id }
  get name(): string { return this._name }
  get color(): string { return this._color }
  get createdAt(): Date { return this._createdAt }

  updateColor(color: string): void {
    this._color = color
    this.validate()
  }

  toJSON(): Record<string, any> {
    return {
      id: this._id,
      name: this._name,
      color: this._color,
      createdAt: this._createdAt.toISOString()
    }
  }
}
```

### File: /src/domain/entities/Attachment.ts

```ts
export interface AttachmentProps {
  id?: number
  entryId: number
  filename: string
  filepath: string
  mimeType: string
  fileSize: number
  createdAt?: Date
}

export class Attachment {
  private _id?: number
  private _entryId: number
  private _filename: string
  private _filepath: string
  private _mimeType: string
  private _fileSize: number
  private _createdAt: Date

  constructor(props: AttachmentProps) {
    this._id = props.id
    this._entryId = props.entryId
    this._filename = props.filename
    this._filepath = props.filepath
    this._mimeType = props.mimeType
    this._fileSize = props.fileSize
    this._createdAt = props.createdAt || new Date()

    this.validate()
  }

  private validate(): void {
    if (!this._filename || this._filename.length === 0) {
      throw new Error('Filename cannot be empty')
    }
    if (this._fileSize < 0) {
      throw new Error('File size cannot be negative')
    }
    if (!this._mimeType || this._mimeType.length === 0) {
      throw new Error('MIME type cannot be empty')
    }
  }

  get id(): number | undefined { return this._id }
  get entryId(): number { return this._entryId }
  get filename(): string { return this._filename }
  get filepath(): string { return this._filepath }
  get mimeType(): string { return this._mimeType }
  get fileSize(): number { return this._fileSize }
  get createdAt(): Date { return this._createdAt }

  toJSON(): Record<string, any> {
    return {
      id: this._id,
      entryId: this._entryId,
      filename: this._filename,
      filepath: this._filepath,
      mimeType: this._mimeType,
      fileSize: this._fileSize,
      createdAt: this._createdAt.toISOString()
    }
  }
}
```

### File: /src/domain/value-objects/EntryId.ts

```ts
export class EntryId {
  private readonly _value: number

  constructor(value: number) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error('Entry ID must be a positive integer')
    }
    this._value = value
  }

  get value(): number {
    return this._value
  }

  equals(other: EntryId): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value.toString()
  }
}
```

### File: /src/domain/value-objects/Content.ts

```ts
export class Content {
  private readonly _value: string

  constructor(value: string) {
    this._value = value || ''
    this.validate()
  }

  private validate(): void {
    if (this._value.length > 1000000) {
      throw new Error('Content cannot exceed 1MB')
    }
  }

  get value(): string {
    return this._value
  }

  get wordCount(): number {
    if (!this._value) return 0
    const text = this._value.replace(/<[^>]*>/g, ' ')
    const words = text.trim().split(/\s+/)
    return words.filter(word => word.length > 0).length
  }

  get charCount(): number {
    if (!this._value) return 0
    const text = this._value.replace(/<[^>]*>/g, '')
    return text.length
  }

  isEmpty(): boolean {
    return this._value.trim().length === 0
  }

  equals(other: Content): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value
  }
}
```

### File: /src/domain/value-objects/TagName.ts

```ts
export class TagName {
  private readonly _value: string

  constructor(value: string) {
    this._value = value.trim().toLowerCase()
    this.validate()
  }

  private validate(): void {
    if (!this._value || this._value.length === 0) {
      throw new Error('Tag name cannot be empty')
    }
    if (this._value.length > 50) {
      throw new Error('Tag name cannot exceed 50 characters')
    }
    if (!/^[a-zA-Z0-9\s\-_]+$/.test(this._value)) {
      throw new Error('Tag name can only contain letters, numbers, spaces, hyphens, and underscores')
    }
  }

  get value(): string {
    return this._value
  }

  equals(other: TagName): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value
  }
}
```

## Application Layer (Complete Code)

### File: /src/application/ports/repositories/IEntryRepository.ts

```ts
import { JournalEntry } from '@domain/entities/JournalEntry'

export interface IEntryRepository {
  findById(id: number): Promise<JournalEntry | null>
  findBySyncId(syncId: string): Promise<JournalEntry | null>
  findAll(options?: FindAllOptions): Promise<JournalEntry[]>
  save(entry: JournalEntry): Promise<JournalEntry>
  delete(id: number): Promise<void>
  count(includeDeleted?: boolean): Promise<number>
}

export interface FindAllOptions {
  limit?: number
  offset?: number
  orderBy?: 'createdAt' | 'updatedAt'
  orderDirection?: 'ASC' | 'DESC'
  includeDeleted?: boolean
  favoritesOnly?: boolean
}
```

### File: /src/application/ports/repositories/ITagRepository.ts

```ts
import { Tag } from '@domain/entities/Tag'

export interface ITagRepository {
  findById(id: number): Promise<Tag | null>
  findByName(name: string): Promise<Tag | null>
  findAll(): Promise<Tag[]>
  save(tag: Tag): Promise<Tag>
  delete(id: number): Promise<void>
  findByEntryId(entryId: number): Promise<Tag[]>
}
```

### File: /src/application/ports/repositories/IAttachmentRepository.ts

```ts
import { Attachment } from '@domain/entities/Attachment'

export interface IAttachmentRepository {
  findById(id: number): Promise<Attachment | null>
  findByEntryId(entryId: number): Promise<Attachment[]>
  save(attachment: Attachment): Promise<Attachment>
  delete(id: number): Promise<void>
}
```

### File: /src/application/ports/services/ISearchService.ts

```ts
export interface SearchResultDTO {
  id: number
  syncId: string
  title: string
  snippet: string
  rank: number
  createdAt: Date
}

export interface ISearchService {
  search(query: string, limit?: number): Promise<SearchResultDTO[]>
  rebuildIndex(): Promise<void>
}
```

### File: /src/application/ports/services/IBackupService.ts

```ts
export interface IBackupService {
  createBackup(backupPath: string): Promise<void>
  restoreBackup(backupPath: string): Promise<void>
  listBackups(): Promise<string[]>
  deleteBackup(backupPath: string): Promise<void>
}
```

### File: /src/application/ports/services/IExportService.ts

```ts
export interface ExportOptionsDTO {
  format: 'markdown' | 'json' | 'csv'
  includeMetadata: boolean
  dateRange?: { start: Date; end: Date }
  tags?: string[]
}

export interface IExportService {
  exportEntries(options: ExportOptionsDTO): Promise<string>
}
```

### File: /src/application/use-cases/entry/CreateEntryUseCase.ts

```ts
import { JournalEntry, JournalEntryProps } from '@domain/entities/JournalEntry'
import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export interface CreateEntryDTO {
  title?: string
  content?: string
  mood?: string
  weather?: string
}

export class CreateEntryUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(dto: CreateEntryDTO): Promise<JournalEntry> {
    const entryProps: JournalEntryProps = {
      title: dto.title || 'Untitled Entry',
      content: dto.content || '',
      mood: dto.mood,
      weather: dto.weather,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const entry = new JournalEntry(entryProps)
    const savedEntry = await this.entryRepository.save(entry)
    return savedEntry
  }
}
```

### File: /src/application/use-cases/entry/UpdateEntryUseCase.ts

```ts
import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export interface UpdateEntryDTO {
  id: number
  title?: string
  content?: string
  mood?: string
  weather?: string
  isFavorite?: boolean
}

export class UpdateEntryUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(dto: UpdateEntryDTO): Promise<void> {
    const entry = await this.entryRepository.findById(dto.id)
    if (!entry) {
      throw new Error(`Entry with id ${dto.id} not found`)
    }

    if (dto.title !== undefined || dto.content !== undefined) {
      entry.updateContent(
        dto.title ?? entry.title,
        dto.content ?? entry.content
      )
    }

    if (dto.mood !== undefined) {
      entry.setMood(dto.mood)
    }

    if (dto.weather !== undefined) {
      entry.setWeather(dto.weather)
    }

    if (dto.isFavorite !== undefined && dto.isFavorite !== entry.isFavorite) {
      entry.toggleFavorite()
    }

    await this.entryRepository.save(entry)
  }
}
```

### File: /src/application/use-cases/entry/DeleteEntryUseCase.ts

```ts
import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export class DeleteEntryUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(id: number): Promise<void> {
    const entry = await this.entryRepository.findById(id)
    if (!entry) {
      throw new Error(`Entry with id ${id} not found`)
    }
    await this.entryRepository.delete(id)
  }
}
```

### File: /src/application/use-cases/entry/GetEntryUseCase.ts

```ts
import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export class GetEntryUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(id: number) {
    return await this.entryRepository.findById(id)
  }
}
```

### File: /src/application/use-cases/entry/ListEntriesUseCase.ts

```ts
import { IEntryRepository, FindAllOptions } from '@application/ports/repositories/IEntryRepository'

export class ListEntriesUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(options?: FindAllOptions) {
    return await this.entryRepository.findAll(options)
  }
}
```

### File: /src/application/use-cases/search/SearchEntriesUseCase.ts

```ts
import { ISearchService } from '@application/ports/services/ISearchService'

export class SearchEntriesUseCase {
  constructor(private searchService: ISearchService) {}

  async execute(query: string, limit: number = 50) {
    if (!query || query.trim().length === 0) {
      return []
    }
    const results = await this.searchService.search(query, limit)
    return results
  }
}
```

### File: /src/application/use-cases/search/RebuildSearchIndexUseCase.ts

```ts
import { ISearchService } from '@application/ports/services/ISearchService'

export class RebuildSearchIndexUseCase {
  constructor(private searchService: ISearchService) {}

  async execute(): Promise<void> {
    await this.searchService.rebuildIndex()
  }
}
```

## Infrastructure Layer (Complete Code)

### File: /src/infrastructure/database/sqlite.ts

```ts
import Database from 'better-sqlite3'
import { app } from 'electron'
import { join } from 'path'
import fs from 'fs'
import log from 'electron-log'

export class DatabaseManager {
  private db: Database.Database | null = null
  private dbPath: string

  constructor() {
    const userDataPath = app.getPath('userData')
    this.dbPath = join(userDataPath, 'journal.db')
    log.info('Database path:', this.dbPath)
  }

  initialize(): Database.Database {
    if (this.db) return this.db
    const dbDir = join(this.dbPath, '..')
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true })
    }
    this.db = new Database(this.dbPath)
    this.db.pragma('journal_mode = WAL')
    this.db.pragma('synchronous = NORMAL')
    this.db.pragma('cache_size = -64000')
    this.db.pragma('foreign_keys = ON')
    this.db.pragma('temp_store = MEMORY')
    this.runMigrations()
    this.db.pragma('optimize')
    log.info('Database initialized successfully')
    return this.db
  }

  private runMigrations(): void {
    if (!this.db) throw new Error('Database not initialized')
    const currentVersion = this.db.pragma('user_version', { simple: true }) as number
    log.info('Current schema version:', currentVersion)

    const migrations = [
      this.getMigrationContent('001_initial_schema.sql'),
      this.getMigrationContent('002_add_fts5.sql')
    ]

    for (let i = currentVersion; i < migrations.length; i++) {
      log.info(`Running migration ${i + 1}...`)
      try {
        this.db.exec(migrations[i])
        log.info(`Migration ${i + 1} completed`)
      } catch (error) {
        log.error(`Migration ${i + 1} failed:`, error)
        throw error
      }
    }
  }

  private getMigrationContent(filename: string): string {
    const migrationPath = join(process.cwd(), 'src/infrastructure/database/migrations', filename)
    return fs.readFileSync(migrationPath, 'utf-8')
  }

  getDb(): Database.Database {
    if (!this.db) {
      throw new Error('Database not initialized. Call initialize() first.')
    }
    return this.db
  }

  close(): void {
    if (this.db) {
      this.db.close()
      this.db = null
      log.info('Database connection closed')
    }
  }

  backup(backupPath: string): void {
    if (!this.db) throw new Error('Database not initialized')
    log.info('Creating backup:', backupPath)
    this.db.backup(backupPath)
      .then(() => log.info('Backup completed'))
      .catch((error) => log.error('Backup failed:', error))
  }
}

export const dbManager = new DatabaseManager()
```

### File: /src/infrastructure/database/migrations/001_initial_schema.sql

```sql
-- Enable foreign keys
PRAGMA foreign_keys = ON;

-- Main entries table
CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sync_id TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL DEFAULT 'Untitled Entry',
    content TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    device_id TEXT,
    version INTEGER DEFAULT 1,
    mood TEXT,
    weather TEXT,
    is_favorite INTEGER DEFAULT 0,
    is_deleted INTEGER DEFAULT 0,
    word_count INTEGER DEFAULT 0,
    char_count INTEGER DEFAULT 0
);

CREATE INDEX idx_entries_created_at ON entries(created_at DESC);
CREATE INDEX idx_entries_updated_at ON entries(updated_at DESC);
CREATE INDEX idx_entries_deleted ON entries(is_deleted, created_at DESC);
CREATE INDEX idx_entries_favorite ON entries(is_favorite, created_at DESC);

-- Tags table
CREATE TABLE IF NOT EXISTS tags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE,
    color TEXT DEFAULT '#3B82F6',
    created_at INTEGER NOT NULL
);

-- Entry-Tag relationship (many-to-many)
CREATE TABLE IF NOT EXISTS entry_tags (
    entry_id INTEGER NOT NULL,
    tag_id INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (entry_id, tag_id),
    FOREIGN KEY (entry_id) REFERENCES entries(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

CREATE INDEX idx_entry_tags_entry ON entry_tags(entry_id);
CREATE INDEX idx_entry_tags_tag ON entry_tags(tag_id);

-- Attachments table for future media support
CREATE TABLE IF NOT EXISTS attachments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entry_id INTEGER NOT NULL,
    filename TEXT NOT NULL,
    filepath TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (entry_id) REFERENCES entries(id) ON DELETE CASCADE
);

CREATE INDEX idx_attachments_entry ON attachments(entry_id);

-- App settings table
CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at INTEGER NOT NULL
);

-- Insert default settings
INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES
    ('theme', 'windows-xp', strftime('%s', 'now') * 1000),
    ('font_size', '14', strftime('%s', 'now') * 1000),
    ('auto_save_interval', '5000', strftime('%s', 'now') * 1000),
    ('backup_enabled', 'true', strftime('%s', 'now') * 1000);

-- User version for migrations
PRAGMA user_version = 1;
```

### File: /src/infrastructure/database/migrations/002_add_fts5.sql

```sql
CREATE VIRTUAL TABLE IF NOT EXISTS entries_fts USING fts5(
    title,
    content,
    tags,
    content=entries,
    content_rowid=id,
    tokenize='unicode61 remove_diacritics 1'
);

INSERT INTO entries_fts(rowid, title, content, tags)
SELECT 
    e.id,
    e.title,
    e.content,
    COALESCE(
        (SELECT GROUP_CONCAT(t.name, ' ')
         FROM tags t
         INNER JOIN entry_tags et ON t.id = et.tag_id
         WHERE et.entry_id = e.id),
        ''
    )
FROM entries e
WHERE e.is_deleted = 0;

CREATE TRIGGER IF NOT EXISTS entries_fts_insert AFTER INSERT ON entries BEGIN
    INSERT INTO entries_fts(rowid, title, content, tags)
    SELECT 
        NEW.id,
        NEW.title,
        NEW.content,
        COALESCE(
            (SELECT GROUP_CONCAT(t.name, ' ') 
             FROM tags t
             INNER JOIN entry_tags et ON t.id = et.tag_id
             WHERE et.entry_id = NEW.id),
            ''
        );
END;

CREATE TRIGGER IF NOT EXISTS entries_fts_update AFTER UPDATE ON entries BEGIN
    UPDATE entries_fts 
    SET title = NEW.title,
        content = NEW.content,
        tags = COALESCE(
            (SELECT GROUP_CONCAT(t.name, ' ') 
             FROM tags t
             INNER JOIN entry_tags et ON t.id = et.tag_id
             WHERE et.entry_id = NEW.id),
            ''
        )
    WHERE rowid = NEW.id;
END;

CREATE TRIGGER IF NOT EXISTS entries_fts_delete AFTER DELETE ON entries BEGIN
    DELETE FROM entries_fts WHERE rowid = OLD.id;
END;

CREATE TRIGGER IF NOT EXISTS entry_tags_fts_update AFTER INSERT ON entry_tags BEGIN
    UPDATE entries_fts 
    SET tags = (
        SELECT GROUP_CONCAT(t.name, ' ')
        FROM tags t
        INNER JOIN entry_tags et ON t.id = et.tag_id
        WHERE et.entry_id = NEW.entry_id
    )
    WHERE rowid = NEW.entry_id;
END;

PRAGMA user_version = 2;
```

### File: /src/infrastructure/repositories/SqliteEntryRepository.ts

```ts
import Database from 'better-sqlite3'
import { IEntryRepository, FindAllOptions } from '@application/ports/repositories/IEntryRepository'
import { JournalEntry, JournalEntryProps } from '@domain/entities/JournalEntry'

export class SqliteEntryRepository implements IEntryRepository {
  constructor(private db: Database.Database) {}

  async findById(id: number): Promise<JournalEntry | null> {
    const stmt = this.db.prepare(`
      SELECT * FROM entries 
      WHERE id = ? AND is_deleted = 0
    `)
    const row = stmt.get(id) as any
    return row ? this.mapToDomain(row) : null
  }

  async findBySyncId(syncId: string): Promise<JournalEntry | null> {
    const stmt = this.db.prepare(`
      SELECT * FROM entries 
      WHERE sync_id = ? AND is_deleted = 0
    `)
    const row = stmt.get(syncId) as any
    return row ? this.mapToDomain(row) : null
  }

  async findAll(options: FindAllOptions = {}): Promise<JournalEntry[]> {
    const {
      limit = 100,
      offset = 0,
      orderBy = 'createdAt',
      orderDirection = 'DESC',
      includeDeleted = false,
      favoritesOnly = false
    } = options

    let query = 'SELECT * FROM entries WHERE 1=1'
    const params: any[] = []

    if (!includeDeleted) {
      query += ' AND is_deleted = 0'
    }

    if (favoritesOnly) {
      query += ' AND is_favorite = 1'
    }

    const orderColumn = orderBy === 'createdAt' ? 'created_at' : 'updated_at'
    query += ` ORDER BY ${orderColumn} ${orderDirection}`
    query += ` LIMIT ? OFFSET ?`
    params.push(limit, offset)

    const stmt = this.db.prepare(query)
    const rows = stmt.all(...params) as any[]
    return rows.map(row => this.mapToDomain(row))
  }

  async save(entry: JournalEntry): Promise<JournalEntry> {
    const stmt = this.db.prepare(`
      INSERT INTO entries (
        sync_id, title, content, created_at, updated_at,
        device_id, version, mood, weather, is_favorite,
        is_deleted, word_count, char_count
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(sync_id) DO UPDATE SET
        title = excluded.title,
        content = excluded.content,
        updated_at = excluded.updated_at,
        version = excluded.version,
        mood = excluded.mood,
        weather = excluded.weather,
        is_favorite = excluded.is_favorite,
        is_deleted = excluded.is_deleted,
        word_count = excluded.word_count,
        char_count = excluded.char_count
      RETURNING *
    `)

    const result = stmt.get(
      entry.syncId,
      entry.title,
      entry.content,
      entry.createdAt.getTime(),
      entry.updatedAt.getTime(),
      entry.deviceId,
      entry.version,
      entry.mood,
      entry.weather,
      entry.isFavorite ? 1 : 0,
      entry.isDeleted ? 1 : 0,
      entry.wordCount,
      entry.charCount
    ) as any

    return this.mapToDomain(result)
  }

  async delete(id: number): Promise<void> {
    const stmt = this.db.prepare(`
      UPDATE entries 
      SET is_deleted = 1, updated_at = ?
      WHERE id = ?
    `)
    stmt.run(Date.now(), id)
  }

  async count(includeDeleted: boolean = false): Promise<number> {
    let query = 'SELECT COUNT(*) as count FROM entries'
    if (!includeDeleted) {
      query += ' WHERE is_deleted = 0'
    }
    const stmt = this.db.prepare(query)
    const result = stmt.get() as any
    return result.count
  }

  private mapToDomain(row: any): JournalEntry {
    const props: JournalEntryProps = {
      id: row.id,
      syncId: row.sync_id,
      title: row.title,
      content: row.content,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
      deviceId: row.device_id,
      version: row.version,
      mood: row.mood,
      weather: row.weather,
      isFavorite: row.is_favorite === 1,
      isDeleted: row.is_deleted === 1,
      wordCount: row.word_count,
      charCount: row.char_count
    }
    return new JournalEntry(props)
  }
}
```

### File: /src/infrastructure/services/FTS5SearchService.ts

```ts
import Database from 'better-sqlite3'
import { ISearchService } from '@application/ports/services/ISearchService'
import { SearchResultDTO } from '@application/ports/services/ISearchService'

export class FTS5SearchService implements ISearchService {
  constructor(private db: Database.Database) {}

  async search(query: string, limit: number = 50): Promise<SearchResultDTO[]> {
    const sanitizedQuery = this.sanitizeQuery(query)
    const stmt = this.db.prepare(`
      SELECT 
        e.id,
        e.sync_id,
        e.title,
        snippet(entries_fts, 1, '<mark>', '</mark>', '...', 30) as snippet,
        rank as rank,
        e.created_at
      FROM entries_fts
      INNER JOIN entries e ON entries_fts.rowid = e.id
      WHERE entries_fts MATCH ?
        AND e.is_deleted = 0
      ORDER BY rank
      LIMIT ?
    `)

    const rows = stmt.all(sanitizedQuery, limit) as any[]
    return rows.map(row => ({
      id: row.id,
      syncId: row.sync_id,
      title: row.title,
      snippet: row.snippet,
      rank: row.rank,
      createdAt: new Date(row.created_at)
    }))
  }

  private sanitizeQuery(query: string): string {
    let sanitized = query.trim()
    if (/["]|\*|AND|OR|NOT/.test(sanitized)) {
      return sanitized
    }
    return `"${sanitized}"`
  }

  async rebuildIndex(): Promise<void> {
    this.db.exec('DELETE FROM entries_fts')
    const stmt = this.db.prepare(`
      INSERT INTO entries_fts(rowid, title, content, tags)
      SELECT 
        e.id,
        e.title,
        e.content,
        COALESCE(
          (SELECT GROUP_CONCAT(t.name, ' ') 
           FROM tags t
           INNER JOIN entry_tags et ON t.id = et.tag_id
           WHERE et.entry_id = e.id),
          ''
        )
      FROM entries e
      WHERE e.is_deleted = 0
    `)
    stmt.run()
  }
}
```

### File: /src/infrastructure/services/MarkdownExportService.ts

```ts
import { IExportService, ExportOptionsDTO } from '@application/ports/services/IExportService'
import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export class MarkdownExportService implements IExportService {
  constructor(private entryRepository: IEntryRepository) {}

  async exportEntries(options: ExportOptionsDTO): Promise<string> {
    const entries = await this.entryRepository.findAll({
      includeDeleted: false,
      orderBy: 'createdAt',
      orderDirection: 'DESC'
    })

    let markdown = '# Journal Export\n\n'
    markdown += `Generated on: ${new Date().toISOString()}\n\n`

    for (const entry of entries) {
      markdown += `## ${entry.title}\n\n`
      if (options.includeMetadata) {
        markdown += `**Date:** ${entry.createdAt.toISOString()}\n`
        markdown += `**Words:** ${entry.wordCount}\n`
        markdown += `**Characters:** ${entry.charCount}\n`
        if (entry.mood) markdown += `**Mood:** ${entry.mood}\n`
        if (entry.weather) markdown += `**Weather:** ${entry.weather}\n`
        markdown += '\n'
      }
      const content = this.htmlToMarkdown(entry.content)
      markdown += content + '\n\n---\n\n'
    }

    return markdown
  }

  private htmlToMarkdown(html: string): string {
    return html
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n')
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n')
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n')
      .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
      .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
      .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
      .replace(/<br[^>]*>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/\n\s*\n/g, '\n\n')
      .trim()
  }
}
```

### File: /src/infrastructure/services/FileBackupService.ts

```ts
import { IBackupService } from '@application/ports/services/IBackupService'
import { dbManager } from '@infrastructure/database/sqlite'
import fs from 'fs'
import path from 'path'

export class FileBackupService implements IBackupService {
  private backupDir: string

  constructor() {
    this.backupDir = path.join(process.cwd(), 'backups')
    this.ensureBackupDirectory()
  }

  private ensureBackupDirectory(): void {
    if (!fs.existsSync(this.backupDir)) {
      fs.mkdirSync(this.backupDir, { recursive: true })
    }
  }

  async createBackup(backupPath?: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const filename = backupPath || `journal-backup-${timestamp}.db`
    const fullPath = path.isAbsolute(filename) ? filename : path.join(this.backupDir, filename)
    await dbManager.backup(fullPath)
  }

  async restoreBackup(backupPath: string): Promise<void> {
    if (!fs.existsSync(backupPath)) {
      throw new Error(`Backup file not found: ${backupPath}`)
    }
    dbManager.close()
    const db = dbManager.getDb()
    const currentDbPath = db.name
    fs.copyFileSync(backupPath, currentDbPath)
    dbManager.initialize()
  }

  async listBackups(): Promise<string[]> {
    const files = fs.readdirSync(this.backupDir)
    return files
      .filter(file => file.endsWith('.db'))
      .map(file => path.join(this.backupDir, file))
      .sort((a, b) => fs.statSync(b).mtime.getTime() - fs.statSync(a).mtime.getTime())
  }

  async deleteBackup(backupPath: string): Promise<void> {
    if (fs.existsSync(backupPath)) {
      fs.unlinkSync(backupPath)
    }
  }
}
```

## Renderer Entry & Styles (Complete Code)

### File: /src/renderer/index.html

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:;" />
    <title>Retro Journal</title>
    
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
```

### File: /src/renderer/main.tsx

```ts
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './src/App'
import './src/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

### File: /src/renderer/src/globals.css

```css
@import './styles/design-system.css';

@tailwind base;
@tailwind components;
@tailwind utilities;

*, *::before, *::after {
  -webkit-font-smoothing: none !important;
  -moz-osx-font-smoothing: grayscale !important;
  image-rendering: pixelated !important;
  image-rendering: crisp-edges !important;
}

* {
  transition-property: none !important;
}

#root {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: var(--cga-black);
}

.ProseMirror {
  min-height: 500px;
  padding: 2rem;
  font-family: var(--font-terminal);
  font-size: 14px;
  line-height: 1.3;
  color: var(--phosphor-green);
  background: var(--cga-black);
  outline: none;
}

.ProseMirror h1 {
  font-size: 20px;
  font-weight: bold;
  color: var(--cga-light-cyan);
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 2px solid var(--cga-cyan);
  padding-bottom: 4px;
}

.ProseMirror h2 {
  font-size: 16px;
  font-weight: bold;
  color: var(--cga-light-blue);
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
}

.ProseMirror h3 {
  font-size: 14px;
  font-weight: bold;
  color: var(--cga-light-green);
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

.ProseMirror p {
  margin-bottom: 1rem;
  color: var(--phosphor-green);
}

.ProseMirror p.is-editor-empty:first-child::before {
  content: attr(data-placeholder);
  float: left;
  color: var(--cga-dark-gray);
  pointer-events: none;
  height: 0;
  font-style: italic;
  opacity: 0.5;
}

.ProseMirror strong { font-weight: bold; color: var(--cga-yellow); }
.ProseMirror em { font-style: italic; color: var(--cga-light-magenta); }
.ProseMirror code {
  background: var(--cga-dark-gray);
  padding: 2px 4px;
  font-family: var(--font-terminal);
  font-size: 12px;
  color: var(--cga-light-green);
  border: 1px solid var(--cga-green);
}

.ProseMirror blockquote {
  border-left: 4px solid var(--cga-cyan);
  padding-left: 1rem;
  margin: 1rem 0;
  font-style: italic;
  color: var(--cga-light-gray);
  background: var(--cga-dark-gray);
}

.ProseMirror ul,
.ProseMirror ol { padding-left: 1.5rem; margin-bottom: 1rem; }
.ProseMirror li { margin-bottom: 0.25rem; color: var(--phosphor-green); }
.ProseMirror li::marker { color: var(--cga-cyan); font-weight: bold; }
```

### File: /src/renderer/src/styles/design-system.css

```css
@import url('https://fonts.googleapis.com/css2?family=VT323&display=block');
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=block');

::root {
  --cga-black: #000000;
  --cga-blue: #0000AA;
  --cga-green: #00AA00;
  --cga-cyan: #00AAAA;
  --cga-red: #AA0000;
  --cga-magenta: #AA00AA;
  --cga-brown: #AA5500;
  --cga-light-gray: #AAAAAA;
  --cga-dark-gray: #555555;
  --cga-light-blue: #5555FF;
  --cga-light-green: #55FF55;
  --cga-light-cyan: #55FFFF;
  --cga-light-red: #FF5555;
  --cga-light-magenta: #FF55FF;
  --cga-yellow: #FFFF55;
  --cga-white: #FFFFFF;
  --phosphor-green: #33FF33;
  --amber-monitor: #FFB000;
  --paper-white: #F0F0E0;
  --font-system: 'VT323', 'Consolas', 'Courier New', monospace;
  --font-terminal: 'VT323', 'Consolas', 'Courier New', monospace;
  --font-ui: 'VT323', 'MS Sans Serif', monospace;
  --font-heading: 'Press Start 2P', 'Impact', monospace;
  --text-xs: 8px;
  --text-sm: 10px;
  --text-base: 12px;
  --text-lg: 14px;
  --text-xl: 16px;
  --text-2xl: 20px;
  --text-3xl: 24px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --border-width: 2px;
  --blink-speed: 530ms;
  --scanline-speed: 8s;
  --flicker-speed: 0.15s;
}

* { -webkit-font-smoothing: none !important; -moz-osx-font-smoothing: grayscale !important; font-smooth: never !important; text-rendering: optimizeSpeed !important; image-rendering: pixelated !important; image-rendering: crisp-edges !important; transition: none !important; }

body { background: var(--bg-primary); color: var(--text-primary); font-family: var(--font-system); font-size: var(--text-base); line-height: 1.2; margin: 0; padding: 0; overflow: hidden; }

body::before { content: ''; position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 9999; background: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.15) 1px, transparent 1px, transparent 2px); box-shadow: inset 0 0 100px rgba(0, 0, 0, 0.3); animation: crt-flicker var(--flicker-speed) infinite alternate; }

@keyframes crt-flicker { 0% { opacity: 0.97; } 100% { opacity: 1; } }

.crt-scanline { position: fixed; top: 0; left: 0; width: 100%; height: 2px; background: rgba(255, 255, 255, 0.1); pointer-events: none; z-index: 9998; animation: crt-scanline var(--scanline-speed) linear infinite; }
@keyframes crt-scanline { 0% { transform: translateY(-100%); } 100% { transform: translateY(100vh); } }

@keyframes phosphor-glow { 0%, 100% { text-shadow: 0 0 2px var(--phosphor-green),0 0 4px var(--phosphor-green),0 0 8px var(--phosphor-green); } 50% { text-shadow: 0 0 4px var(--phosphor-green),0 0 8px var(--phosphor-green),0 0 12px var(--phosphor-green); } }
.phosphor-glow { animation: phosphor-glow 2s ease-in-out infinite; }

@keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
.blink { animation: blink var(--blink-speed) step-end infinite; }

@keyframes boot-sequence { 0% { opacity: 0; transform: scale(0.8); } 50% { opacity: 0.5; } 100% { opacity: 1; transform: scale(1); } }
.boot-sequence { animation: boot-sequence 0.3s ease-out; }

@keyframes ascii-spinner { 0% { content: '|'; } 25% { content: '/'; } 50% { content: '-'; } 75% { content: '\\'; } 100% { content: '|'; } }
.ascii-spinner::after { content: '|'; animation: ascii-spinner 0.8s steps(4) infinite; }

@keyframes screen-shake { 0%, 100% { transform: translate(0, 0); } 10%, 30%, 50%, 70%, 90% { transform: translate(-2px, 0); } 20%, 40%, 60%, 80% { transform: translate(2px, 0); } }
.screen-shake { animation: screen-shake 0.5s; }

@keyframes typewriter { from { width: 0; } to { width: 100%; } }
.typewriter { overflow: hidden; white-space: nowrap; animation: typewriter 2s steps(40) 1s forwards; }

.cursor { display: inline-block; width: 8px; height: 14px; background: var(--text-primary); animation: cursor-blink var(--blink-speed) infinite; vertical-align: text-bottom; }
@keyframes cursor-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }

::selection { background: var(--cga-blue); color: var(--cga-white); }
::-moz-selection { background: var(--cga-blue); color: var(--cga-white); }
```

### File: /src/renderer/src/styles/ambient-animations.css

```css
@keyframes sprite-float { 0% { transform: translate(0, 0) rotate(0deg); } 100% { transform: translate(var(--dx), var(--dy)) rotate(var(--dr)); } }
@keyframes ascii-fade-in { 0% { opacity: 0; filter: blur(2px); } 100% { opacity: 0.8; filter: blur(0); } }
@keyframes ascii-fade-out { 0% { opacity: 0.8; filter: blur(0); } 100% { opacity: 0; filter: blur(2px); } }
@keyframes sparkle-fade { 0% { opacity: 0.9; transform: translateY(0) scale(1); } 50% { opacity: 0.6; transform: translateY(-8px) scale(1.2); } 100% { opacity: 0; transform: translateY(-16px) scale(0.8); } }
@keyframes pixel-fly { 0% { transform: translateX(-100vw); } 100% { transform: translateX(100vw); } }
@keyframes star-blink { 0%, 30%, 60%, 100% { opacity: 1; } 15%, 45% { opacity: 0.3; } }
@keyframes ticker-scroll { 0% { transform: translateX(100vw); } 100% { transform: translateX(-100%); } }
@keyframes flag-wave { 0%, 25%, 50%, 75%, 100% { transform: skewX(0deg); } 12.5%, 37.5%, 62.5%, 87.5% { transform: skewX(5deg); } }
@keyframes led-glow { 0%, 100% { opacity: 1; box-shadow: 0 0 4px var(--led-color); } 50% { opacity: 0.6; box-shadow: 0 0 8px var(--led-color); } }
@keyframes led-blink { 0%, 10%, 100% { opacity: 1; } 5% { opacity: 0.2; } }
@keyframes notification-enter { 0% { transform: translateY(-100%) translateX(-50%) scale(0.8); opacity: 0; } 50% { transform: translateY(10px) translateX(-50%) scale(1.05); } 100% { transform: translateY(0) translateX(-50%) scale(1); opacity: 1; } }
@keyframes notification-exit { 0% { transform: translateX(-50%) scale(1); opacity: 1; } 100% { transform: translateX(-50%) scale(0.8); opacity: 0; } }
@keyframes notification-shake { 0%, 100% { transform: translateX(-50%) translateY(0); } 10%, 30%, 50%, 70%, 90% { transform: translateX(-48%) translateY(0); } 20%, 40%, 60%, 80% { transform: translateX(-52%) translateY(0); } }
@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
@keyframes fade-in-out { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }
@keyframes slide-in-right { 0% { transform: translateX(100%); } 100% { transform: translateX(0); } }
@keyframes slide-in-left { 0% { transform: translateX(-100%); } 100% { transform: translateX(0); } }
@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes rotate { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
@keyframes twinkle { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 1; transform: scale(1.2); } }
@keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
@keyframes drift { 0% { transform: translateX(0) translateY(0); } 25% { transform: translateX(10px) translateY(-5px); } 50% { transform: translateX(0) translateY(-10px); } 75% { transform: translateX(-10px) translateY(-5px); } 100% { transform: translateX(0) translateY(0); } }

.temple-sprite { position: absolute; pointer-events: none; will-change: transform; image-rendering: pixelated; image-rendering: -moz-crisp-edges; image-rendering: crisp-edges; }
.sprite-circle { border-radius: 50%; }
.sprite-rect { border-radius: 0; }
.sprite-triangle { width: 0; height: 0; border-left: 16px solid transparent; border-right: 16px solid transparent; border-bottom: 28px solid var(--sprite-color); background: transparent; }
.sprite-cross { background: transparent; box-shadow: 0 -8px 0 var(--sprite-color), 0 8px 0 var(--sprite-color), -8px 0 0 var(--sprite-color), 8px 0 0 var(--sprite-color); }
.sprite-diamond { transform: rotate(45deg); }

.temple-sprites-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 1; }
.ascii-margin-art { position: fixed; font-family: 'VT323', monospace; font-size: 16px; line-height: 1.2; color: var(--cga-light-gray); opacity: 0.6; pointer-events: none; white-space: pre; user-select: none; z-index: 1; transition: opacity 1s ease-in-out; }
.ascii-margin-art.top-right { top: 48px; right: 16px; }
.ascii-margin-art.bottom-left { bottom: 32px; left: 16px; }
.cursor-trail-container { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 9999; }
.cursor-sparkle { position: fixed; font-family: 'VT323', monospace; font-size: 16px; pointer-events: none; user-select: none; z-index: 9999; will-change: transform, opacity; }
.activity-led-container { position: fixed; bottom: 4px; right: 4px; display: flex; gap: 8px; font-family: 'VT323', monospace; font-size: 10px; color: var(--cga-light-gray); pointer-events: none; z-index: 1000; }
.activity-led { display: flex; align-items: center; gap: 4px; }
.led-light { width: 6px; height: 6px; border-radius: 50%; background-color: var(--led-color); box-shadow: 0 0 4px var(--led-color); transition: opacity 0.05s; }
.led-light.active { opacity: 1; animation: led-glow 0.1s; }
.led-light.inactive { opacity: 0.2; }
.retro-notification { position: fixed; top: 20%; left: 50%; transform: translateX(-50%); z-index: 10000; animation: notification-enter 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55); }
.retro-notification.exiting { animation: notification-exit 0.2s ease-out forwards; }
.notification-chrome { font-family: 'VT323', monospace; font-size: 12px; line-height: 1.2; color: var(--cga-white); background: var(--cga-black); border: 2px solid var(--cga-white); padding: 8px; white-space: pre; text-align: center; }
```

## Stores (Complete Code)

### File: /src/renderer/src/store/useEntryStore.ts

```ts
import { create } from 'zustand'

interface Entry {
  id: number
  syncId: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  wordCount: number
  charCount: number
  isFavorite: boolean
  mood?: string
  weather?: string
}

interface EntryStore {
  entries: Entry[]
  currentEntry: Entry | null
  loading: boolean
  error: string | null
  loadEntries: () => Promise<void>
  createEntry: (title: string, content: string) => Promise<void>
  updateEntry: (id: number, updates: Partial<Entry>) => Promise<void>
  deleteEntry: (id: number) => Promise<void>
  setCurrentEntry: (entry: Entry | null) => void
  clearError: () => void
}

export const useEntryStore = create<EntryStore>((set) => ({
  entries: [],
  currentEntry: null,
  loading: false,
  error: null,

  loadEntries: async () => {
    set({ loading: true, error: null })
    try {
      const result = await window.api.listEntries({ 
        limit: 1000,
        orderBy: 'createdAt',
        orderDirection: 'DESC'
      })
      if (result.success) {
        set({ entries: result.data, loading: false })
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  createEntry: async (title: string, content: string) => {
    set({ loading: true, error: null })
    try {
      const result = await window.api.createEntry({ title, content })
      if (result.success) {
        const newEntry = result.data
        set(state => ({
          entries: [newEntry, ...state.entries],
          currentEntry: newEntry,
          loading: false
        }))
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  updateEntry: async (id: number, updates: Partial<Entry>) => {
    set({ loading: true, error: null })
    try {
      const result = await window.api.updateEntry({ id, ...updates })
      if (result.success) {
        set(state => ({
          entries: state.entries.map(e => 
            e.id === id ? { ...e, ...updates, updatedAt: new Date().toISOString() } : e
          ),
          currentEntry: state.currentEntry?.id === id 
            ? { ...state.currentEntry, ...updates, updatedAt: new Date().toISOString() }
            : state.currentEntry,
          loading: false
        }))
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  deleteEntry: async (id: number) => {
    set({ loading: true, error: null })
    try {
      const result = await window.api.deleteEntry(id)
      if (result.success) {
        set(state => ({
          entries: state.entries.filter(e => e.id !== id),
          currentEntry: state.currentEntry?.id === id ? null : state.currentEntry,
          loading: false
        }))
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  setCurrentEntry: (entry: Entry | null) => {
    set({ currentEntry: entry })
  },

  clearError: () => {
    set({ error: null })
  }
}))
```

### File: /src/renderer/src/store/useUIStore.ts

```ts
import { create } from 'zustand'

interface UIStore {
  sidebarOpen: boolean
  theme: 'windows-xp' | 'windows-7' | 'classic'
  fontSize: number
  autoSaveInterval: number
  toggleSidebar: () => void
  setTheme: (theme: 'windows-xp' | 'windows-7' | 'classic') => void
  setFontSize: (size: number) => void
  setAutoSaveInterval: (interval: number) => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  theme: 'windows-xp',
  fontSize: 14,
  autoSaveInterval: 5000,

  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),
  setFontSize: (fontSize) => set({ fontSize }),
  setAutoSaveInterval: (autoSaveInterval) => set({ autoSaveInterval })
}))
```

### File: /src/renderer/src/store/useSearchStore.ts

```ts
import { create } from 'zustand'

interface SearchResult {
  id: number
  syncId: string
  title: string
  snippet: string
  rank: number
  createdAt: Date
}

interface SearchStore {
  query: string
  results: SearchResult[]
  loading: boolean
  error: string | null
  setQuery: (query: string) => void
  search: (query: string) => Promise<void>
  clearResults: () => void
  clearError: () => void
}

export const useSearchStore = create<SearchStore>((set, get) => ({
  query: '',
  results: [],
  loading: false,
  error: null,

  setQuery: (query: string) => set({ query }),

  search: async (query: string) => {
    if (!query.trim()) {
      set({ results: [], loading: false })
      return
    }
    set({ loading: true, error: null })
    try {
      const result = await window.api.searchEntries(query, 50)
      if (result.success) {
        set({ results: result.data, loading: false })
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  clearResults: () => set({ results: [] }),
  clearError: () => set({ error: null })
}))
```

## Core UI Components (Complete Code)

### File: /src/renderer/src/components/layout/TitleBar.tsx

```tsx
import React from 'react';

export const TitleBar: React.FC = () => {
  return (
    <div className="retro-title-bar">
      <div 
        className="flex items-center justify-between px-1 py-0"
        style={{
          height: '24px',
          background: '#FFFFFF',
          border: '2px solid #000000',
          boxShadow: 'inset -1px -1px 0 #CCCCCC, inset 1px 1px 0 #FFFFFF',
          fontFamily: 'var(--font-system)'
        }}
      >
        <div className="flex items-center gap-1">
          <div 
            className="retro-icon"
            style={{
              width: '16px', height: '16px', imageRendering: 'pixelated',
              background: '#000000', border: '1px solid #000000', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '10px',
              color: '#FFFFFF', fontWeight: 'bold'
            }}
          >
            J
          </div>
          <span 
            style={{
              fontFamily: 'var(--font-system)', fontSize: '12px', color: '#000000',
              textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold'
            }}
          >
            RETRO JOURNAL v1.0
          </span>
        </div>

        <div className="flex gap-0">
          <button onClick={() => window.api.minimizeWindow()} className="retro-window-button" style={{
            width: '16px', height: '16px', border: '2px outset var(--cga-light-gray)',
            background: 'var(--cga-light-gray)', color: 'var(--cga-black)', fontSize: '10px', lineHeight: '1', padding: '0',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-system)', fontWeight: 'bold', cursor: 'pointer'
          }} onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'} onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}>_</button>
          <button onClick={() => window.api.maximizeWindow()} className="retro-window-button" style={{
            width: '16px', height: '16px', border: '2px outset var(--cga-light-gray)', background: 'var(--cga-light-gray)', color: 'var(--cga-black)', fontSize: '12px',
            lineHeight: '1', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-system)', fontWeight: 'bold', cursor: 'pointer', marginLeft: '2px'
          }} onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'} onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}>□</button>
          <button onClick={() => window.api.closeWindow()} className="retro-window-button" style={{
            width: '16px', height: '16px', border: '2px outset var(--cga-light-gray)', background: 'var(--cga-light-gray)', color: 'var(--cga-black)',
            fontSize: '14px', lineHeight: '1', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-system)', fontWeight: 'bold', cursor: 'pointer', marginLeft: '2px'
          }} onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'} onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}>×</button>
        </div>
      </div>

      <div className="flex items-center" style={{ height: '20px', background: 'var(--cga-light-gray)', borderBottom: '2px solid var(--cga-dark-gray)', padding: '0 4px', fontFamily: 'var(--font-system)' }}>
        <MenuButton label="File" />
        <MenuButton label="Edit" />
        <MenuButton label="View" />
        <MenuButton label="Help" />
        <div className="flex-1" />
        <div style={{ fontSize: '10px', color: 'var(--cga-black)', fontFamily: 'var(--font-terminal)' }}>
          <span className="blink" style={{ color: 'var(--cga-green)' }}>●</span> READY
        </div>
      </div>
    </div>
  );
};

const MenuButton: React.FC<{ label: string }> = ({ label }) => {
  const [isPressed, setIsPressed] = React.useState(false);
  return (
    <button onMouseDown={() => setIsPressed(true)} onMouseUp={() => setIsPressed(false)} onMouseLeave={() => setIsPressed(false)} style={{
      fontFamily: 'var(--font-system)', fontSize: '11px', color: 'var(--cga-black)', background: isPressed ? 'var(--cga-dark-gray)' : 'transparent',
      border: 'none', padding: '2px 8px', cursor: 'pointer', textDecoration: isPressed ? 'none' : 'underline', textDecorationStyle: 'dotted', fontWeight: 'bold'
    }}>{label}</button>
  );
};
```

### File: /src/renderer/src/components/layout/Sidebar.tsx

```tsx
import React from 'react'
import { useEntryStore } from '@/store/useEntryStore'

interface SidebarProps { onNewEntry: () => void }

export const Sidebar: React.FC<SidebarProps> = ({ onNewEntry }) => {
  const { entries, currentEntry, setCurrentEntry } = useEntryStore()
  return (
    <aside style={{ width: '288px', height: '100%', background: 'var(--cga-black)', borderRight: '2px solid var(--cga-white)', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-system)' }}>
      <div style={{ padding: 'var(--space-3)', borderBottom: '2px solid var(--cga-cyan)', color: 'var(--cga-light-cyan)', fontFamily: 'var(--font-terminal)', fontSize: '10px', lineHeight: '1.1', whiteSpace: 'pre', background: 'var(--cga-dark-gray)' }}>
        {`╔═══════════════════════╗\n║  JOURNAL NAVIGATOR   ║\n╚═══════════════════════╝`}
      </div>
      <div style={{ padding: 'var(--space-2)' }}>
        <button onClick={onNewEntry} style={{ width: '100%', height: '32px', background: 'var(--cga-green)', color: 'var(--cga-black)', border: '2px outset var(--cga-light-green)', fontFamily: 'var(--font-system)', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '1px' }} onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'} onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}>
          [+] NEW ENTRY
        </button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-1)', background: 'var(--cga-dark-gray)' }}>
        {entries.length === 0 ? (
          <div style={{ color: 'var(--cga-light-gray)', fontSize: '11px', padding: 'var(--space-2)', textAlign: 'center', fontFamily: 'var(--font-terminal)' }}>
            &gt; NO ENTRIES FOUND_
            <span className="cursor" />
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} onClick={() => setCurrentEntry(entry)} style={{ padding: 'var(--space-2)', marginBottom: 'var(--space-1)', background: entry.id === currentEntry?.id ? 'var(--cga-cyan)' : 'var(--cga-black)', color: entry.id === currentEntry?.id ? 'var(--cga-black)' : 'var(--cga-white)', border: '2px solid', borderColor: entry.id === currentEntry?.id ? 'var(--cga-light-cyan)' : 'var(--cga-dark-gray)', cursor: 'pointer', fontFamily: 'var(--font-system)', fontSize: '11px' }}>
              <div style={{ fontSize: '10px', marginBottom: '2px', color: entry.id === currentEntry?.id ? 'var(--cga-dark-gray)' : 'var(--cga-light-gray)', fontFamily: 'var(--font-terminal)' }}>
                [{new Date(entry.createdAt).toLocaleDateString('en-US', { year: '2-digit', month: '2-digit', day: '2-digit' })}]
              </div>
              <div style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>{entry.title || 'UNTITLED ENTRY'}</div>
              <div style={{ fontSize: '9px', marginTop: '2px', color: entry.id === currentEntry?.id ? 'var(--cga-dark-gray)' : 'var(--cga-light-gray)', fontFamily: 'var(--font-terminal)' }}>
                {entry.wordCount} WORDS • {entry.charCount} CHARS
              </div>
              {entry.isFavorite && (
                <div style={{ fontSize: '10px', color: entry.id === currentEntry?.id ? 'var(--cga-dark-gray)' : 'var(--cga-yellow)', marginTop: '2px', fontFamily: 'var(--font-terminal)' }}>
                  ★ FAVORITE
                </div>
              )}
            </div>
          ))
        )}
      </div>
      <div style={{ padding: 'var(--space-2)', borderTop: '2px solid var(--cga-cyan)', background: 'var(--cga-blue)', color: 'var(--cga-white)', fontSize: '10px', fontFamily: 'var(--font-terminal)', textAlign: 'center' }}>
        &gt; {entries.length} ENTRIES LOADED
        <div className="text-blink" style={{ marginTop: '4px', color: 'var(--cga-yellow)' }}>
          ▐ READY
        </div>
      </div>
    </aside>
  )
}
```

### File: /src/renderer/src/components/editor/Editor.tsx

```tsx
import React, { useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Markdown } from '@tiptap/markdown'
import Placeholder from '@tiptap/extension-placeholder'
import CharacterCount from '@tiptap/extension-character-count'
import Typography from '@tiptap/extension-typography'
import { useEntryStore } from '@/store/useEntryStore'

interface EditorProps { entryId: number | null; initialContent?: string; onUpdate?: (content: string, wordCount: number) => void }

export const Editor: React.FC<EditorProps> = ({ entryId, initialContent = '', onUpdate }) => {
  const { updateEntry } = useEntryStore()
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Markdown.configure({ html: true, transformPastedText: true, transformCopiedText: true }),
      Placeholder.configure({ placeholder: 'Start writing your journal entry...' }),
      CharacterCount,
      Typography
    ],
    content: initialContent,
    editorProps: { attributes: { class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none min-h-[400px] p-4' } },
    onUpdate: ({ editor }) => {
      const content = editor.getHTML()
      const wordCount = editor.storage.characterCount.words()
      if (onUpdate) onUpdate(content, wordCount)
      if (entryId) {
        const timeoutId = setTimeout(() => { updateEntry(entryId, { content }) }, 2000)
        return () => clearTimeout(timeoutId)
      }
    }
  })

  useEffect(() => { if (editor && initialContent !== editor.getHTML()) { editor.commands.setContent(initialContent) } }, [initialContent, editor])
  if (!editor) return null
  return (
    <div className="window-body h-full overflow-auto">
      <EditorContent editor={editor} />
      <div className="status-bar px-2 py-1 text-xs text-gray-600 border-t border-gray-400">
        Words: {editor.storage.characterCount.words()} | Characters: {editor.storage.characterCount.characters()}
      </div>
    </div>
  )
}
```

### File: /src/renderer/src/components/editor/EditorContainer.tsx

```tsx
import React from 'react'
import { Editor } from './Editor'
import { useEntryStore } from '@/store/useEntryStore'

export const EditorContainer: React.FC = () => {
  const { currentEntry, updateEntry } = useEntryStore()
  if (!currentEntry) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cga-black)', color: 'var(--phosphor-green)', fontFamily: 'var(--font-terminal)', fontSize: '14px', lineHeight: 1.3 }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <div style={{ fontFamily: 'var(--font-terminal)', fontSize: '10px', lineHeight: 1.1, whiteSpace: 'pre', color: 'var(--cga-light-cyan)', marginBottom: 'var(--space-6)' }}>
            {`╔══════════════════════════════════╗\n║        RETRO JOURNAL v1.0        ║\n║     ═══════════════════════      ║\n║                                ║\n║    YOUR PERSONAL TERMINAL      ║\n║   WRITING SPACE ON THE NET     ║\n║                                ║\n╚══════════════════════════════════╝`}
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--cga-light-cyan)', marginBottom: 'var(--space-3)', textTransform: 'uppercase', letterSpacing: '2px', fontFamily: 'var(--font-heading)' }}>INITIALIZE NEW ENTRY</h2>
          <p style={{ fontSize: '12px', color: 'var(--cga-light-gray)', marginBottom: 'var(--space-6)', fontFamily: 'var(--font-terminal)' }}>
            &gt; Select entry from Navigator<br />
            &gt; Or create new entry to begin
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', background: 'var(--cga-dark-gray)', border: '2px solid var(--cga-green)', fontFamily: 'var(--font-terminal)', fontSize: '10px' }}>
            <div className="blink" style={{ color: 'var(--cga-green)' }}>●</div>
            <span style={{ color: 'var(--cga-white)' }}>SYSTEM READY</span>
          </div>
        </div>
      </div>
    )
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => { updateEntry(currentEntry.id, { title: e.target.value }) }
  const handleToggleFavorite = () => { updateEntry(currentEntry.id, { isFavorite: !currentEntry.isFavorite }) }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--cga-black)', border: '2px inset var(--cga-dark-gray)' }}>
      <div style={{ background: 'var(--cga-dark-gray)', padding: 'var(--space-1)', borderBottom: '2px solid var(--cga-cyan)', fontFamily: 'var(--font-terminal)', fontSize: '11px', color: 'var(--cga-white)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>&gt; TERMINAL MODE ACTIVE</span>
        <span className="blink" style={{ color: 'var(--cga-green)' }}>█</span>
      </div>
      <div style={{ padding: 'var(--space-4)', borderBottom: '2px solid var(--cga-dark-gray)', background: 'var(--cga-dark-gray)', display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
        <input type="text" value={currentEntry.title} onChange={handleTitleChange} placeholder="UNTITLED_ENTRY.TXT" style={{ flex: 1, fontSize: '16px', fontWeight: 'bold', color: 'var(--cga-white)', background: 'transparent', border: 'none', borderBottom: '2px solid transparent', outline: 'none', fontFamily: 'var(--font-system)', textTransform: 'uppercase', letterSpacing: '1px', padding: 'var(--space-1)' }} onFocus={(e) => e.target.style.borderBottomColor = 'var(--cga-cyan)'} onBlur={(e) => e.target.style.borderBottomColor = 'transparent'} />
        <button onClick={handleToggleFavorite} style={{ width: '32px', height: '32px', border: '2px outset var(--cga-light-gray)', background: currentEntry.isFavorite ? 'var(--cga-yellow)' : 'var(--cga-light-gray)', color: 'var(--cga-black)', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-system)' }} onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'} onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'} title={currentEntry.isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
          {currentEntry.isFavorite ? '★' : '☆'}
        </button>
      </div>
      <div style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--cga-blue)', borderBottom: '2px solid var(--cga-dark-gray)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)', fontSize: '10px', fontFamily: 'var(--font-terminal)', color: 'var(--cga-white)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><span style={{ color: 'var(--cga-light-cyan)' }}>ID:</span><span>{currentEntry.id}</span></div>
        <span>•</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><span style={{ color: 'var(--cga-light-green)' }}>DATE:</span><span>{new Date(currentEntry.createdAt).toLocaleDateString()}</span></div>
        <span>•</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><span style={{ color: 'var(--cga-yellow)' }}>WORDS:</span><span>{currentEntry.wordCount}</span></div>
        <span>•</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><span style={{ color: 'var(--cga-light-magenta)' }}>CHARS:</span><span>{currentEntry.charCount}</span></div>
      </div>
      <div style={{ flex: 1, overflow: 'auto', position: 'relative', background: 'var(--cga-black)' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', background: 'repeating-linear-gradient(0deg, rgba(51,255,51,0.05), rgba(51,255,51,0.05) 2px, transparent 2px, transparent 4px)', zIndex: 1 }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Editor entryId={currentEntry.id} initialContent={currentEntry.content} />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '40px', background: 'var(--cga-dark-gray)', borderRight: '2px solid var(--cga-cyan)', fontFamily: 'var(--font-terminal)', fontSize: '12px', color: 'var(--cga-light-gray)', padding: '16px 4px', textAlign: 'right', lineHeight: '1.3', userSelect: 'none', zIndex: 3 }}>
          {Array.from({ length: 50 }, (_, i) => (<div key={i}>{String(i + 1).padStart(3, '0')}</div>))}
        </div>
      </div>
      <div style={{ padding: 'var(--space-1) var(--space-4)', borderTop: '2px solid var(--cga-dark-gray)', background: 'var(--cga-dark-gray)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '10px', fontFamily: 'var(--font-terminal)', color: 'var(--cga-light-gray)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
            <div className="blink" style={{ color: 'var(--cga-green)' }}>●</div>
            <span>AUTO-SAVED</span>
          </div>
          <span>•</span>
          <span>LAST EDIT: {new Date(currentEntry.updatedAt).toLocaleTimeString()}</span>
        </div>
        <div style={{ color: 'var(--cga-yellow)' }}>&gt; SYSTEM OPERATIONAL</div>
      </div>
    </div>
  )
}
```

### File: /src/renderer/src/components/entries/EntryCard.tsx

```tsx
import React from 'react'

interface EntryCardProps { entry: { id: number; title: string; createdAt: string; wordCount: number; isFavorite: boolean }; isActive: boolean; onClick: () => void }

export const EntryCard: React.FC<EntryCardProps> = ({ entry, isActive, onClick }) => {
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  return (
    <div onClick={onClick} className={`p-3 rounded cursor-pointer transition-colors ${isActive ? 'bg-blue-100 border border-blue-300' : 'hover:bg-gray-100 border border-transparent'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-gray-900 truncate">{entry.title}</h4>
          <p className="text-xs text-gray-500 mt-1">{formatDate(entry.createdAt)} • {entry.wordCount} words</p>
        </div>
        {entry.isFavorite && (<span className="text-yellow-500 text-sm ml-2">★</span>)}
      </div>
    </div>
  )
}
```

### File: /src/renderer/src/components/ui/Button.tsx

```tsx
import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', size = 'md', className = '', children, ...props }) => {
  const baseStyles = 'rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
  const variantStyles = {
    primary: 'text-white bg-gradient-to-r from-coral-blush to-sunset-orange hover:from-sunset-orange hover:to-coral-blush shadow-md hover:shadow-lg',
    secondary: 'text-deep-purple bg-white/60 hover:bg-white/80 shadow-md',
    ghost: 'text-deep-purple hover:bg-white/20'
  }
  const sizeStyles = { sm: 'py-2 px-3 text-sm', md: 'py-3 px-4', lg: 'py-4 px-6 text-lg' }
  return (
    <button className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`} {...props}>{children}</button>
  )
}
```


