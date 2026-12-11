import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, GraduationCap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { timeline } from '../data/portfolioData';
import type { TimelineEntry, TimelineType } from '../data/portfolioData';
import { EASE } from '../lib/motion';
import { FilterTabs } from './ui/FilterTabs';
import { GlowCard } from './ui/GlowCard';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

type Filter = 'all' | TimelineType;

function TimelineCard({ entry }: { entry: TimelineEntry }) {
  const Icon = entry.icon;
  const TypeIcon = entry.type === 'work' ? Briefcase : GraduationCap;

  return (
    <div className="relative pl-12 sm:pl-16">
      {/* Node */}
      <div className="absolute top-5 left-0 flex h-9 w-9 items-center justify-center rounded-xl border border-electric/30 bg-midnight shadow-[0_0_24px_-6px_rgba(59,130,246,0.6)] sm:left-2">
        <Icon className="h-4 w-4 text-cyan" strokeWidth={1.75} />
      </div>

      <GlowCard as="article" className="p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h3 className="text-lg leading-snug font-semibold sm:text-xl">{entry.role}</h3>
            <p className="mt-1 text-sm text-slate-300">
              {entry.orgUrl ? (
                <a
                  href={entry.orgUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-1 transition-colors hover:text-cyan"
                >
                  {entry.org}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                entry.org
              )}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/60 bg-slate-800/40 px-2 py-0.5 font-mono text-[11px] text-slate-400 capitalize">
              <TypeIcon className="h-3 w-3" aria-hidden="true" />
              {entry.type}
            </span>
            <time className="rounded-md border border-cyan/20 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-cyan">
              {entry.period}
            </time>
          </div>
        </div>

        <ul className="mt-4 space-y-1.5 text-[15px] leading-snug">
          {entry.points.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span className="mt-[0.52rem] h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {entry.tags && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Skills">
            {entry.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </GlowCard>
    </div>
  );
}

export function Experience() {
  const [filter, setFilter] = useState<Filter>('all');
  const [hasFiltered, setHasFiltered] = useState(false);

  const handleFilterChange = (next: Filter) => {
    setHasFiltered(true);
    setFilter(next);
  };

  const options = useMemo(
    () => [
      { id: 'all' as const, label: 'All', count: timeline.length },
      { id: 'work' as const, label: 'Work', count: timeline.filter((t) => t.type === 'work').length },
      { id: 'education' as const, label: 'Education', count: timeline.filter((t) => t.type === 'education').length },
    ],
    [],
  );

  const items = filter === 'all' ? timeline : timeline.filter((t) => t.type === filter);

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience & Education"
          title="Where I have worked and what I am learning."
          description="Hands-on roles across e-commerce, software QA, and hardware, backed by a systems administration degree in progress."
        />

        <Reveal className="mb-10">
          <FilterTabs<Filter> label="Filter timeline" options={options} value={filter} onChange={handleFilterChange} />
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[17px] w-px bg-linear-to-b from-electric/50 via-electric/20 to-transparent sm:left-[25px]"
          />
          <motion.ol layout className="space-y-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((entry) => (
                <motion.li
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  {...(hasFiltered
                    ? { animate: { opacity: 1, y: 0 } }
                    : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } })}
                  exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <TimelineCard entry={entry} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
