import { FiArrowUp } from 'react-icons/fi';

export default function BackToTop() {
  return (
    <a
      href="#home"
      aria-label="Back to top"
      className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-lg transition hover:-translate-y-1 hover:border-neon hover:text-neon dark:border-white/10 dark:bg-slate-900 dark:text-white"
    >
      <FiArrowUp aria-hidden="true" />
    </a>
  );
}
