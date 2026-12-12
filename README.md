# LuxQualityShop

Next.js site deployed to **Cloudflare Workers** with [OpenNext](https://opennext.js.org/cloudflare).

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

For a production-like preview in the Cloudflare runtime, copy `.dev.vars.example`
to `.dev.vars`, fill in the values, then:

```bash
npm run preview    # http://localhost:8787
```

## Environment variables

Set these in Cloudflare → Workers & Pages → `luxqualityshop` → Settings → Variables and Secrets
(as **Secrets**):

| Name             | Purpose                                         |
| ---------------- | ----------------------------------------------- |
| `DATABASE_URL`   | Neon Postgres connection string (click stats)   |
| `ADMIN_PASSWORD` | Password for the stats page `/s-7k2x9z`          |

## Deploy

Pushes to `main` deploy automatically through Cloudflare Workers Builds
(build command `npx opennextjs-cloudflare build`, deploy command
`npx opennextjs-cloudflare deploy`). Manual deploy: `npm run deploy`.
