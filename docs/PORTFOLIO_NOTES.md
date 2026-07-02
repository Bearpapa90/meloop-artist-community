# Meloop Portfolio Notes — v1.1

## Product intent
Meloop is an independent-artist community prototype that focuses on three connected user journeys:

1. Discover artists and follow their work.
2. Find an event and complete a registration flow.
3. Play a track and keep that player state while navigating the app.

## What this version demonstrates
- Next.js App Router + TypeScript.
- Reusable MUI-based cards, filters, dialogs, and responsive layout patterns.
- Jotai client state persisted with localStorage for likes, follows, registrations, and the music player.
- A responsive information architecture across Home, Feed, Artists, Events, and My Page.
- Dynamic activity counters that stay consistent across the sidebar, Home, and My Page.
- A focused B2C event-registration flow with a confirmation dialog and My Page reflection.

## Deliberate scope boundary
The prototype uses typed local mock data so the portfolio can concentrate on frontend architecture and user flows. A production version would replace this layer with authentication, API contracts, a server-state cache, media delivery, notifications, and moderation tooling.
