# Cinematic Proof Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the live Next.js proof site into a cinematic, asset-backed portfolio proof experience while preserving all routes and honest demo positioning.

**Architecture:** Keep the App Router structure and static data model. Add local PNG assets under `public/assets`, extend case data with visual metadata, add reusable mockup components for homepage and case pages, then verify with tests, build, audit, and Playwright screenshots.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4, CSS motion, local static images, Node test runner, Playwright CLI.

---

### Task 1: Asset And Contact Contract

**Files:**
- Modify: `tests/content.test.mjs`
- Modify: `src/data/site.ts`
- Modify: `src/data/cases.ts`
- Create/copy: `public/assets/*.png`

- [x] Write tests that require the five local asset paths, real contact values, demo labels, and no fake `tel:+10000000000`.
- [x] Copy the provided PNG files from `~/Downloads` to `public/assets`.
- [x] Update contact data to `grishasidorin@gmail.com`, `@og_grusha`, and `https://github.com/oggrusha`.
- [x] Add visual metadata to each case.
- [x] Run `npm test` and confirm the content contract passes.

### Task 2: Homepage Cinematic Cockpit

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

- [x] Replace the right hero panel with an image-backed proof cockpit using all five case scenes.
- [x] Add CSS marquee with the requested service strip.
- [x] Add a visual Before/After section.
- [x] Upgrade case cards with mini previews and the label `Demo proof - not a client result`.

### Task 3: Case Page Visual Proof Blocks

**Files:**
- Modify: `app/cases/[slug]/page.tsx`
- Modify: `app/globals.css`

- [x] Add a large case-specific visual block near the top of every case page.
- [x] Make `/cases/auto-body` the strongest preview with browser frame, form, trust row, services, URL preview, and tracking/schema checklist.
- [x] Add Shopify before/after rescue mockup using the cropped/masked image.
- [x] Add B2B health enterprise mockup, local-service phone mockup, and agency task board.
- [x] Replace clickable fake phone with non-click `Demo call bar`.

### Task 4: Verification And Deployment

**Files:**
- Modify: `README.md` if replacement fields or live links change

- [x] Run `npm test`, `npm run lint`, `npm audit`, and `npm run build`.
- [x] Run production-mode local server and Playwright screenshots for desktop and mobile.
- [x] Smoke-test all six routes locally and on production after deploy.
- [x] Commit, push to GitHub, and deploy to Vercel production.
