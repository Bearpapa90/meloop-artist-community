# Meloop

**Meloop** is a responsive web prototype for independent artists to share activity, discover collaborators, preview music, and register for events.

It is built as a portfolio project for a consumer-facing music / creator community frontend role. The project intentionally focuses on high-value frontend product flows rather than recreating a production service's proprietary branding or backend.

## Live demo

Deploy to Vercel after pushing the repository.

## Core product flows

1. Browse activity feed → filter by genre → like a post → play a track
2. Discover artists → search and filter → open profile → follow / send collaboration request
3. Browse events → inspect event details → register → confirm status on My Page
4. Keep player state and user actions after refresh with localStorage-backed Jotai atoms

## Stack

- Next.js App Router
- TypeScript (strict)
- MUI
- Jotai
- Vitest
- Playwright (smoke E2E)
- Vercel-ready deployment

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run typecheck
npm test
npm run build
```

For E2E (after installing Playwright browsers):

```bash
npx playwright install chromium
npm run test:e2e
```

## Architecture notes

- `src/data`: typed mock domain data. In production these modules map directly to API response models.
- `src/state`: cross-page client state including player, likes, follows, registrations and UI filters.
- `src/lib`: pure domain utilities, independently testable.
- `src/components`: reusable display and workflow components.
- `src/app`: route composition and page-level orchestration.

## Deliberate trade-offs

- Authentication, uploads, payments, real-time chat, moderation and streaming are intentionally out of scope.
- The prototype uses local persistence to demonstrate lifecycle and optimistic UI behavior without pretending to implement production security or multi-user synchronization.
- The visual system is intentionally original and does not reuse any employer product assets, copy, or branding.

### Audio previews
The mini player uses short original local audio loops bundled with this prototype. They exist only to demonstrate browser playback and state persistence; the app does not implement a production streaming, licensing, or entitlement system.
