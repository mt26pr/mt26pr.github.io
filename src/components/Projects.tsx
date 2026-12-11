import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { projectCategories, projects } from '../data/portfolioData';
import type { Project, ProjectCategory } from '../data/portfolioData';
import { EASE } from '../lib/motion';
import { GitHubIcon } from './icons/BrandIcons';
import { FilterTabs } from './ui/FilterTabs';
import { GlowCard } from './ui/GlowCard';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

type Filter = 'all' | ProjectCategory;

const categoryLabel: Record<ProjectCategory, string> = {
  web: 'Web & Full-Stack',
  infra: 'Infrastructure & Security',
  creative: '3D & Creative',
};

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <GlowCard as="article" tilt maxTilt={4} className="flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric/25 bg-linear-to-br from-electric/20 to-cyan/5">
          <Icon className="h-5 w-5 text-cyan" strokeWidth={1.75} />
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-md border border-cyan/25 bg-cyan/[0.08] px-2 py-0.5 font-mono text-[11px] text-cyan">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured
            </span>
          )}
          <span className="rounded-md border border-slate-700/60 bg-slate-800/40 px-2 py-0.5 font-mono text-[11px] text-slate-400">
            {categoryLabel[project.category]}
          </span>
        </div>
      </div>

      <h3 className="mt-6 text-lg font-semibold sm:text-xl">{project.title}</h3>
      <p className="mt-2.5 flex-1 text-[15px] leading-relaxed">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.tech.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-5 border-t border-line pt-4 text-sm">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-ink"
            aria-label={`${project.title} source code on GitHub`}
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
        )}
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-1.5 text-cyan transition-colors hover:text-ink"
            aria-label={`${project.title} live demo`}
          >
            Live Demo
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Demo on request
          </span>
        )}
      </div>
    </GlowCard>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const [hasFiltered, setHasFiltered] = useState(false);

  const handleFilterChange = (next: Filter) => {
    setHasFiltered(true);
    setFilter(next);
  };

  const options = useMemo(
    () =>
      projectCategories.map((c) => ({
        ...c,
        count: c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length,
      })),
    [],
  );

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Things I have designed, built, and shipped."
          description="From self-hosted web platforms to automated high-availability clusters and game-ready 3D assets."
        />

        <Reveal className="mb-10">
          <FilterTabs<Filter> label="Filter projects" options={options} value={filter} onChange={handleFilterChange} />
        </Reveal>

        <motion.ul layout className="grid grid-cols-1 grid-flow-dense gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                {...(hasFiltered
                  ? { animate: { opacity: 1, y: 0 } }
                  : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } })}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, ease: EASE }}
                className={`min-w-0 ${project.featured && filter === 'all' ? 'lg:col-span-2' : ''}`}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
