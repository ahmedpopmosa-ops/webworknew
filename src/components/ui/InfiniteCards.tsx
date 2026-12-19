import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils.ts';

export interface InfiniteCardItem {
  key: string;
  title: string;
  subtitle: string;
  img: string;
  logo?: string; // client logo; shown on a white tile instead of the screenshot
  to: string;
}

// Infinite moving cards: the list is rendered twice and slid by 50% with a CSS animation,
// so the loop is seamless. Pauses on hover; static when the user prefers reduced motion.
// The second copy is added only in the browser (after hydration) and is aria-hidden and not
// focusable, so the server HTML that crawlers read has each client once.
export default function InfiniteCards({ items, reverse = false, speed = 60, className }: {
  items: InfiniteCardItem[];
  reverse?: boolean;
  speed?: number; // seconds per loop
  className?: string;
}) {
  const [cloned, setCloned] = useState(false);
  useEffect(() => setCloned(true), []);
  return (
    <div className={cn('infinite-cards group relative overflow-hidden', className)} dir="ltr">
      <ul
        className="infinite-track flex w-max gap-6 py-2 group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {(cloned ? [...items, ...items] : items).map((it, i) => (
          <li key={`${it.key}-${i}`} aria-hidden={i >= items.length ? true : undefined} className="w-[300px] md:w-[360px] shrink-0">
            <Link
              to={it.to}
              tabIndex={i >= items.length ? -1 : undefined}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-900/40 p-3 hover:border-blue-500/50 transition-colors"
            >
              {it.logo ? (
                <span className="w-28 h-[70px] rounded-xl bg-white shrink-0 flex items-center justify-center p-2.5">
                  <img src={it.logo} alt={`${it.title} logo`} width={92} height={50} loading="lazy" decoding="async" className="w-full h-full object-contain" />
                </span>
              ) : (
                <img src={it.img} alt="" width={120} height={75} loading="lazy" decoding="async" className="w-28 h-[70px] rounded-xl object-cover object-top shrink-0 bg-slate-800" />
              )}
              <div className="min-w-0">
                <div className="font-black text-white truncate">{it.title}</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest truncate">{it.subtitle}</div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
