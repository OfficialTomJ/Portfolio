---
title: Chronicles
date: 2026 – Present · mentor.thomas-johnston.com
image: /chronicles-cover-blueprint.jpg
---

Chronicles is the platform behind [mentor.thomas-johnston.com](https://mentor.thomas-johnston.com): a free crypto course called The Blueprint, a public Performance Journal and a public portfolio tracker. I design, build and run it on my own, alongside my day job as a Software Engineer. This post is about how it's engineered rather than what it teaches.

## What it does

- **The Blueprint:** a free 13-episode course with accounts, per-episode progress tracking, comments and a completion certificate.
- **Performance Journal:** closed trades measured in R, with win rate, expectancy, drawdown, profit factor and a cumulative R curve.
- **Public Portfolio:** return in USD and against Bitcoin, plus current allocation.
- **Admin tools:** reviewing and publishing trades, managing the portfolio and member analytics, all behind private routes.

![Season 1 curriculum](/chronicles-curriculum.jpg)

## Stack

Next.js 16 with the App Router, React 19 and TypeScript, styled with Tailwind CSS 4. Better Auth handles accounts, MongoDB stores everything, Resend sends email, and it deploys on Vercel.

## Architecture decisions

- **One app, its own subdomain.** Middleware serves the app on `mentor.` and rewrites requests internally, so URLs stay clean (`/blueprint`, not `/mentor/blueprint`). Other production hosts are redirected to the portfolio, and Vercel preview builds are treated as the mentor app so every branch gets a working preview.
- **Private routes are private at the edge.** Admin and review routes get `Cache-Control: private, no-store` and `X-Robots-Tag: noindex` in middleware, before any page code runs, so they can't be cached by a CDN or indexed.
- **No extra infrastructure.** Rate limiting is a fixed-window counter in MongoDB whose entries expire through a TTL index. That's one less service to pay for, secure and monitor.
- **Server-rendered share images.** Each journal and portfolio view has an Open Graph image generated with `next/og`, then stored, so shared links preview the real numbers without rendering on every request.
- **Versioned legal acceptance.** The disclosure is versioned and expires after a year. Acceptance is kept locally for visitors and synced to the account for members, so changing the wording asks everyone again.

![Performance Journal: closed trades measured in R](/chronicles-performance.jpg)

## Testing and CI

Every pull request runs two jobs that must pass before merging:

- **Checks:** lint, typecheck, unit tests, database tests against a real MongoDB replica set, a secret scan, and an audit of runtime dependencies for high and critical vulnerabilities.
- **End-to-end:** a deterministic run that's identical locally and in CI. It starts a fresh, version-pinned MongoDB replica set in memory, builds and starts the production app, seeds users through the real sign-up endpoint, then runs Playwright. The suite covers sign-up with email verification, password reset, course progress and comments, and the access rules: anonymous visitors hit the course gate, members can't reach admin pages, private routes return no-store headers, and public JSON responses never contain position sizes or money fields.

The E2E environment is locked down on purpose. Next is told not to load `.env` files, so a developer's local settings can't change what the tests see. Email and OAuth keys are deliberately blank, and the seed script refuses to touch any database that isn't on localhost.

## Running it in production

- **Separate data.** Production and development live on separate MongoDB clusters, and a scheduled GitHub Action refreshes the dev database from production each night, so I develop against realistic data without touching live users.
- **Health monitoring.** An hourly workflow checks that data syncs are fresh, come from the expected account and haven't failed, then reports to an external uptime monitor that alerts me when something stops.
- **Separating public from private.** The platform started in the same repository as this portfolio. As it grew, I split it into its own private repo and Vercel project so the portfolio could stay public without exposing private strategy logic, and I added git hooks so private branches can't be pushed by mistake.

![Public Portfolio: return in USD and against Bitcoin](/chronicles-portfolio.jpg)

## What I'd do next

- Move the remaining scheduled jobs from GitHub Actions to a proper job queue with retries.
- Add visual regression tests to the E2E run to catch styling changes, not just broken flows.
- Publish a cut-down, open-source version of the course platform as a template.

**[Visit Chronicles →](https://mentor.thomas-johnston.com)**
