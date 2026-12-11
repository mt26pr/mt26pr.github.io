import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/portfolioData';
import type { IconType } from '../data/portfolioData';
import { fadeUp } from '../lib/motion';
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons';
import { GlowCard } from './ui/GlowCard';
import { Reveal, RevealGroup } from './ui/Reveal';

const channels: { label: string; value: string; href: string; icon: IconType; external: boolean }[] = [
  { label: 'Email', value: profile.links.emailLabel, href: profile.links.email, icon: Mail, external: false },
  { label: 'GitHub', value: profile.links.githubLabel, href: profile.links.github, icon: GitHubIcon, external: true },
  { label: 'LinkedIn', value: profile.links.linkedinLabel, href: profile.links.linkedin, icon: LinkedInIcon, external: true },
];

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.emailLabel);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable (insecure context); fall back to mail client.
      window.location.href = profile.links.email;
    }
  };

  return (
    <button type="button" onClick={copy} className="btn-secondary" aria-live="polite">
      {copied ? (
        <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
      {copied ? 'Copied to clipboard' : 'Copy email'}
    </button>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-linear-to-b from-midnight/90 to-obsidian/90 px-6 py-16 text-center sm:px-12 md:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-electric/25 blur-[100px]"
            />
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60" />

            <div className="relative">
              <p className="mb-5 flex items-center justify-center gap-3 font-mono text-xs tracking-[0.18em] text-cyan uppercase">
                <span className="text-electric/70">06</span>
                <span className="h-px w-8 bg-linear-to-r from-electric/60 to-transparent" aria-hidden="true" />
                Contact
              </p>
              <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
                Let&apos;s build something <span className="text-gradient">reliable.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
                Open to full-time and part-time IT roles in system administration, infrastructure, DevOps, and security.
                Based in Tallinn, happy to work on-site, hybrid, or remote.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a href={profile.links.email} className="btn-primary group">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send an Email
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <CopyEmailButton />
              </div>
              <p className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Tallinn, Estonia (EET / UTC+2)
              </p>
            </div>
          </div>
        </Reveal>

        <RevealGroup className="mt-5 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {channels.map(({ label, value, href, icon: Icon, external }) => (
            <motion.div key={label} variants={fadeUp} className="min-w-0">
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                className="group block h-full rounded-2xl"
              >
                <GlowCard className="flex h-full items-center gap-4 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric/25 bg-electric/10 text-cyan">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase">{label}</p>
                    <p className="mt-0.5 truncate text-sm text-ink">{value}</p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan"
                    aria-hidden="true"
                  />
                </GlowCard>
              </a>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
