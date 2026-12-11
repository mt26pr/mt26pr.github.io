import { motion } from 'framer-motion';
import {
  Activity,
  Box,
  Braces,
  CodeXml,
  Container,
  Database,
  FileCode,
  GitBranch,
  Layers,
  Lock,
  Monitor,
  Radar,
  RefreshCw,
  Router,
  ScrollText,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { stack } from '../data/portfolioData';
import type { IconType } from '../data/portfolioData';
import { fadeUp } from '../lib/motion';
import { GlowCard } from './ui/GlowCard';
import { RevealGroup } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

/** Keyword -> icon rules for skill pills (first match wins). */
const iconRules: [RegExp, IconType][] = [
  [/docker|helm/i, Container],
  [/ansible/i, Workflow],
  [/proxmox|vmware|hyper-v/i, Layers],
  [/prometheus|grafana/i, Activity],
  [/keepalived/i, RefreshCw],
  [/graylog/i, ScrollText],
  [/^git$/i, GitBranch],
  [/linux|windows/i, Monitor],
  [/mikrotik|cisco/i, Router],
  [/nmap|penetration/i, Radar],
  [/openvpn|tailscale/i, Lock],
  [/active directory|gpo|applocker/i, ShieldCheck],
  [/sql/i, Database],
  [/react native/i, Smartphone],
  [/typescript|javascript|react/i, Braces],
  [/html|css/i, FileCode],
  [/shopify/i, ShoppingBag],
  [/three|blender|substance|unreal/i, Box],
];

const iconFor = (skill: string): IconType => iconRules.find(([re]) => re.test(skill))?.[1] ?? CodeXml;

/** Bento spans for each category card on large screens (12-col grid). */
const spans: Record<string, string> = {
  systems: 'lg:col-span-7',
  network: 'lg:col-span-5',
  backend: 'lg:col-span-5',
  frontend: 'lg:col-span-7',
};

export function Stack() {
  return (
    <section id="stack" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Technical Stack"
          title="Tools I use to build and run systems."
          description="Grouped by domain. No arbitrary percentage bars, just the technologies I have worked with in coursework, production, and the lab."
        />

        <RevealGroup className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
          {stack.map(({ id, title, description, icon: Icon, items }) => (
            <motion.div key={id} variants={fadeUp} className={`min-w-0 ${spans[id] ?? 'lg:col-span-6'}`}>
              <GlowCard className="h-full p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric/25 bg-linear-to-br from-electric/20 to-cyan/5">
                      <Icon className="h-5 w-5 text-cyan" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{title}</h3>
                      <p className="mt-0.5 text-sm">{description}</p>
                    </div>
                  </div>
                  <span className="hidden shrink-0 font-mono text-[11px] whitespace-nowrap text-slate-500 sm:block">
                    {String(items.length).padStart(2, '0')} tools
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {items.map((skill) => {
                    const SkillIcon = iconFor(skill);
                    return (
                      <li
                        key={skill}
                        className="group inline-flex items-center gap-2 rounded-lg border border-line bg-obsidian/50 px-3 py-1.5 text-[13px] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/45 hover:bg-electric/10 hover:text-ink"
                      >
                        <SkillIcon
                          className="h-3.5 w-3.5 text-electric/80 transition-colors group-hover:text-cyan"
                          strokeWidth={2}
                        />
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </GlowCard>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
