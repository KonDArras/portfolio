# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

Personal portfolio site for Christos Karagiannis (DevOps & Cloud Engineer). Static pages built with Vite, deployed to S3 behind CloudFront. No server, no API.

**[PROGRESS.md](PROGRESS.md) says where we are.** Update it whenever something is built, fixed or deployed, then run
`npm run progress`: it builds `progress.html`, the page the user reads. Never edit the HTML. The user's own tasks are in
[YOUR-STEPS.md](YOUR-STEPS.md).

## Rules

- **This repo is public, and client work is anonymous.** For the clinic, law and woodworking projects: no names, places, addresses,
  domains, repo names or screenshots, on the site or in any file, comment or commit message here.
- Never invent facts about Christos or a project.

## Commands

- `npm install`: install dependencies
- `npm run dev`: dev server at http://localhost:5173
- `npm run build`: static build to `dist/` (`base: "./"`, so paths are relative)
- `npm run preview`: serve the built `dist/`
- `npm run progress`: rebuilds `progress.html`

There are no tests or linters configured.

## Architecture

Static HTML pages, one file each (`experience.html`, `project-karachat.html`). The design is in
[docs/superpowers/specs](docs/superpowers/specs/2026-12-31-professional-site-design.md).

- `src/data.js`: all site content. Keep work history, skills and certificates in line with the CV in `public/`.
- `src/pages.jsx`: every page. The list at the end sets each file name, title and description.
- `src/Diagram.jsx`: draws a project's architecture from its `diagram` in `data.js`: sideways, or top to bottom on phones.
- `vite.config.js`: renders the pages to HTML at build time into the template `index.html`. Nothing is hydrated: no hooks or event handlers.
- `src/index.css`: all styles. Moving between pages uses the browser's own View Transitions, matched by `view-transition-name`.
- `src/redirect.js`: the only script visitors get. It sends links from earlier versions (`#/projects/<id>`, `#/guides`) to the new pages.

## Look

For recruiters: facts first, then Download CV. Near-white `--paper`, `--ink` text, dusk `--blue`, and `--apricot` only for the CV button and the main
path in a drawing. One font, Archivo. The diagrams are the one loud element. No themes or games: the user rejected the die and the freedive as not
professional enough, and a single long page. The photo is a plain portrait with rounded corners. No new colours without asking.

## Subagents (`.claude/agents/`)

`orchestrator` routes non-trivial work and always sandwiches it between `senior-dev` (plan + trim) and `reviewer` (verdict), with `token-manager` as a lean-usage pass. There are no domain specialists yet — add one per area (e.g. design, content) once the site has real structure to specialize around.
