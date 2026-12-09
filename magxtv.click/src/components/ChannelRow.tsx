import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import type { Channel } from '@/lib/catalog';
import ChannelCard from '@/components/ChannelCard';

export default function ChannelRow({ title, categoryId, channels, eyebrow }: { title: string; categoryId?: string; channels: Channel[]; eyebrow?: string }) {
  if (!channels.length) return null;

  return (
    <section className="mt-14">
      <div className="mb-5 flex items-end justify-between px-5 md:px-10">
        <div>
          {eyebrow && <p className="mb-1.5 text-[10px] font-medium tracking-luxe uppercase text-gold/80">{eyebrow}</p>}
          <h2 className="font-display text-2xl font-semibold text-cream md:text-[28px]">{title}</h2>
        </div>
        {categoryId && (
          <Link
            to={`/category/${categoryId}`}
            className="group flex items-center gap-1.5 text-[11px] tracking-label uppercase text-gold-bright"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        )}
      </div>
      <div className="channel-row no-scrollbar flex gap-4 overflow-x-auto px-5 pb-2 pt-1 md:px-10">
        {channels.map((c) => (
          <ChannelCard key={c.id} channel={c} />
        ))}
      </div>
    </section>
  );
}
