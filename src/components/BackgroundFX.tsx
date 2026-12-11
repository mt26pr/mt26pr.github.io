import { useEffect, useRef } from 'react';

/**
 * Fixed decorative background: dot-grid texture, ambient radial glows,
 * and a faint spotlight that follows the pointer (desktop only).
 * Pointer updates are throttled with requestAnimationFrame and applied
 * through CSS variables to avoid React re-renders.
 */
export function BackgroundFX() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = spotRef.current;
    if (!el || !finePointer || reduced) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;

    const apply = () => {
      frame = 0;
      el.style.setProperty('--sx', `${x}px`);
      el.style.setProperty('--sy', `${y}px`);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    el.style.opacity = '1';
    apply();
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#050811_0%,#0a1128_45%,#050811_100%)]" />
      <div className="dot-grid absolute inset-0" />
      <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-electric/10 blur-[120px]" />
      <div className="absolute top-[30%] -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan/[0.06] blur-[120px]" />
      <div
        ref={spotRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(600px circle at var(--sx, 50%) var(--sy, 30%), rgba(59, 130, 246, 0.07), transparent 60%)',
        }}
      />
    </div>
  );
}
