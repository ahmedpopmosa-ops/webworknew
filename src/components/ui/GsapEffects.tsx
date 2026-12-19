import { Fragment, useEffect, useRef, type ReactNode, type RefObject } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
type Gsap = typeof import('gsap').gsap;

// GSAP (+ ScrollTrigger) is loaded after hydration, only on pages that animate, so it stays out of
// the JavaScript needed to show and hydrate the page. The server-rendered text is visible meanwhile.
function useLazyGsap(ref: RefObject<HTMLElement | null>, setup: (gsap: Gsap, el: HTMLElement) => void) {
  useEffect(() => {
    if (!ref.current || reduced()) return;
    let alive = true;
    let ctx: { revert(): void } | undefined;
    import('../../lib/gsap.ts').then(({ gsap }) => {
      const el = ref.current;
      if (!alive || !el) return;
      ctx = gsap.context(() => setup(gsap, el), el);
    });
    return () => { alive = false; ctx?.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// Splits text into words that rise into place when the element scrolls into view (GSAP ScrollTrigger).
// The server renders the plain words, so the text is readable without JavaScript.
export function WordReveal({ text, as: Tag = 'span', className }: { text: string; as?: any; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useLazyGsap(ref, (gsap, el) => {
    gsap.from(el.querySelectorAll('.wr-word > span'), {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });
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
  useLazyGsap(ref, (gsap, el) => {
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num);
    const decimals = (num.split('.')[1] || '').length;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onStart: () => { el.textContent = `${pre}0${post}`; },
      onUpdate: () => { el.textContent = `${pre}${obj.v.toFixed(decimals)}${post}`; },
    });
  });
  return <span ref={ref} className={className} dir="ltr">{value}</span>;
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLazyGsap(ref, (gsap, el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
  return <div ref={ref} className={className}>{children}</div>;
}
