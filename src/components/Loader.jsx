import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-mist text-slate-950 dark:bg-slate-950 dark:text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
    >
      <div className="text-center">
        <div className="relative mx-auto h-16 w-16 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-glass dark:border-white/10 dark:bg-slate-900">
          <span className="absolute inset-y-0 left-0 w-1/2 bg-neon/80 animate-shimmer" />
          <span className="absolute inset-3 rounded-xl border border-slate-200 dark:border-white/10" />
        </div>
        <p className="mt-5 text-sm font-semibold tracking-[0.25em] text-slate-500 dark:text-slate-400">
          LOADING
        </p>
      </div>
    </motion.div>
  );
}
