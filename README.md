# PLUTARA — Holistic Wellness

Frontend skeleton and design system for **PLUTARA**, built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Production Verification

```bash
pnpm exec tsc --noEmit
pnpm run lint
pnpm run build
```

## Deploying to Vercel

1. Import this GitHub repository in [Vercel](https://vercel.com/new).
2. Vercel automatically detects **Next.js** and **pnpm** via `pnpm-lock.yaml` and `packageManager` in `package.json`.
3. Keep default settings (`Build Command: pnpm run build`, `Output Directory: .next`) and deploy.

