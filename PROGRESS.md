# Progress

Read this first. Update it after each task. Keep it under 40 lines: replace old lines, do
not add a diary.

## Now (2026-12-28)

| Issue | State |
| --- | --- |
| #2 Cloudflare deploy | Live. PR #16 merged, but its deploy failed: Actions secrets missing |
| #9 Assistant page | Merged (PR #13) |
| #4 Ask button | Merged (PR #14). Open until the test email is sent |
| #7 SEO | Not started. No sitemap, canonical or sharing tags yet |
| #10 Screenshots or video | Not started |

## Owner to do

- #2: add the two Actions secrets (README, Deploy), then rerun the failed run.
- #4: `content.ts` uses a Gmail address, the issue answer says hello@mailuan.app
  (no MX record yet). Decide, then send one test email from the button, and keep a private count of messages.

## Notes

- #7: `wrangler dev` answers `/team-chat-assistant` with a 307 to the slash form. Pick one
  address form there.
