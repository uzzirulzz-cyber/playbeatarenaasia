import { useEffect } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { useCatalog } from '@/App';
import LiveTV from '@/pages/LiveTV';

// Category discovery reuses the full Live TV browser, pre-filtered to the
// category in the URL — one implementation, consistent behavior.
export default function Category() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { catalog } = useCatalog();
  const category = catalog?.categories.find((c) => c.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <div>
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 pt-24 md:px-10">
        <Link to="/" className="flex items-center gap-2 text-[11px] tracking-label uppercase text-white/50 hover:text-gold-bright">
          <ArrowLeft className="h-3.5 w-3.5" /> Home
        </Link>
        <button
          onClick={() => navigate(`/live-tv${params.toString() ? `?${params}` : ''}`)}
          className="text-[11px] tracking-label uppercase text-white/50 hover:text-gold-bright"
        >
          Open in full browser
        </button>
      </div>
      <div className="-mt-14">
        <LiveTV key={id} forcedCat={id} title={category ? `${category.name} — Live Channels` : undefined} />
      </div>
    </div>
  );
}
