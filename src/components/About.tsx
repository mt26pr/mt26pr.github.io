import { motion } from 'framer-motion';
import { aboutText, quickFacts } from '../data/portfolioData';
import { fadeUp } from '../lib/motion';
import { GlowCard } from './ui/GlowCard';
import { Reveal, RevealGroup } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="01" eyebrow="About" title="Infrastructure first. Software on top." />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
          <Reveal className="min-w-0 space-y-5 text-base leading-relaxed sm:text-lg">
            {aboutText.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>

          <RevealGroup className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
            {quickFacts.map(({ value, label, icon: Icon }) => (
              <motion.div key={label} variants={fadeUp} className="min-w-0">
                <GlowCard className="h-full p-5">
                  <Icon className="h-5 w-5 text-cyan" strokeWidth={1.75} />
                  <p className="mt-5 font-mono text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{value}</p>
                  <p className="mt-1 text-sm text-muted">{label}</p>
                </GlowCard>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
