# workshop

A landing page for my AI projects.

```bash
pnpm install
pnpm dev
```

## Deploy

The site is static and runs on Cloudflare Workers static assets at
`https://workshop.mailuan.app`. GitHub Actions (`.github/workflows/deploy.yml`) checks every
pull request and publishes every push to `master`.

Owner steps, once, before the first merge:

1. In the Cloudflare dashboard, create an API token from the **Edit Cloudflare Workers**
   template. Limit it to your account and the `mailuan.app` zone.
2. In the GitHub repository, under Settings > Secrets and variables > Actions, add:
   - `CLOUDFLARE_API_TOKEN`: the token from step 1
   - `CLOUDFLARE_ACCOUNT_ID`: your account ID (`pnpm exec wrangler whoami` shows it)

Do not also connect the repository to Cloudflare Workers Builds, or each merge deploys twice.

`pnpm run deploy` builds and publishes from your own computer.
