import { Link } from 'react-router';
import { useCatalog } from '@/App';

export default function About() {
  const { catalog } = useCatalog();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:px-10">
      <p className="text-[10px] tracking-luxe uppercase text-gold">About & Content Policy</p>
      <h1 className="font-display mt-3 text-3xl text-cream md:text-4xl">Free TV, the honest way</h1>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-white/65">
        <section>
          <h2 className="font-display text-xl text-cream">What MAGX TV is</h2>
          <p className="mt-3">
            MAGX TV is a free, no-login live TV guide and player. It indexes{' '}
            {catalog ? catalog.channels.length.toLocaleString() : 'thousands of'} publicly available free-to-air
            channels from the open-source{' '}
            <a href="https://github.com/iptv-org" target="_blank" rel="noreferrer" className="text-gold-bright hover:underline">iptv-org</a>{' '}
            project and plays them in your browser with adaptive HLS streaming. There are no accounts, no
            subscriptions and no paywalls.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-cream">Where streams come from</h2>
          <p className="mt-3">
            We host no video. Every channel plays directly from its broadcaster's own public URL, exactly as
            published in the iptv-org index. The catalog snapshot only includes HTTPS browser-playable streams,
            and excludes adult content, closed channels and streams on iptv-org's blocklist. Availability and
            quality are controlled by each broadcaster; a channel that is offline will usually return later.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-cream">Your privacy</h2>
          <p className="mt-3">
            Favorites and recently watched are stored in your browser's local storage only — they never leave
            your device. Clearing site data resets them. We run no first-party analytics database; basic
            measurement and advertising tags are loaded through Google Tag Manager (see below). Video requests go
            directly from your browser to each broadcaster's servers, which may log standard connection data
            under their own policies.
          </p>
          <p className="mt-3">
            MAGX TV is funded by advertising served through{' '}
            <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer" className="text-gold-bright hover:underline">Google AdSense</a>.
            Google and its partners may use cookies to serve and measure ads, including personalized ads where
            permitted. You can control ad personalization in your{' '}
            <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer" className="text-gold-bright hover:underline">Google My Ad Center</a>{' '}
            or block the AdSense script entirely — every channel still plays.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-cream">Copyright & takedowns</h2>
          <p className="mt-3">
            Only streams believed to be publicly and freely distributed by their rights holders are indexed. If
            you are a rights holder and believe a stream should not be listed, the fastest fix is at the source:
            open a removal request with{' '}
            <a href="https://github.com/iptv-org/iptv/issues" target="_blank" rel="noreferrer" className="text-gold-bright hover:underline">iptv-org</a>,
            and it will disappear from our next catalog update. You can also ask us to drop a channel from the
            snapshot directly.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-cream">Fair use</h2>
          <p className="mt-3">
            Don't use MAGX TV to restream, record for redistribution, or otherwise infringe broadcaster rights.
            The service is provided as-is, without warranty of availability for any particular channel.
          </p>
        </section>
      </div>

      <Link to="/live-tv" className="mt-10 inline-block border border-gold/60 px-6 py-3 text-[11px] tracking-label uppercase text-gold-bright hover:bg-gold hover:text-[var(--ink)]">
        Start watching
      </Link>
    </div>
  );
}
