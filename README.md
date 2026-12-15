# HEARTLINES

**Your choices. Your story.** An original, mobile-first interactive romance game built as a Progressive Web App.

## Current build

- Character creation: name, gender presentation, and personality.
- Episode 1: *The Invitation*.
- Three romance interests with intentionally unexpected personalities:
  - Daniel: quiet, thoughtful, observant.
  - Amara: confident, charming, hard to read.
  - Kevin: funny, spontaneous, outgoing.
- Branching first-interest choice and a different follow-up scene.
- Local save using browser localStorage.
- PWA manifest, app icon, and basic service-worker caching.

## Run locally

Serve this folder with any static web server. The service worker and install prompt require HTTPS or localhost. GitHub Pages and Cloudflare Pages can host the static files.

## Deploy to Cloudflare Pages

1. Create a Pages project and connect this repository.
2. Framework preset: **None**.
3. Build command: leave blank.
4. Build output directory: **/** (repository root).
5. Deploy.

## Notes

This is an early playable foundation. Progress is stored on the player's device; it is not synced between devices. The current sound control is a placeholder. Advertising is intentionally not included in this first build. Ad integration should follow real gameplay and retention validation, and must use an ad network's approved format and policy-compliant placements.

Deployment refresh: GitHub connection reauthorized on 2026-12-16.
