# same-day-webflow-proof

Portfolio proof site for same-day Webflow, landing page, Shopify rescue, CRO, and local-service lead-gen work.

This is one Next.js codebase with one deployment and five static proof case pages. The content is written as demo structure, not fake client work.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Commands

```bash
npm test
npm run lint
npm run build
```

## Deployment To Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New Project**.
3. Import `oggrusha/same-day-webflow-proof`.
4. Keep the detected framework as **Next.js**.
5. Build command: `npm run build`.
6. Install command: `npm install`.
7. Deploy.

CLI option:

```bash
npx vercel
npx vercel --prod
```

## Replace Before Sending Applications

Edit `src/data/site.ts`:

- `replace-with-your-email@example.com`
- `@replace_me`
- `https://github.com/oggrusha`, if you want a different profile link

Update `metadataBase` in `app/layout.tsx` after the production Vercel URL is known.

## Application Links

Use the production Vercel domain plus these paths:

- `/` for the main proof site
- `/cases/auto-body` for auto-body/local-service CRO jobs
- `/cases/local-service` for emergency service lead-gen jobs
- `/cases/b2b-health` for B2B health-science Webflow structure jobs
- `/cases/shopify-rescue` for Shopify theme/CSS/Liquid rescue jobs
- `/cases/agency-overflow` for agency overflow and white-label implementation jobs

## Content Rules

- No fake testimonials.
- No fake client logos.
- No fake results.
- No external stock images.
- Demo pages must stay labeled as demo, proof, example, or no-client-data work.
