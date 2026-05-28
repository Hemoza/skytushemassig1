import BackToTop from './BackToTop.jsx';
import { navLinks, profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/70 py-10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
      <div className="container-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#home" className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {profile.name}
          </a>
          <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Building crisp, scalable web products with care and performance in mind.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-3 text-sm">
          {navLinks.slice(0, 5).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-slate-600 transition hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <BackToTop />
      </div>

      <div className="container-shell mt-8 text-sm text-slate-500 dark:text-slate-500">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  );
}
