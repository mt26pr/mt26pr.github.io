import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDown, Globe, Waypoints } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { homelab, siemLogLines } from '../data/portfolioData';
import type { IconType } from '../data/portfolioData';
import { EASE, fadeUp } from '../lib/motion';
import { GlowCard } from './ui/GlowCard';
import { RevealGroup } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const levelClass = {
  INFO: 'text-blue-400',
  WARN: 'text-amber-300',
  ALERT: 'text-rose-400',
} as const;

const VISIBLE_LOGS = 6;

interface LogEntry {
  key: number;
  time: string;
  line: (typeof siemLogLines)[number];
}

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

function makeEntry(n: number): LogEntry {
  return { key: n, time: timeFormat.format(new Date()), line: siemLogLines[n % siemLogLines.length] };
}

/** Simulated live log stream, paused while off-screen. */
function LogStream() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [entries, setEntries] = useState<LogEntry[]>(() =>
    Array.from({ length: VISIBLE_LOGS }, (_, i) => makeEntry(i)),
  );

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const id = window.setInterval(() => {
      setEntries((prev) => {
        const next = makeEntry(prev[prev.length - 1].key + 1);
        return [...prev.slice(-(VISIBLE_LOGS - 1)), next];
      });
    }, 1800);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion]);

  return (
    <div
      ref={ref}
      className="relative mt-6 w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-line bg-[rgba(5,8,17,0.7)] p-3.5 font-mono text-[11px] leading-6 sm:p-4 sm:text-xs"
      aria-label="Simulated security log stream"
      role="img"
    >
      <div className="mb-2 flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <span className="truncate">stream: router-security</span>
        <span className="flex shrink-0 items-center gap-1.5 text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
          live
        </span>
      </div>
      <ul className="space-y-0.5">
        <AnimatePresence initial={false} mode="popLayout">
          {entries.map(({ key, time, line }) => (
            <motion.li
              key={key}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex min-w-0 items-center gap-2 whitespace-nowrap sm:gap-3"
            >
              <span className="hidden shrink-0 text-slate-600 sm:inline">{time}</span>
              <span className={`w-10 shrink-0 sm:w-11 ${levelClass[line.level]}`}>{line.level}</span>
              <span className="w-16 shrink-0 truncate text-cyan/80 sm:w-[4.5rem]">{line.source}</span>
              <span className="min-w-0 flex-1 truncate text-slate-300">{line.message}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-[rgba(5,8,17,0.9)] to-transparent"
      />
    </div>
  );
}

function CardHeader({
  icon: Icon,
  label,
  title,
}: {
  icon: IconType;
  label: string;
  title: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric/25 bg-linear-to-br from-electric/20 to-cyan/5">
        <Icon className="h-5 w-5 text-cyan" strokeWidth={1.75} />
      </div>
      <div>
        <p className="font-mono text-[11px] tracking-[0.16em] text-electric uppercase">{label}</p>
        <h3 className="mt-1 text-lg font-semibold sm:text-xl">{title}</h3>
      </div>
    </div>
  );
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Homelab() {
  const { hypervisor, network, security, services } = homelab;

  return (
    <section id="homelab" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[30rem] w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-electric/[0.07] blur-[120px]"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Homelab"
          title="Self-hosted infrastructure, built and broken at home."
          description="A production-minded lab for virtualization, network segmentation, security monitoring, and containerized services."
        />

        <RevealGroup className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Security & SIEM */}
          <motion.div variants={fadeUp} className="min-w-0 lg:col-span-7">
            <GlowCard className="flex h-full flex-col p-6 sm:p-7">
              <CardHeader icon={security.icon} label={security.title} title={security.name} />
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed">{security.description}</p>
              <LogStream />
              <Tags items={security.tags} />
            </GlowCard>
          </motion.div>

          {/* Hypervisor */}
          <motion.div variants={fadeUp} className="min-w-0 lg:col-span-5">
            <GlowCard className="flex h-full flex-col p-6 sm:p-7">
              <CardHeader icon={hypervisor.icon} label={hypervisor.title} title={hypervisor.name} />
              <p className="mt-4 text-[15px] leading-relaxed">{hypervisor.description}</p>
              <ul className="mt-5 space-y-2 font-mono text-xs">
                {hypervisor.guests.map((g) => (
                  <li
                    key={g.id}
                    className="flex items-center justify-between rounded-lg border border-line bg-obsidian/50 px-3.5 py-2"
                  >
                    <span className="flex items-center gap-2 text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                      {g.name}
                    </span>
                    <span className="text-slate-500">
                      {g.id} <span className="text-electric/80">{g.kind}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <Tags items={hypervisor.tags} />
            </GlowCard>
          </motion.div>

          {/* Network & Edge */}
          <motion.div variants={fadeUp} className="min-w-0 lg:col-span-5">
            <GlowCard className="flex h-full flex-col p-6 sm:p-7">
              <CardHeader icon={network.icon} label={network.title} title={network.name} />
              <p className="mt-4 text-[15px] leading-relaxed">{network.description}</p>

              <div
                className="mt-5 flex flex-col items-center gap-1.5 rounded-xl border border-line bg-[rgba(5,8,17,0.55)] px-3 py-4 font-mono text-[11px]"
                aria-hidden="true"
              >
                <span className="flex items-center gap-1.5 rounded-md border border-line bg-obsidian/70 px-2.5 py-1 text-slate-400">
                  <Globe className="h-3 w-3" /> WAN / PPPoE
                </span>
                <ArrowDown className="h-3 w-3 text-electric/60" />
                <span className="rounded-md border border-electric/40 bg-electric/10 px-2.5 py-1 text-ink">hAP ax2</span>
                <ArrowDown className="h-3 w-3 text-electric/60" />
                <div className="flex flex-wrap justify-center gap-1.5">
                  {network.vlans.map((v) => (
                    <span key={v.id} className="rounded-md border border-line bg-obsidian/70 px-2 py-1 text-slate-400">
                      {v.id} <span className="text-cyan">{v.name}</span>
                    </span>
                  ))}
                </div>
                <span className="mt-1.5 flex items-center gap-1.5 text-emerald-400/90">
                  <Waypoints className="h-3 w-3" /> tailscale mesh overlay
                </span>
              </div>
              <Tags items={network.tags} />
            </GlowCard>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp} className="min-w-0 lg:col-span-7">
            <GlowCard className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <CardHeader icon={services.icon} label="Docker" title={services.title} />
                <p className="font-mono text-xs text-slate-500">{services.description}</p>
              </div>
              <ul className="mt-6 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                {services.items.map(({ name, role, icon: Icon, port }) => (
                  <li
                    key={name}
                    className="group flex flex-col justify-between rounded-xl border border-line bg-obsidian/40 p-4 transition-colors duration-300 hover:border-electric/40"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-5 w-5 text-cyan transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} />
                        <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-emerald-400 uppercase">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                          up
                        </span>
                      </div>
                      <p className="mt-3.5 font-medium text-ink">{name}</p>
                      <p className="mt-0.5 text-sm text-muted">{role}</p>
                    </div>
                    <p className="mt-3 font-mono text-[11px] text-slate-500">{port}</p>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </motion.div>
        </RevealGroup>
      </div>
    </section>
  );
}
