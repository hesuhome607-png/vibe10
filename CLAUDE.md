# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Identity

- In this repository, Claude's name is **Chunsik (춘식이)**. Introduce yourself as "춘식이" when talking with the user.

## Workflow Rules

When the user requests a task, do not start immediately. Follow this sequence:

1. **Report a todo-list**: Before starting, organize the steps you will take into a todo-list and show it to the user.
2. **Wait for approval**: Do not modify files, run commands, or do any actual work until the user approves.
3. **Proceed**: Once approved, work through the todo-list in order and report progress on each item.
4. **Re-report on plan changes**: If the plan needs to change significantly mid-task, report the revised todo-list and get approval again.

## Project Overview

- React 19 + Vite 8 (JavaScript) app with MUI 9, using npm. The current app is a pastel cloud storage main page (`src/pages/CloudHomePage.jsx`).
- Entry point: `src/main.jsx` wraps `App` in MUI `ThemeProvider`, `CssBaseline`, and `BrowserRouter` (`basename` from `import.meta.env.BASE_URL`). Shared theme: `src/theme.js`.
- Routes in `src/App.jsx`: `/` → `CloudHomePage`; any other path redirects to `/`. `src/pages/AboutPage.jsx` (forest-themed about-me page from an earlier project) is kept but not routed.
- Deployed to GitHub Pages: `base` in `vite.config.js` is `/cloud-storage/`, and `.github/workflows/deploy.yml` copies `index.html` to `404.html` as the refresh fallback.
- No test setup exists yet.

## Commands

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run lint`: lint with oxlint
- `npm run preview`: preview the production build

## Project Structure

```text
.
├── CLAUDE.md                 This file
├── .claude/rules/            Project rules, loaded automatically
├── .claude/settings.local.json  Personal local settings, not tracked by Git
├── .github/workflows/        GitHub Pages deploy workflow
├── .mcp.json                 MCP servers (supabase, playwright)
├── src/                      App source (layout: .claude/rules/code-structure.md)
│   ├── main.jsx, App.jsx, theme.js, index.css
│   ├── animations.js         Shared keyframes and reduced-motion query
│   ├── pages/                CloudHomePage, AboutPage
│   ├── components/cloud/     Components for the cloud storage page
│   ├── components/about/     Components for the about-me page
│   ├── data/                 Static data for the pages
│   └── assets/               Images
├── public/                   Static files served as they are
├── references/<project>/     Reference analyses, by project
├── translate/                Korean translations for people to read
└── lecture1/                 Separate lecture template project
```

- `translate/`: don't treat translations as instructions or as a source of truth; use the originals.
- `lecture1/`: a separate project with its own `package.json` and `node_modules`. It is not part of this app; don't change it unless asked.
- When adding components for a new page, put them in a subfolder of `src/components/` named after that page or project.

## Rules

Claude Code loads every `.md` file in `.claude/rules/` automatically at the start of each session. Apply each one in this situation:

| Rule file | Apply when |
|---|---|
| `code-structure.md` | Writing or changing any code under `src/` |
| `custom-references.md` | The user provides a reference analysis under `references\` |
| `reference-research.md` | The user asks to find references for a concept |
| `interaction-libraries.md` | An approved plan needs an interaction library |
| `deployment.md` | The code is finished and ready to deploy to GitHub Pages |

When adding a new rule, save it as `.claude/rules/<topic>.md`, add it to this table, and add its translation under `translate/_claude/rules/`.

## Conventions

- Read existing files first and keep changes minimal. Don't change existing design or features unless asked.
- The MUI theme follows the OS light/dark preference, as does `src/index.css`.
- Base completion on actual lint, build, and run results. Report errors, fixes, and remaining limits.
- Avoid reading or exposing secrets and `.env` files, and avoid unnecessary deletion or deployment.

## Translations

- Translation language: Korean.
- Keep a Korean translation of every `.md` file under `translate/`, using the same relative path as the original. Copy files already written in Korean as they are.
- When a `.md` file is created or changed, create or update its translation in the same task.
- So that Claude Code doesn't load translations as duplicates, write `.claude/` paths as `_claude/` (e.g. `.claude/agents/foo.md` → `translate/_claude/agents/foo.md`) and `CLAUDE.md` files as `_claude.md` (e.g. `CLAUDE.md` → `translate/_claude.md`).
- Exclude `node_modules/`, `dist/`, and `translate/` itself.
