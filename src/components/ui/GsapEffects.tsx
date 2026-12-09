import { Fragment, useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '../../lib/gsap.ts';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Splits text into words that rise into place when the element scrolls into view (GSAP ScrollTrigger).
// The server renders the plain words, so the text is readable without JavaScript.
export function WordReveal({ text, as: Tag = 'span', className }: { text: string; as?: any; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (!ref.current || reduced()) return;
    gsap.from(ref.current.querySelectorAll('.wr-word > span'), {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
    });
  }, { scope: ref });
  return (
    <Tag ref={ref} className={className}>
      {text.split(' ').map((w, i, all) => (
        // The space must sit outside the inline-block, or the browser drops it.
        <Fragment key={i}>
          <span className="wr-word inline-block overflow-hidden align-bottom pb-[0.08em]">
            <span className="inline-block">{w}</span>
          </span>
          {i < all.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

// Counts a number up from 0 when it scrolls into view, keeping any prefix/suffix ("500+", "98%").
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  useGSAP(() => {
    if (!ref.current || !m || reduced()) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num);
    const decimals = (num.split('.')[1] || '').length;
    const obj = { v: 0 };
    const el = ref.current;
    gsap.to(obj, {
      v: target,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onStart: () => { el.textContent = `${pre}0${post}`; },
      onUpdate: () => { el.textContent = `${pre}${obj.v.toFixed(decimals)}${post}`; },
    });
  }, { scope: ref });
  return <span ref={ref} className={className} dir="ltr">{value}</span>;
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!ref.current || reduced()) return;
    gsap.from(ref.current, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
