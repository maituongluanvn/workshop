# Project
A landing page that shows the owner's AI projects. The shown name, "AI Shelf", is a placeholder.
Selling them comes later. Scope: PLAN.md.

# Stack
- Static site: Nuxt, Vue 3 (script setup), TypeScript strict, Tailwind 4
- pnpm, Node 24
- Hosting: Cloudflare Workers static assets (wrangler.jsonc), no Worker script

No database, sign in, payments or server code. Do not add them until the owner asks.

# Commands
pnpm install, then pnpm dev | lint | typecheck | build (static files in .output/public).
pnpm deploy publishes the live site: run it only when the owner asks.

# Rules
1. Read DESIGN.md before any UI work. Use its tokens. Components never contain a hex value.
2. Take the reference site's layout and style only. Never its name, logo, text,
   images, quotes, badges or font files.
3. This repository is public: never commit secrets, saved third-party pages or
   files that are for sale.
4. Shown text is in app/data/: projects in projects.ts, the rest in content.ts. Only a
   project with its own page is real; the others are made-up examples.
5. No form sends anything, and no button pretends to buy.
6. Keep it simple. Add a library or a file only when the page needs it.

# Working method
- Read PROGRESS.md first. Do not re-read issues or files that it already answers.
- After each task, update PROGRESS.md (current state only, under 40 lines, no private data).
- Read only the files the task needs. Use subagents only when the owner asks.
- Check current Nuxt and Tailwind docs before using an API.
- Finish only when lint, typecheck and build pass, and you have looked at the page
  at 390px and 1280px. Report what you saw.
