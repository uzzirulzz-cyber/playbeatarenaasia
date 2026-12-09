import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { ExternalLink, Loader2, Volume2, VolumeX } from 'lucide-react';
import type { Channel } from '@/lib/catalog';

// Adaptive HLS playback with per-channel multi-source fallback: if a stream
// errors out we advance to the channel's next source automatically, and the
// viewer can also retry / pick a source / open the direct URL.
export default function Player({ channel }: { channel: Channel }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [srcIdx, setSrcIdx] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [muted, setMuted] = useState(true);

  const src = channel.srcs[srcIdx];

  useEffect(() => {
    setSrcIdx(0);
    setError(false);
    setLoading(true);
  }, [channel.id]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    setLoading(true);
    setError(false);
    let hls: Hls | null = null;

    const onError = () => setError(true);

    if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true });
      hls.loadSource(src.u);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => { /* browser blocked autoplay — user can press play */ });
      });
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) setError(true);
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src.u;
      video.addEventListener('error', onError);
      video.play().catch(() => {});
    } else {
      setError(true);
    }

    return () => {
      hls?.destroy();
      video.removeEventListener('error', onError);
      video.removeAttribute('src');
      video.load();
    };
  }, [src, attempt]);

  const nextSource = () => {
    if (srcIdx < channel.srcs.length - 1) setSrcIdx(srcIdx + 1);
    else setAttempt((a) => a + 1);
  };

  return (
    <div className="border border-line bg-black">
      <div className="relative aspect-video w-full">
        <video
          ref={videoRef}
          controls
          playsInline
          muted={muted}
          className="h-full w-full"
          poster={channel.logo || undefined}
          onPlaying={() => setLoading(false)}
          onWaiting={() => setLoading(true)}
        />
        <span className="absolute left-3 top-3 flex items-center gap-1.5 bg-black/70 px-2 py-1 text-[10px] tracking-label uppercase text-red-300">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-red-400" /> Live
        </span>
        {loading && !error && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[var(--ink)]/95 px-6 text-center">
            <p className="max-w-md text-sm leading-relaxed text-white/70">
              This stream isn't responding right now. Free-to-air sources occasionally go offline or block
              cross-site playback — try another source, or open the broadcaster's URL directly.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={nextSource}
                className="border border-gold/60 px-5 py-2 text-[11px] tracking-label uppercase text-gold-bright hover:bg-gold hover:text-[var(--ink)]"
              >
                {srcIdx < channel.srcs.length - 1 ? `Try source ${srcIdx + 2} of ${channel.srcs.length}` : 'Retry stream'}
              </button>
              <a
                href={src?.u}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-line px-5 py-2 text-[11px] tracking-label uppercase text-white/70 hover:border-white/40"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Direct link
              </a>
            </div>
          </div>
        )}
        <button
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="absolute bottom-14 right-3 border border-white/20 bg-black/60 p-2 text-white/80 hover:text-gold-bright md:bottom-16"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
      {channel.srcs.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-2.5">
          <span className="text-[10px] tracking-label uppercase text-white/40">Sources</span>
          {channel.srcs.map((s, i) => (
            <button
              key={s.u}
              onClick={() => { setSrcIdx(i); setError(false); }}
              className={`border px-2.5 py-1 text-[10px] tracking-label uppercase ${
                i === srcIdx ? 'border-gold text-gold-bright' : 'border-line text-white/50 hover:text-white'
              }`}
            >
              {i + 1}{s.q > 0 ? ` · ${s.q}p` : ''}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
