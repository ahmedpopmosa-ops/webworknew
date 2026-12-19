import { useEffect, useRef } from 'react';

// Hero background: light beams plus a spotlight that follows the mouse. Decorative, hidden
// from assistive tech. The moving light is two HTML layers of dashed beams that slide along the
// beam direction and fade (transform + opacity only, so the browser composites it on the GPU).
const PATHS = [
  'M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875',
  'M-345 -229C-345 -229 -277 176 187 303C651 430 719 835 719 835',
  'M-310 -269C-310 -269 -242 136 222 263C686 390 754 795 754 795',
  'M-275 -309C-275 -309 -207 96 257 223C721 350 789 755 789 755',
  'M-240 -349C-240 -349 -172 56 292 183C756 310 824 715 824 715',
  'M-205 -389C-205 -389 -137 16 327 143C791 270 859 675 859 675',
  'M-170 -429C-170 -429 -102 -24 362 103C826 230 894 635 894 635',
  'M-135 -469C-135 -469 -67 -64 397 63C861 190 929 595 929 595',
  'M-100 -509C-100 -509 -32 -104 432 23C896 150 964 555 964 555',
  'M-65 -549C-65 -549 3 -144 467 -17C931 110 999 515 999 515',
];

export default function HeroBackground() {
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spot.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const parent = el.parentElement!;
    const move = (e: MouseEvent) => {
      const r = parent.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - r.left}px`);
      el.style.setProperty('--y', `${e.clientY - r.top}px`);
      el.style.opacity = '1';
    };
    parent.addEventListener('mousemove', move);
    return () => parent.removeEventListener('mousemove', move);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 696 316" preserveAspectRatio="xMidYMid slice" fill="none">
        {PATHS.map((d, i) => (
          <path key={`base-${i}`} d={d} stroke="#1e3a8a" strokeOpacity="0.45" strokeWidth="0.6" />
        ))}
      </svg>
      {[0, 1].map(layer => (
        <div key={layer} className="hero-beam-layer absolute -inset-[80px]" style={{ animationDelay: `${layer * -4}s` }}>
          <svg className="absolute inset-[80px] w-[calc(100%-160px)] h-[calc(100%-160px)]" viewBox="0 0 696 316" preserveAspectRatio="xMidYMid slice" fill="none">
            <defs>
              <linearGradient id={`beam-grad-${layer}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100%">
                <stop stopColor="#3b82f6" stopOpacity="0" />
                <stop offset="0.5" stopColor="#60a5fa" />
                <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
              </linearGradient>
            </defs>
            {PATHS.map((d, i) => i % 2 === layer && (
              <path key={i} d={d} stroke={`url(#beam-grad-${layer})`} strokeWidth="1.6" strokeLinecap="round"
                strokeDasharray="160 1040" strokeDashoffset={(i * 260) % 1200} />
            ))}
          </svg>
        </div>
      ))}
      <div
        ref={spot}
        className="absolute inset-0 opacity-0 transition-opacity duration-700"
        style={{ background: 'radial-gradient(600px circle at var(--x, 50%) var(--y, 40%), rgba(59,130,246,0.18), transparent 60%)' }}
      />
    </div>
  );
}
