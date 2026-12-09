// Channel catalog: a static JSON snapshot of the iptv-org free-to-air index
// (HTTPS .m3u8, NSFW/blocked/closed excluded). Served from /data and loaded
// once at startup — no backend, no accounts.

export interface StreamSource {
  u: string;
  q: number;
}

export interface Channel {
  id: string;
  name: string;
  country: string;
  flag: string;
  cats: string[];
  logo: string;
  srcs: StreamSource[];
}

export interface Category {
  id: string;
  name: string;
}

export interface Country {
  code: string;
  name: string;
  flag: string;
}

export interface Catalog {
  meta: {
    generatedAt: string;
    source: string;
    sourceUrl: string;
    channels: number;
    countries: number;
    categories: number;
  };
  countries: Country[];
  categories: Category[];
  channels: Channel[];
}

let cache: Promise<Catalog> | null = null;

export function loadCatalog(): Promise<Catalog> {
  if (!cache) {
    cache = fetch(`${import.meta.env.BASE_URL}data/stream-catalog.json`).then((r) => {
      if (!r.ok) throw new Error(`Could not load channel catalog (${r.status})`);
      return r.json() as Promise<Catalog>;
    });
  }
  return cache;
}

export const HERO_BY_CATEGORY: Record<string, string> = {
  sports: 'hero/redesign/hero-football.webp',
  news: 'hero/redesign/hero-news.webp',
  movies: 'hero/redesign/hero-cinema.webp',
  series: 'hero/redesign/hero-cinema.webp',
  music: 'hero/redesign/hero-music.webp',
  kids: 'hero/redesign/hero-kids.webp',
  animation: 'hero/redesign/hero-kids.webp',
  documentary: 'hero/hero-docs.png',
  cooking: 'hero/hero-food.png',
  general: 'hero/hero-city.png',
};

export function heroFor(channel: Channel): string {
  for (const c of channel.cats) {
    if (HERO_BY_CATEGORY[c]) return `${import.meta.env.BASE_URL}${HERO_BY_CATEGORY[c]}`;
  }
  return `${import.meta.env.BASE_URL}hero/banner-open.png`;
}

export function qualityLabel(q: number): string {
  if (q >= 1000) return `${q}p`;
  if (q >= 720) return `${q}p HD`;
  if (q > 0) return `${q}p`;
  return 'SD';
}

export function bestQuality(channel: Channel): number {
  return Math.max(0, ...channel.srcs.map((s) => s.q));
}
