import { ArrowUp } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="font-mono text-sm">
            <span className="font-semibold text-ink">{profile.logo.mark}</span>
            <span className="text-electric"> // </span>
            <span className="text-muted">{profile.logo.handle}</span>
          </a>
          <p className="mt-2 text-sm text-slate-500">&copy; 2026 Marko Taro. Built in Tallinn, Estonia.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-slate-500 transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-slate-400 transition-colors hover:border-electric/40 hover:text-ink"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-slate-400 transition-colors hover:border-electric/40 hover:text-ink"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-slate-400 transition-colors hover:border-electric/40 hover:text-ink"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
