import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { baseTransition, fadeUp, inViewOnce, stagger } from '../../lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Scroll-triggered fade-up reveal for a single block. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
      variants={{
        hidden: fadeUp.hidden,
        visible: { opacity: 1, y: 0, transition: { ...baseTransition, delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  gap?: number;
}

/** Container that staggers its motion children (use with `fadeUp` variants). */
export function RevealGroup({ children, className, gap = 0.08 }: RevealGroupProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
      variants={stagger(gap)}
    >
      {children}
    </motion.div>
  );
}
