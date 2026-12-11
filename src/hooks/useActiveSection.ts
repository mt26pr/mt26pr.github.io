import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in the reading zone of the viewport.
 * Returns null while above the first tracked section.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Map<string, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
        const current = ids.find((id) => visible.get(id));
        // Keep the last active section while scrolling through gaps,
        // and clear it only when back above the first section.
        if (current) setActive(current);
        else if (elements[0].getBoundingClientRect().top > window.innerHeight * 0.4) setActive(null);
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
