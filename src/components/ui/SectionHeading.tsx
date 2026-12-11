import { motion } from 'framer-motion';
import { fadeUp, inViewOnce, stagger } from '../../lib/motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ index, eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <motion.header
      className={`mb-12 max-w-2xl md:mb-16 ${centered ? 'mx-auto text-center' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
      variants={stagger(0.08)}
    >
      <motion.p
        variants={fadeUp}
        className={`mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-cyan uppercase ${centered ? 'justify-center' : ''}`}
      >
        <span className="text-electric/70">{index}</span>
        <span className="h-px w-8 bg-linear-to-r from-electric/60 to-transparent" aria-hidden="true" />
        {eyebrow}
      </motion.p>
      <motion.h2 variants={fadeUp} className="text-3xl font-semibold sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </motion.h2>
      {description && (
        <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-muted md:text-lg">
          {description}
        </motion.p>
      )}
    </motion.header>
  );
}
