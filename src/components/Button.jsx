export default function Button({ as: Component = 'a', variant = 'primary', className = '', children, ...props }) {
  const variants = {
    primary:
      'bg-slate-950 text-white shadow-glow hover:-translate-y-1 hover:bg-slate-800 dark:bg-neon dark:text-slate-950 dark:hover:bg-emerald-300',
    secondary:
      'border border-slate-300 bg-white/70 text-slate-950 hover:-translate-y-1 hover:border-neon hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:text-neon',
    ghost:
      'text-slate-700 hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
  };

  return (
    <Component
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
