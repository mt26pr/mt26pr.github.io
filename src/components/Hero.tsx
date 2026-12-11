import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { EASE } from '../lib/motion';
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons';
import { Terminal } from './Terminal';

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
};

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center pt-28 pb-20 md:pt-32">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
        <motion.div initial="hidden" animate="visible" variants={container} className="min-w-0">
          <motion.div
            variants={item}
            className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] py-1.5 pr-3.5 pl-2.5 text-xs text-slate-300 sm:text-[13px]"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-300/80" aria-hidden="true" />
            <span>
              {profile.location}
              <span className="mx-1.5 text-slate-500" aria-hidden="true">
                &bull;
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-gradient pb-2 text-5xl font-semibold tracking-tighter sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p variants={item} className="mt-4 text-xl leading-snug font-medium text-ink/90 sm:text-2xl">
            {profile.subheadline}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.bio}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer noopener" className="btn-secondary">
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer noopener" className="btn-secondary">
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6 font-mono"
          >
            {[
              ['Base', 'Tallinn, EE'],
              ['Study', 'TalTech'],
              ['Focus', 'Infra & Security'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] tracking-widest text-slate-500 uppercase">{k}</dt>
                <dd className="mt-1 text-sm text-ink">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.45 }}
          className="w-full min-w-0"
        >
          <Terminal />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] tracking-[0.25em] text-slate-500 uppercase transition-colors hover:text-cyan md:flex"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
