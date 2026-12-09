import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight, Globe2, MonitorPlay, Play, Radio, Signal, Sparkles, Wifi } from 'lucide-react';
import { useCatalog } from '@/App';
import { heroFor, type Channel } from '@/lib/catalog';
import ChannelRow from '@/components/ChannelRow';
import AdSlot from '@/components/AdSlot';

const RAILS: { title: string; cat: string; take: number; eyebrow: string }[] = [
  { title: 'Sports Arena', cat: 'sports', take: 14, eyebrow: 'Every match, live' },
  { title: 'Live News', cat: 'news', take: 14, eyebrow: 'As it happens' },
  { title: 'Movies & Cinema', cat: 'movies', take: 14, eyebrow: 'Tonight’s feature' },
  { title: 'Music', cat: 'music', take: 14, eyebrow: 'Non-stop sessions' },
  { title: 'Kids & Family', cat: 'kids', take: 12, eyebrow: 'Safe for little eyes' },
  { title: 'Series & Dramas', cat: 'series', take: 12, eyebrow: 'Binge-worthy' },
  { title: 'Documentary & Science', cat: 'documentary', take: 10, eyebrow: 'Feed your curiosity' },
  { title: 'Animation', cat: 'animation', take: 10, eyebrow: 'Frame by frame' },
  { title: 'Cooking & Food', cat: 'cooking', take: 10, eyebrow: 'From the kitchen' },
  { title: 'Travel & Outdoor', cat: 'travel', take: 10, eyebrow: 'Go somewhere' },
];

const TICKER_ITEMS = [
  'LIVE SPORTS', 'BREAKING NEWS', 'PREMIUM CINEMA', 'WORLD MUSIC', 'KIDS & FAMILY',
  'DOCUMENTARIES', 'NO SIGN-UP', 'NO SUBSCRIPTION', '166 COUNTRIES', 'FREE FOREVER',
];

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-line bg-[#070b18] py-3.5">
      <div className="ticker-track gap-10">
        {items.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 text-[11px] font-medium tracking-luxe uppercase text-white/40">
            {t} <Sparkles className="h-3 w-3 text-gold/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Hero({ channels, total }: { channels: Channel[]; total: number }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % channels.length), 8000);
    return () => clearInterval(id);
  }, [channels.length]);

  const c = channels[idx];

  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden">
      {channels.map((ch, i) => (
        <div key={ch.id} className={`absolute inset-0 transition-opacity duration-[1400ms] ${i === idx ? 'opacity-100' : 'opacity-0'}`}>
          <img src={heroFor(ch)} alt="" className="hero-zoom h-full w-full object-cover" />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[var(--ink)]/60 to-[var(--ink)]/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--ink)]/85 via-transparent to-transparent" />
      <div className="aurora -left-40 top-1/3 h-96 w-96 bg-gold/15" />
      <div className="aurora right-0 top-24 h-80 w-80 bg-violet/15" />
      <div className="grid-texture absolute inset-0 opacity-40" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-20 pt-40 md:px-10">
        <div className="max-w-3xl">
          <p className="fade-up inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[10px] font-semibold tracking-luxe uppercase text-gold-bright backdrop-blur-sm">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-red-400" />
            {total.toLocaleString()} channels live now · Free forever
          </p>
          <h1 className="font-display fade-up stagger-1 mt-7 text-[44px] font-bold leading-[1.04] text-cream sm:text-6xl md:text-[76px]">
            Television,
            <br />
            <span className="gold-text">unbound.</span>
          </h1>
          <p className="fade-up stagger-2 mt-6 max-w-xl text-[15px] leading-relaxed text-white/65 md:text-lg">
            Live news, sports, cinema, series and music from free-to-air broadcasters across the planet.
            No accounts. No subscriptions. Just press play.
          </p>

          <div className="fade-up stagger-3 mt-9 flex flex-wrap items-center gap-4">
            <Link
              to={`/watch/${encodeURIComponent(c.id)}`}
              className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-gold to-[#ff8a3d] px-8 py-4 text-[12px] font-bold tracking-label uppercase text-[#1a0f02] shadow-[0_12px_40px_-8px_rgba(245,166,35,0.6)] transition-transform duration-300 hover:scale-[1.04]"
            >
              <Play className="h-4 w-4 fill-current transition-transform group-hover:scale-110" />
              Watch {c.name.length > 22 ? `${c.name.slice(0, 22)}…` : c.name}
            </Link>
            <Link
              to="/live-tv"
              className="glass flex items-center gap-2.5 rounded-full px-8 py-4 text-[12px] font-semibold tracking-label uppercase text-white/90 transition-colors duration-300 hover:border-gold/50 hover:text-gold-bright"
            >
              <Radio className="h-4 w-4" /> Browse all channels
            </Link>
          </div>
        </div>

        <div className="fade-up stagger-4 mt-14 flex flex-wrap items-center gap-5">
          <div className="flex gap-2">
            <button
              onClick={() => setIdx((idx - 1 + channels.length) % channels.length)}
              aria-label="Previous spotlight"
              className="glass rounded-full p-2.5 text-white/70 transition-colors hover:border-gold/50 hover:text-gold-bright"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIdx((idx + 1) % channels.length)}
              aria-label="Next spotlight"
              className="glass rounded-full p-2.5 text-white/70 transition-colors hover:border-gold/50 hover:text-gold-bright"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="flex gap-1.5">
            {channels.map((ch, i) => (
              <button
                key={ch.id}
                onClick={() => setIdx(i)}
                aria-label={`Spotlight ${ch.name}`}
                className={`h-1 rounded-full transition-all duration-500 ${i === idx ? 'w-10 bg-gold' : 'w-3 bg-white/25 hover:bg-white/50'}`}
              />
            ))}
          </div>
          <div className="glass hidden items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 sm:flex">
            <span className="flex h-8 w-12 items-center justify-center rounded-full bg-[var(--navy-2)] p-1">
              {c.logo && <img src={c.logo} alt="" className="max-h-full max-w-full object-contain" />}
            </span>
            <span className="text-[11px] tracking-label uppercase text-white/55">
              Spotlight · {c.flag} {c.name}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

const GENRE_TILES = [
  { cat: 'sports', label: 'Sports', img: 'hero/redesign/hero-football.webp', accent: 'from-emerald-400/30' },
  { cat: 'news', label: 'News', img: 'hero/redesign/hero-news.webp', accent: 'from-sky-400/30' },
  { cat: 'movies', label: 'Cinema', img: 'hero/redesign/hero-cinema.webp', accent: 'from-gold/30' },
  { cat: 'music', label: 'Music', img: 'hero/redesign/hero-music.webp', accent: 'from-violet/30' },
  { cat: 'kids', label: 'Kids', img: 'hero/redesign/hero-kids.webp', accent: 'from-pink-400/30' },
  { cat: 'documentary', label: 'Docs', img: 'hero/hero-docs.png', accent: 'from-cyan/30' },
];

export default function Home() {
  const { catalog, error } = useCatalog();

  const { spotlight, rails, hdCount, countryCount } = useMemo(() => {
    if (!catalog) return { spotlight: [], rails: [] as { title: string; cat: string; channels: Channel[]; eyebrow: string }[], hdCount: 0, countryCount: 0 };
    const byCat = (cat: string) => catalog.channels.filter((c) => c.cats.includes(cat));
    const spotlight = ['sports', 'news', 'movies', 'music', 'kids', 'series']
      .map((cat) => byCat(cat).find((c) => c.logo && c.srcs.length))
      .filter((c): c is Channel => Boolean(c));
    const rails = RAILS.map((r) => ({ ...r, channels: byCat(r.cat).slice(0, r.take) }));
    const hdCount = catalog.channels.filter((c) => c.srcs.some((s) => s.q >= 720)).length;
    return { spotlight, rails, hdCount, countryCount: catalog.countries.length };
  }, [catalog]);

  if (error) {
    return <div className="px-5 pb-24 pt-36 text-center text-sm text-red-300">{error}</div>;
  }
  if (!catalog) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-sm tracking-label uppercase text-white/40">
        Loading channels…
      </div>
    );
  }

  return (
    <div className="pb-24">
      {spotlight.length > 0 && <Hero channels={spotlight} total={catalog.channels.length} />}
      <Ticker />

      <div className="mx-auto max-w-[1600px]">
        {/* Stats band */}
        <section className="grid grid-cols-2 gap-4 px-5 pt-14 md:grid-cols-4 md:px-10">
          {[
            { icon: Signal, value: catalog.channels.length.toLocaleString(), label: 'Live channels' },
            { icon: Globe2, value: String(countryCount), label: 'Countries broadcasting' },
            { icon: MonitorPlay, value: hdCount.toLocaleString(), label: 'HD & Full-HD streams' },
            { icon: Wifi, value: '$0', label: 'Forever. No account' },
          ].map(({ icon: Icon, value, label }, i) => (
            <div key={label} className={`panel fade-up stagger-${i + 1} rounded-2xl p-6`}>
              <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <p className="font-display mt-4 text-3xl font-bold text-cream md:text-4xl">{value}</p>
              <p className="mt-1.5 text-[10px] tracking-label uppercase text-white/45">{label}</p>
            </div>
          ))}
        </section>

        {/* Genre mosaic */}
        <section className="mt-16 px-5 md:px-10">
          <p className="text-[10px] font-medium tracking-luxe uppercase text-gold/80">Pick a world</p>
          <h2 className="font-display mt-2 text-2xl font-semibold text-cream md:text-[28px]">What are you in the mood for?</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {GENRE_TILES.map((g) => (
              <Link
                key={g.cat}
                to={`/category/${g.cat}`}
                className="card-lift group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line"
              >
                <img
                  src={`${import.meta.env.BASE_URL}${g.img}`}
                  alt={g.label}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${g.accent} via-transparent to-transparent opacity-60`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-lg font-semibold text-cream">{g.label}</p>
                  <p className="mt-0.5 text-[10px] tracking-label uppercase text-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Watch now →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {rails.map((r, i) => (
          <div key={r.cat}>
            {i === 3 && (
              <div className="px-5 md:px-10">
                <AdSlot slot="1234567890" />
              </div>
            )}
            <ChannelRow title={r.title} categoryId={r.cat} channels={r.channels} eyebrow={r.eyebrow} />
          </div>
        ))}
      </div>
    </div>
  );
}
