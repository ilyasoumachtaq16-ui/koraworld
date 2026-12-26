# KoraWorld — Phase 1 Starter

A responsive Next.js football scores website starter using a clean white-and-blue visual identity.

## Included
- Responsive homepage (desktop, tablet, mobile)
- Header and navigation
- Hero section and quick feature strip
- Match centre with live, upcoming and finished demo fixtures
- Popular leagues sidebar
- Standings preview
- News placeholder
- SEO metadata baseline
- Demo data isolated in `lib/data.ts`

## Important data note
All scores, fixtures and standings currently shown are **illustrative demo data**, not live match information. Phase 2 should connect a licensed football data provider (for example API-Football), implement server-side caching, and remove demo content before public launch.

## Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm start
```

## Suggested deployment
1. Push this folder to a private/public GitHub repository.
2. Import the repository into Cloudflare Pages (or another Next.js-compatible host).
3. Configure the build using the host's current Next.js deployment instructions.
4. Connect a domain after testing.

## Phase 2 checklist
- Choose football API plan and confirm competition coverage/usage limits.
- Add server-side API routes; never expose API keys in browser code.
- Add database schema for competitions, teams, fixtures, events and standings.
- Add cache and request scheduling to stay within API quotas.
- Add real match details, team pages, league pages and localized routes.
- Add privacy, terms, cookie notice and contact pages before advertising approval.


## Phase 2: API-Football integration

Set `API_FOOTBALL_KEY` in your hosting provider's server-side environment variables. The key is only read by `app/api/fixtures/route.ts` and is never exposed to browser code. The fixtures endpoint requests today's fixtures and caches the provider response for five minutes. The free API plan has request limits; do not lower the cache interval without checking your plan.
