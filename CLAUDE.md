# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

Personal portfolio site for Christos Karagiannis (DevOps & Cloud Engineer). Static page built with Vite, deployed to S3 behind CloudFront. No server, no API.

## Commands

- `npm install`: install dependencies
- `npm run dev`: dev server at http://localhost:5173
- `npm run build`: static build to `dist/` (`base: "./"`, so paths are relative)
- `npm run preview`: serve the built `dist/`

There are no tests or linters configured.

## Architecture

One static page. See `README.md` for the design rules.

- `src/data.js`: all site content. Edit words here, not in the page. Keep it in line with the CV in `public/`.
- `src/Page.jsx`: the page. `vite.config.js` renders it to HTML at build time, so it is never hydrated: no hooks or event handlers in it.
- `src/dive.js`: all behaviour in the browser, plain JavaScript.
- `src/index.css`: all styles, plain CSS with custom properties on `:root`. Fonts are self-hosted through `@fontsource`.
- Old addresses `#/guides` and `#/projects` are redirected in `dive.js`.

The earlier "Schematic" design system was removed with the redesign. It is in the git history before the `redesign` branch.

## Subagents (`.claude/agents/`)

`orchestrator` routes non-trivial work and always sandwiches it between `senior-dev` (plan + trim) and `reviewer` (verdict), with `token-manager` as a lean-usage pass. There are no domain specialists yet — add one per area (e.g. design, content) once the site has real structure to specialize around.
