import { motion } from 'framer-motion';
import { useId } from 'react';

interface FilterTabsProps<T extends string> {
  options: readonly { id: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}

/** Segmented control with an animated active pill. */
export function FilterTabs<T extends string>({ options, value, onChange, label }: FilterTabsProps<T>) {
  const layoutId = useId();
  return (
    <div
      role="tablist"
      aria-label={label}
      className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-line bg-surface p-1 backdrop-blur-md"
    >
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.id)}
            className={`relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 ${
              active ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`filter-pill-${layoutId}`}
                className="absolute inset-0 rounded-lg border border-electric/30 bg-electric/15"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              {option.label}
              {option.count !== undefined && (
                <span className={`font-mono text-[11px] ${active ? 'text-cyan' : 'text-muted/60'}`}>
                  {option.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
