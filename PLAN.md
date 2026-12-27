# Plan: landing page

Status: **built on `feat/landing-page`, waiting for review.**

## Now

One landing page that shows my AI projects. The look is in [DESIGN.md](DESIGN.md).

| Section | Content |
| --- | --- |
| Announcement bar and navigation | Logo, links that scroll to sections |
| Hero | Headline, one paragraph, button to the projects |
| Ticker | Short phrases that scroll |
| Projects | Cards: name, short description, tech, price, "Coming soon" button |
| How it works | Three numbered steps |
| FAQ | A few questions that open |
| Footer | Links and tagline |

- Static site: Nuxt (Vue), Tailwind.
- The team chat assistant is real and has its own page at `/team-chat-assistant`. The
  other projects are made-up data.
- Visitors ask about the assistant with an email link. No form sends anything.
- Hosted on Cloudflare Workers static assets at `workshop.mailuan.app`.
- No database, sign in, payments or forms.

**Done when:** it looks right at 390px and 1280px, you approve it, and lint, typecheck
and build pass.

## Later

A page for each further project, buying, sign in and admin. Planned when you ask.

## Still open

- Keep this repository public? It is MIT licensed, so anyone may copy the code.
- Which real projects to show, when you want to replace the made-up ones.
