import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Heart } from 'lucide-react';
import { useCatalog } from '@/App';
import { getFavorites, getRecents } from '@/lib/lists';
import ChannelCard from '@/components/ChannelCard';

export default function MyList() {
  const { catalog } = useCatalog();
  const [favIds] = useState<string[]>(() => getFavorites());
  const recentIds = useMemo(() => getRecents(), []);

  const favorites = useMemo(
    () => (catalog ? favIds.map((id) => catalog.channels.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => Boolean(c)) : []),
    [catalog, favIds],
  );
  const recents = useMemo(
    () => (catalog ? recentIds.map((id) => catalog.channels.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => Boolean(c)) : []),
    [catalog, recentIds],
  );

  if (!catalog) {
    return <div className="flex min-h-[70vh] items-center justify-center text-sm tracking-label uppercase text-white/40">Loading…</div>;
  }

  return (
    <div className="mx-auto max-w-[1500px] px-5 pb-24 pt-28 md:px-10">
      <p className="text-[10px] tracking-luxe uppercase text-gold">Your Space</p>
      <h1 className="font-display mt-3 text-3xl text-cream md:text-4xl">My List</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">
        Favorites and recently watched channels, saved only in this browser. No account, nothing uploaded.
      </p>

      <h2 className="font-display mt-10 text-xl text-cream">Favorites</h2>
      {favorites.length ? (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {favorites.map((c) => (
            <ChannelCard key={c.id} channel={c} wide />
          ))}
        </div>
      ) : (
        <div className="mt-4 border border-line bg-[var(--navy)] px-6 py-12 text-center">
          <Heart className="mx-auto h-6 w-6 text-gold" strokeWidth={1.5} />
          <p className="mt-3 text-sm text-white/55">
            Nothing saved yet. Tap <span className="text-gold-bright">My List</span> on any channel's watch page to pin it here.
          </p>
          <Link to="/live-tv" className="mt-5 inline-block border border-gold/60 px-6 py-2.5 text-[11px] tracking-label uppercase text-gold-bright hover:bg-gold hover:text-[var(--ink)]">
            Find channels
          </Link>
        </div>
      )}

      {recents.length > 0 && (
        <>
          <h2 className="font-display mt-12 text-xl text-cream">Recently watched</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
            {recents.map((c) => (
              <ChannelCard key={c.id} channel={c} wide />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
