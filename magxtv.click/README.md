# MAGX TV — magxtv.click

Free live TV storefront: **4,800+ public free-to-air channels** (news, sports, movies, series,
music, kids and more), playable in the browser with **no login and no backend**. Built with the
same framework as Property Atlas: **React 19 + TypeScript + Vite + Tailwind CSS**, hash routing,
PWA-ready static build deployable to Cloudflare Pages.

Channel data is a static snapshot of the open-source [iptv-org](https://github.com/iptv-org)
free-to-air index (`public/data/stream-catalog.json` — HTTPS .m3u8 only, NSFW/blocked/closed
excluded), reused from `playbeat-tv-main` in this repository.

## Run

```bash
npm install
npm run dev       # development on :3000
npm run build     # production -> dist/
npm run preview   # serve the production build
```

No environment variables or API keys required.

## Features

- **Home** — auto-rotating hero spotlight, category chips, ten discovery rails
  (Sports Arena, Live News, Movies & Cinema, Music, Kids & Family, Series & Dramas,
  Documentary & Science, Animation, Cooking & Food, Travel & Outdoor).
- **Live TV browser** (`#/live-tv`) — search, 28 category filters with counts, country
  dropdown (166 countries), play-random, paginated grid.
- **Watch page** (`#/watch/:id`) — hls.js adaptive player with multi-source fallback,
  source picker, retry, direct-link escape hatch, tap-to-unmute, share link, My List toggle,
  related channels. hls.js ships as its own lazy-loaded chunk.
- **Category pages** (`#/category/:id`) — the full browser pre-filtered per genre.
- **My List** (`#/my-list`) — favorites + recently watched, localStorage only.
- **About & content policy** (`#/about`) — sourcing, privacy, takedown path.

## Structure

```
public/data/stream-catalog.json   channel snapshot (id, name, country, cats, logo, srcs[])
public/brand, public/hero         artwork reused from playbeat-tv-main
src/lib/catalog.ts                catalog loading + helpers
src/lib/lists.ts                  favorites / recents (localStorage)
src/components/Player.tsx         hls.js playback with source fallback
src/components/ChannelCard.tsx    channel tile
src/components/ChannelRow.tsx     horizontal discovery rail
src/pages/                        Home, LiveTV, Watch, Category, MyList, About
```

## Content & copyright posture

MAGX TV hosts no video: every stream plays from the broadcaster's own public URL as published
in the iptv-org index. Takedowns are handled at the source (iptv-org removal requests) plus
direct snapshot edits. See the About page for the full policy.

## Updating the channel catalog

Replace `public/data/stream-catalog.json` with a fresh snapshot (same shape: `meta`,
`countries`, `categories`, `channels`) and redeploy. No code changes needed.
