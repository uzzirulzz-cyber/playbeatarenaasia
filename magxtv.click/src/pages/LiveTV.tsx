import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Search, Shuffle } from 'lucide-react';
import { useCatalog } from '@/App';
import ChannelCard from '@/components/ChannelCard';
import AdSlot from '@/components/AdSlot';

const PAGE_SIZE = 48;

export default function LiveTV({ forcedCat, title }: { forcedCat?: string; title?: string }) {
  const { catalog, error } = useCatalog();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [cat, setCat] = useState(forcedCat ?? params.get('cat') ?? 'all');
  const [country, setCountry] = useState('all');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setQ(params.get('q') ?? '');
    setCat(forcedCat ?? params.get('cat') ?? 'all');
  }, [params, forcedCat]);

  useEffect(() => {
    setPage(1);
  }, [q, cat, country]);

  const filtered = useMemo(() => {
    if (!catalog) return [];
    const needle = q.trim().toLowerCase();
    return catalog.channels.filter(
      (c) =>
        (cat === 'all' || c.cats.includes(cat)) &&
        (country === 'all' || c.country === country) &&
        (!needle || c.name.toLowerCase().includes(needle)),
    );
  }, [catalog, q, cat, country]);

  const catCounts = useMemo(() => {
    if (!catalog) return new Map<string, number>();
    const m = new Map<string, number>();
    for (const c of catalog.channels) for (const k of c.cats) m.set(k, (m.get(k) ?? 0) + 1);
    return m;
  }, [catalog]);

  if (error) return <div className="px-5 pb-24 pt-36 text-center text-sm text-red-300">{error}</div>;
  if (!catalog) {
    return <div className="flex min-h-[70vh] items-center justify-center text-sm tracking-label uppercase text-white/40">Loading channels…</div>;
  }

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const random = filtered.length ? filtered[Math.floor(Math.random() * filtered.length)] : null;

  return (
    <div className="relative mx-auto max-w-[1600px] px-5 pb-24 pt-32 md:px-10">
      <div className="aurora -top-20 right-10 h-64 w-64 bg-violet/10" />
      <p className="fade-up text-[10px] font-medium tracking-luxe uppercase text-gold/80">Live TV Browser</p>
      <h1 className="font-display fade-up stagger-1 mt-3 text-4xl font-bold text-cream md:text-5xl">
        {title ?? 'Every channel, one remote'}
      </h1>
      <p className="fade-up stagger-2 mt-4 max-w-2xl text-sm leading-relaxed text-white/55">
        {catalog.channels.length.toLocaleString()} public free-to-air channels from {catalog.countries.length} countries.
        Search, filter, press play. No account needed.
      </p>

      <div className="fade-up stagger-3 mt-8 flex flex-wrap items-center gap-3">
        <div className="glass flex min-w-0 flex-1 items-center gap-2.5 rounded-full px-4 py-3 sm:max-w-sm">
          <Search className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setParams(e.target.value ? { q: e.target.value } : {});
            }}
            placeholder="Search channels…"
            aria-label="Search channels"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
          />
        </div>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          aria-label="Filter by country"
          className="glass rounded-full px-4 py-3 text-sm text-white focus:border-gold focus:outline-none [&>option]:bg-[var(--navy)]"
        >
          <option value="all">All countries ({catalog.countries.length})</option>
          {catalog.countries.map((c) => (
            <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
          ))}
        </select>
        {random && (
          <Link
            to={`/watch/${encodeURIComponent(random.id)}`}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-[#ff8a3d] px-5 py-3 text-[11px] font-bold tracking-label uppercase text-[#1a0f02] transition-transform hover:scale-[1.04]"
          >
            <Shuffle className="h-3.5 w-3.5" /> Play random
          </Link>
        )}
      </div>

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setCat('all')}
          className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] tracking-label uppercase transition-colors ${
            cat === 'all' ? 'border-gold/60 bg-gold/15 text-gold-bright' : 'border-line text-white/55 hover:text-white'
          }`}
        >
          All · {catalog.channels.length.toLocaleString()}
        </button>
        {catalog.categories.filter((c) => (catCounts.get(c.id) ?? 0) > 0).map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] tracking-label uppercase transition-colors ${
              cat === c.id ? 'border-gold/60 bg-gold/15 text-gold-bright' : 'border-line text-white/55 hover:text-white'
            }`}
          >
            {c.name} · {catCounts.get(c.id)}
          </button>
        ))}
      </div>

      <p className="mt-7 text-[11px] tracking-label uppercase text-white/40">
        {filtered.length.toLocaleString()} channels{filtered.length > PAGE_SIZE ? ` · page ${page} of ${pages}` : ''}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {visible.map((c) => (
          <ChannelCard key={c.id} channel={c} wide />
        ))}
      </div>
      {visible.length === 0 && (
        <p className="panel rounded-2xl px-4 py-12 text-center text-sm text-white/45">
          No channels match your filters. Try clearing the search or picking another category.
        </p>
      )}

      <AdSlot slot="1234567891" />

      {pages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="glass rounded-full px-5 py-2.5 text-[11px] tracking-label uppercase text-white/60 transition-colors hover:border-gold/50 hover:text-gold-bright disabled:opacity-30"
          >
            Prev
          </button>
          <span className="text-[11px] tracking-label uppercase text-white/40">{page} / {pages}</span>
          <button
            onClick={() => setPage((p) => Math.min(pages, p + 1))}
            disabled={page === pages}
            className="glass rounded-full px-5 py-2.5 text-[11px] tracking-label uppercase text-white/60 transition-colors hover:border-gold/50 hover:text-gold-bright disabled:opacity-30"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
