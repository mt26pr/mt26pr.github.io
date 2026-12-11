import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SquareTerminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { terminalTabs } from '../data/portfolioData';
import type { TerminalTab, TerminalTone } from '../data/portfolioData';
import { EASE } from '../lib/motion';

const toneClass: Record<TerminalTone, string> = {
  default: 'text-slate-200',
  muted: 'text-slate-500',
  accent: 'text-cyan',
  success: 'text-emerald-400',
  warn: 'text-amber-300',
  key: 'text-blue-400',
};

const TYPE_SPEED_MS = 45;
const AUTO_ROTATE_MS = 8000;

function Prompt() {
  return (
    <span className="select-none">
      <span className="text-emerald-400">marko@tallinn</span>
      <span className="text-slate-500">:</span>
      <span className="text-blue-400">~</span>
      <span className="text-slate-500">$ </span>
    </span>
  );
}

function useTallinnClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Tallinn',
      hour: '2-digit',
      minute: '2-digit',
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** One command run: types the command, then reveals its output. */
function Session({ tab, instant }: { tab: TerminalTab; instant: boolean }) {
  const [typed, setTyped] = useState(instant ? tab.command.length : 0);
  const done = typed >= tab.command.length;

  useEffect(() => {
    if (done) return;
    const id = window.setTimeout(() => setTyped((n) => n + 1), TYPE_SPEED_MS);
    return () => window.clearTimeout(id);
  }, [typed, done]);

  return (
    <div>
      <p className="whitespace-pre-wrap break-words sm:whitespace-pre">
        <Prompt />
        <span className="text-slate-100">{tab.command.slice(0, typed)}</span>
        {!done && <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-blink bg-cyan" />}
      </p>
      {done && (
        <motion.div
          className="mt-2 space-y-0.5"
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: instant ? 0 : 0.06 } } }}
        >
          {tab.lines.map((line, i) => (
            <motion.p
              key={i}
              className="whitespace-pre-wrap break-words sm:whitespace-pre"
              variants={{
                hidden: { opacity: 0, x: -6 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASE } },
              }}
            >
              {line.map((seg, j) => (
                <span key={j} className={toneClass[seg.tone ?? 'default']}>
                  {seg.text}
                </span>
              ))}
            </motion.p>
          ))}
          <motion.p
            className="whitespace-pre-wrap break-words pt-2 sm:whitespace-pre"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          >
            <Prompt />
            <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-blink bg-cyan" />
          </motion.p>
        </motion.div>
      )}
    </div>
  );
}

export function Terminal() {
  const reduceMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [pinned, setPinned] = useState(false);
  const time = useTallinnClock();
  const tab = terminalTabs[index];

  // Auto-cycle through commands until the visitor picks one.
  useEffect(() => {
    if (pinned || reduceMotion) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % terminalTabs.length), AUTO_ROTATE_MS);
    return () => window.clearTimeout(id);
  }, [index, pinned, reduceMotion]);

  return (
    <div className="relative w-full max-w-full min-w-0">
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(59,130,246,0.22),transparent)] blur-2xl"
      />
      <div className="glass-card overflow-hidden rounded-2xl bg-[rgba(8,13,28,0.82)] shadow-[0_30px_80px_-30px_rgba(6,182,212,0.35)]">
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          </div>
          <p className="flex flex-1 items-center justify-center gap-2 font-mono text-xs text-slate-500">
            <SquareTerminal className="h-3.5 w-3.5" aria-hidden="true" />
            marko@tallinn: ~
          </p>
          <span className="w-10" aria-hidden="true" />
        </div>

        {/* Command tabs */}
        <div role="tablist" aria-label="Terminal commands" className="flex gap-1 overflow-x-auto border-b border-line px-2 py-2">
          {terminalTabs.map((t, i) => {
            const active = i === index;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="terminal-output"
                onClick={() => {
                  setPinned(true);
                  setIndex(i);
                }}
                className={`relative shrink-0 rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                  active ? 'text-ink' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="terminal-tab"
                    className="absolute inset-0 rounded-md bg-electric/15 ring-1 ring-electric/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Output */}
        <div
          id="terminal-output"
          role="tabpanel"
          aria-live="polite"
          className="min-h-[16.5rem] overflow-x-auto px-3.5 py-4 font-mono text-[11.5px] leading-relaxed sm:h-[17.5rem] sm:px-5 sm:text-[13px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Session tab={tab} instant={reduceMotion} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[11px] text-slate-500">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            ssh tallinn-ee
          </span>
          <span>{time ? `Tallinn ${time}` : 'Tallinn'}</span>
        </div>
      </div>
    </div>
  );
}
