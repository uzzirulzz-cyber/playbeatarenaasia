import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

// Single responsive display unit. Google fills it once the site is approved
// and serving; until then it renders as a quiet, correctly-sized placeholder.
// Slots are keyed by path in App so each route gets its own ad request.
export default function AdSlot({ slot, format = 'auto', className = '' }: { slot: string; format?: 'auto' | 'fluid' | 'rectangle'; className?: string }) {
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* AdSense script blocked or not loaded — slot stays a placeholder */
    }
  }, []);

  return (
    <div className={`my-8 flex flex-col items-center ${className}`}>
      <span className="mb-1.5 text-[9px] tracking-luxe uppercase text-white/25">Advertisement</span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block', minHeight: 90 }}
        data-ad-client="ca-pub-8299018145418498"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
