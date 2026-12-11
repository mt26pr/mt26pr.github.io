import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useCallback, useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  /** Enable a subtle 3D tilt that follows the pointer. */
  tilt?: boolean;
  /** Max tilt in degrees. */
  maxTilt?: number;
  as?: 'div' | 'article' | 'li';
}

const SPRING = { stiffness: 220, damping: 22, mass: 0.6 };

/**
 * Glass surface whose border lights up under the pointer.
 * Pointer coordinates are written to CSS variables (--mx / --my)
 * so the glow is GPU-composited without React re-renders.
 */
export function GlowCard({ children, className = '', tilt = false, maxTilt = 5, as = 'div' }: GlowCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const enableTilt = tilt && !reduceMotion;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), SPRING);

  const handleMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      const el = ref.current;
      if (!el || e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      if (enableTilt) {
        px.set(x / rect.width);
        py.set(y / rect.height);
      }
    },
    [enableTilt, px, py],
  );

  const handleLeave = useCallback(() => {
    px.set(0.5);
    py.set(0.5);
  }, [px, py]);

  const MotionTag = as === 'article' ? motion.article : as === 'li' ? motion.li : motion.div;

  return (
    <MotionTag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={enableTilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={`glass-card ${className}`}
    >
      {children}
    </MotionTag>
  );
}
