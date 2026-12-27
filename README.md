# workshop

A landing page for my AI projects.

```bash
pnpm install
pnpm dev
```

## Deploy

The site is static and runs on Cloudflare Workers static assets at
`https://workshop.mailuan.app`. Workers Builds publishes every merge to `master`.

Owner steps, once:

1. In the Cloudflare dashboard, check that `mailuan.app` is listed and **Active**. If it
   was bought somewhere else, add it and change the nameservers at the registrar first.
2. In DNS, check that no record exists for `workshop`. Do not create one by hand: the
   deploy creates it, with the certificate.
3. After this setup is merged: in Workers & Pages, create an application from this
   GitHub repository.
   - Name: `workshop`
   - Production branch: `master`
   - Build command: `pnpm lint && pnpm typecheck && pnpm build`
   - Deploy command: `pnpm exec wrangler deploy`
   - Builds for other branches: off

`pnpm deploy` builds and publishes from your own computer.
