import { useState } from 'react';
import { Link } from 'react-router';
import { Play } from 'lucide-react';
import { bestQuality, qualityLabel, type Channel } from '@/lib/catalog';

export default function ChannelCard({ channel, wide = false }: { channel: Channel; wide?: boolean }) {
  const [logoError, setLogoError] = useState(false);
  const q = bestQuality(channel);

  return (
    <Link
      to={`/watch/${encodeURIComponent(channel.id)}`}
      className={`card-lift group relative shrink-0 overflow-hidden rounded-xl border border-line bg-[var(--navy)] ${
        wide ? 'w-full' : 'w-44 sm:w-48'
      }`}
    >
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--navy-2)] via-[#0d1428] to-[var(--ink)] p-5">
        <div className="aurora -left-8 -top-10 h-24 w-24 bg-gold/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {!logoError && channel.logo ? (
          <img
            src={channel.logo}
            alt={channel.name}
            loading="lazy"
            onError={() => setLogoError(true)}
            className="relative max-h-full max-w-full object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <span className="font-display text-center text-lg font-semibold leading-tight text-cream/80">{channel.name}</span>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
          <span className="flex h-11 w-11 scale-75 items-center justify-center rounded-full bg-gradient-to-br from-gold to-[#ff8a3d] text-[#1a0f02] shadow-[0_8px_30px_rgba(245,166,35,0.5)] transition-transform duration-300 group-hover:scale-100">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </div>
        <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-semibold tracking-label uppercase text-red-300 backdrop-blur-sm">
          <span className="pulse-dot h-1 w-1 rounded-full bg-red-400" /> Live
        </span>
        {q > 0 && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-semibold tracking-label uppercase text-gold-bright backdrop-blur-sm">
            {qualityLabel(q)}
          </span>
        )}
      </div>
      <div className="border-t border-line px-3.5 py-3">
        <p className="truncate text-[13px] font-medium text-white/90" title={channel.name}>{channel.name}</p>
        <p className="mt-1 truncate text-[11px] text-white/40">
          {channel.flag} {channel.cats.slice(0, 2).join(' · ')}
        </p>
      </div>
    </Link>
  );
}
