# Deploy Suzcare to Cloudflare

This app is preconfigured for **Cloudflare Workers** (via Nitro). No extra setup needed.

## One-time setup

1. Create a free Cloudflare account: https://dash.cloudflare.com/sign-up
2. Install deps once: `bun install` (or `npm install`)

## Deploy

```bash
bun run deploy
```

That's it. The first run opens a browser to log in to Cloudflare, then builds and uploads your site. Every following deploy is just the same one command.

## Environment variables

Your `.env` values (Supabase URL / key, etc.) need to also live in Cloudflare. Set them once:

```bash
bunx wrangler secret put VITE_SUPABASE_URL
bunx wrangler secret put VITE_SUPABASE_PUBLISHABLE_KEY
```

Paste the value from `.env` when prompted. Re-run only if a value changes.

## Custom domain

In the Cloudflare dashboard: **Workers & Pages → suzcare → Settings → Domains & Routes → Add Custom Domain**.
