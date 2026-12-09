import { Link } from 'react-router';
import { Github, ShieldCheck } from 'lucide-react';
import { useCatalog } from '@/App';
import { Logo } from '@/components/Navbar';

export default function Footer() {
  const { catalog } = useCatalog();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#070b18]">
      <div className="aurora -bottom-40 left-1/3 h-72 w-72 bg-gold/10" />
      <div className="relative mx-auto grid max-w-[1600px] gap-12 px-5 py-16 md:grid-cols-4 md:px-10">
        <div>
          <div className="flex items-center gap-3">
            <Logo />
            <span className="font-display text-xl font-bold tracking-tight">
              MAGX<span className="gold-text">TV</span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
            Free live TV from public free-to-air streams. {catalog ? catalog.channels.length.toLocaleString() : '4,800+'} channels
            across news, sports, movies, series, music and kids — no account, no sign-up. Free thanks to
            non-intrusive ads (see the About page for our privacy policy).
          </p>
          <p className="mt-5 flex items-center gap-2 text-[11px] tracking-label uppercase text-white/35">
            <ShieldCheck className="h-4 w-4 text-gold/70" /> Your lists never leave this browser
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-luxe uppercase text-gold/80">Watch</p>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li><Link className="transition-colors hover:text-gold-bright" to="/live-tv">All Live Channels</Link></li>
            <li><Link className="transition-colors hover:text-gold-bright" to="/category/sports">Sports Arena</Link></li>
            <li><Link className="transition-colors hover:text-gold-bright" to="/category/news">Live News</Link></li>
            <li><Link className="transition-colors hover:text-gold-bright" to="/category/movies">Movies & Cinema</Link></li>
            <li><Link className="transition-colors hover:text-gold-bright" to="/my-list">My List</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-luxe uppercase text-gold/80">Discover</p>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li><Link className="transition-colors hover:text-gold-bright" to="/category/music">Music</Link></li>
            <li><Link className="transition-colors hover:text-gold-bright" to="/category/kids">Kids & Family</Link></li>
            <li><Link className="transition-colors hover:text-gold-bright" to="/category/documentary">Documentary</Link></li>
            <li><Link className="transition-colors hover:text-gold-bright" to="/category/series">Series & Dramas</Link></li>
            <li><Link className="transition-colors hover:text-gold-bright" to="/about">About & Content Policy</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-luxe uppercase text-gold/80">Open by design</p>
          <p className="mt-5 text-sm leading-relaxed text-white/50">
            Streams are indexed by the open-source{' '}
            <a href="https://github.com/iptv-org" target="_blank" rel="noreferrer" className="text-gold-bright hover:underline">
              iptv-org
            </a>{' '}
            project. We host no video ourselves; every channel plays from its own public broadcaster URL.
          </p>
          <a
            href="https://github.com/uzzirulzz-cyber/playbeatarenaasia"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-[11px] tracking-label uppercase text-white/40 transition-colors hover:text-gold-bright"
          >
            <Github className="h-4 w-4" /> Source on GitHub
          </a>
        </div>
      </div>
      <div className="relative border-t border-line py-6 text-center text-[10px] tracking-luxe uppercase text-white/30">
        © {new Date().getFullYear()} MAGX TV · Free to watch, open to all
      </div>
    </footer>
  );
}
