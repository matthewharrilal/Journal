# Retro Journal

A nostalgic Electron desktop journaling application with an authentic Windows XP/7 aesthetic. Features rich text editing, full-text search, ambient animations, and local-first privacy with no cloud dependencies.

## Features

- **Rich text editing** with TipTap editor and markdown support
- **Full-text search** with SQLite FTS5 and highlighting
- **Ambient animations** and retro visual effects
- **Local-first storage** with SQLite database
- **Tag-based organization** and entry management
- **Export capabilities** (Markdown, JSON, CSV)
- **Automated backups** with file rotation
- **Retro UI** with authentic Windows XP/7 styling
- **Privacy-focused** - all data stays local

## Tech Stack

- **Runtime**: Electron 32.2.0
- **Frontend**: React 18.3.0 + TypeScript 5.6.0
- **State**: Zustand 4.5.0
- **Styling**: Tailwind CSS 3.4.0
- **Editor**: TipTap 3.7.2
- **Database**: better-sqlite3 11.5.0 + Drizzle ORM 0.33.0
- **Build**: Electron-Vite 2.3.0
- **Architecture**: Clean Architecture

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd retro-journal
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

### Building

Build for production:
```bash
npm run build
```

Package for distribution:
```bash
npm run dist
```

## Project Structure

```
src/
├── main/                    # Electron main process
├── preload/                 # Security bridge scripts
├── renderer/               # React UI application
│   ├── components/         # UI components
│   │   ├── ambient/        # Retro animations & effects
│   │   ├── editor/         # Rich text editor
│   │   └── ui/             # Reusable UI components
│   └── store/              # Zustand state management
├── domain/                 # Business logic & entities
├── application/            # Use cases & interfaces
└── infrastructure/         # Database & external services
```

## Key Features

- **Ambient System**: Dynamic retro animations, creatures, and environmental effects
- **Rich Editor**: TipTap-based editor with markdown support
- **Search**: Full-text search with SQLite FTS5
- **Clean Architecture**: Separation of concerns with domain-driven design

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run E2E tests
- `npm run lint` - Check code quality
- `npm run format` - Format code
- `npm run dist` - Package for distribution

### Code Quality

- ESLint + TypeScript strict mode
- Prettier for code formatting
- Vitest for unit testing
- Playwright for E2E testing

## License

MIT License
