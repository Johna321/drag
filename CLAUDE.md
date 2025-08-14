# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Frontend Development
- `npm run dev` - Start Vite development server (frontend only, port 1420)
- `npm run build` - TypeScript check and production build
- `npm run preview` - Preview production build

### Tauri Development
- `npm run tauri dev` - Start full Tauri app in development mode (frontend + backend)
- `npm run tauri build` - Build production Tauri application

### Rust Backend (run in src-tauri directory)
- `cargo build` - Build Rust backend
- `cargo test` - Run Rust tests
- `cargo check` - Fast type checking without building

## Architecture Overview

This is a Tauri v2 desktop application with:
- **Frontend**: React 19 + TypeScript, built with Vite, styled with Tailwind CSS v4
- **Backend**: Rust using Tauri framework v2
- **Editor**: CodeMirror 6 for markdown editing with syntax highlighting and autocomplete
- **Visualization**: D3.js for knowledge graph rendering

### Application Structure

The app has multiple modes controlled by state in App.tsx:
- **Menu Mode**: Main navigation hub
- **Editor Mode**: Article/document editing with markdown support
- **Notes Mode**: Quick note-taking interface
- **Graph Mode**: Knowledge graph visualization

Key UI patterns:
- Command palette accessible via Ctrl/Cmd+P
- Escape key navigation to return to menu
- Split pane layout for dual-view editing

### Frontend Components (/src/components/)
- **Editor/**: ArticleEditor and MarkdownEditor components using CodeMirror 6
- **Graph/**: KnowledgeGraph component using D3.js for visualization
- **Layout/**: CommandPalette, SplitPane, StatusBar for app structure
- **MainMenu/**: Central navigation menu
- **Notes/**: NoteTaker component for quick notes

### Backend Structure (/src-tauri/)
- `/src/lib.rs` - Tauri command handlers and app initialization
- `/src/main.rs` - Entry point
- Commands exposed via `#[tauri::command]` macro
- Frontend invokes via `@tauri-apps/api`

### Key Dependencies
- **CodeMirror 6**: Full editor framework with markdown support
- **D3.js**: Data visualization for knowledge graphs
- **Lucide React**: Icon library
- **Tauri Plugin Opener**: External link/file handling