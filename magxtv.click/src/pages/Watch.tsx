import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Check, Heart, Share2 } from 'lucide-react';
import { useCatalog } from '@/App';
import { getFavorites, pushRecent, toggleFavorite } from '@/lib/lists';
import Player from '@/components/Player';
import ChannelRow from '@/components/ChannelRow';
import AdSlot from '@/components/AdSlot';

export default function Watch() {
  const { id } = useParams();
  const { catalog } = useCatalog();
  const [favs, setFavs] = useState<string[]>(() => getFavorites());
  const [copied, setCopied] = useState(false);

  const channel = catalog?.channels.find((c) => c.id === id);

  useEffect(() => {
    if (channel) pushRecent(channel.id);
  }, [channel]);

  const related = useMemo(() => {
    if (!catalog || !channel) return [];
    return catalog.channels
      .filter((c) => c.id !== channel.id && c.cats.some((k) => channel.cats.includes(k)))
      .slice(0, 14);
  }, [catalog, channel]);

  if (!catalog) {
    return <div className="flex min-h-[70vh] items-center justify-center text-sm tracking-label uppercase text-white/40">Loading…</div>;
  }
  if (!channel) {
    return (
      <div className="mx-auto max-w-xl px-5 pb-24 pt-36 text-center">
        <p className="font-display text-3xl font-bold text-cream">Channel not found</p>
        <p className="mt-3 text-sm text-white/55">It may have been removed from the public index.</p>
        <Link to="/live-tv" className="mt-6 inline-block rounded-full bg-gradient-to-r from-gold to-[#ff8a3d] px-7 py-3 text-[11px] font-bold tracking-label uppercase text-[#1a0f02]">
          Browse all channels
        </Link>
      </div>
    );
  }

  const isFav = favs.includes(channel.id);

  return (
    <div className="relative mx-auto max-w-[1600px] px-5 pb-20 pt-28 md:px-10">
      <div className="aurora -top-24 left-1/4 h-72 w-72 bg-gold/10" />
      <div className="relative grid gap-8 xl:grid-cols-[1fr_320px]">
        <div>
          <div className="fade-up overflow-hidden rounded-2xl border border-line shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
            <Player channel={channel} />
          </div>
          <div className="fade-up stagger-1 mt-6 flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-4">
              {channel.logo && (
                <div className="panel hidden h-16 w-24 shrink-0 items-center justify-center rounded-xl p-2 sm:flex">
                  <img src={channel.logo} alt="" className="max-h-full max-w-full object-contain" />
                </div>
              )}
              <div className="min-w-0">
                <h1 className="font-display truncate text-3xl font-bold text-cream md:text-4xl">{channel.name}</h1>
                <p className="mt-2 text-[12px] tracking-label uppercase text-white/45">
                  {channel.flag} {catalog.countries.find((c) => c.code === channel.country)?.name ?? channel.country}
                  {' · '}
                  {channel.cats.map((k) => (
                    <Link key={k} to={`/category/${k}`} className="text-gold-bright/80 hover:underline"> {k}</Link>
                  ))}
                </p>
              </div>
            </div>
            <div className="flex gap-2.5">
              <button
                onClick={() => setFavs(toggleFavorite(channel.id))}
                className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-[11px] font-semibold tracking-label uppercase transition-colors ${
                  isFav ? 'border-gold/60 bg-gold/15 text-gold-bright' : 'border-line text-white/60 hover:border-gold/60 hover:text-gold-bright'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} /> {isFav ? 'In My List' : 'My List'}
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href).catch(() => {});
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }}
                className="glass flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-label uppercase text-white/70 transition-colors hover:border-gold/50 hover:text-gold-bright"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4" />}
                {copied ? 'Copied' : 'Share'}
              </button>
            </div>
          </div>
        </div>

        <aside className="panel h-fit rounded-2xl p-6">
          <p className="text-[10px] font-semibold tracking-luxe uppercase text-gold/80">Good to know</p>
          <ul className="mt-5 space-y-4 text-[13px] leading-relaxed text-white/60">
            <li className="border-l-2 border-gold/40 pl-3">Streams play directly from each broadcaster's public URL — MAGX TV hosts no video.</li>
            <li className="border-l-2 border-gold/40 pl-3">Some streams start muted; use the speaker button or the player controls to unmute.</li>
            <li className="border-l-2 border-gold/40 pl-3">If a channel stalls, try another source below the player or come back later.</li>
            <li className="border-l-2 border-gold/40 pl-3">My List and recently watched are stored only in this browser.</li>
          </ul>
          <Link
            to="/live-tv"
            className="mt-7 block rounded-full bg-gradient-to-r from-gold to-[#ff8a3d] px-4 py-3 text-center text-[11px] font-bold tracking-label uppercase text-[#1a0f02] transition-transform hover:scale-[1.02]"
          >
            All live channels
          </Link>
        </aside>
      </div>

      <ChannelRow title="More like this" categoryId={channel.cats[0]} channels={related} eyebrow="Keep watching" />
      <AdSlot slot="1234567892" />
    </div>
  );
}
