import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { Heart, Play, Search } from 'lucide-react';

const links = [
  { to: '/live-tv', label: 'Live TV' },
  { to: '/category/sports', label: 'Sports' },
  { to: '/category/news', label: 'News' },
  { to: '/category/movies', label: 'Movies' },
  { to: '/category/music', label: 'Music' },
  { to: '/about', label: 'About' },
];

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <span className={`relative inline-flex items-center justify-center ${size === 'lg' ? 'h-11 w-11' : 'h-9 w-9'}`}>
      <span className="absolute inset-0 rotate-45 rounded-[10px] bg-gradient-to-br from-gold via-[#ff8a3d] to-[#e2543e] shadow-[0_6px_24px_-6px_rgba(245,166,35,0.7)]" />
      <Play className={`relative ${size === 'lg' ? 'h-4 w-4' : 'h-3.5 w-3.5'} fill-[#1a0f02] text-[#1a0f02]`} />
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || location.pathname !== '/';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        solid ? 'border-b border-line bg-[#05070f]/85 backdrop-blur-xl' : 'bg-gradient-to-b from-black/60 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 px-5 md:px-10">
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <Logo />
          <span className="font-display text-xl font-bold tracking-tight">
            MAGX<span className="gold-text">TV</span>
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-2.5 py-1 text-[9px] font-semibold tracking-label uppercase text-red-300 sm:flex">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-red-400" /> Live
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative pb-1 text-[11px] font-medium tracking-label uppercase transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${
                  isActive ? 'text-gold-bright after:w-full' : 'text-white/60 after:w-0 hover:text-white hover:after:w-full'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate(`/live-tv${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`);
            }}
            className="glass hidden items-center gap-2 rounded-full px-4 py-2 md:flex"
          >
            <Search className="h-3.5 w-3.5 text-gold" strokeWidth={2} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search 4,800+ channels…"
              className="w-40 bg-transparent text-[12px] text-white outline-none placeholder:text-white/35"
              aria-label="Search channels"
            />
          </form>
          <Link
            to="/my-list"
            aria-label="My List"
            className="flex items-center gap-2 text-[11px] tracking-label uppercase text-white/60 transition-colors hover:text-gold-bright"
          >
            <Heart className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">My List</span>
          </Link>
          <Link
            to="/live-tv"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-gold to-[#ff8a3d] px-5 py-2 text-[11px] font-semibold tracking-label uppercase text-[#1a0f02] transition-transform duration-200 hover:scale-[1.04] sm:flex"
          >
            Watch Free
          </Link>
        </div>
      </div>
    </header>
  );
}
