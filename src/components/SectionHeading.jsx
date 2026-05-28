import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-neon">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-slate-600 dark:text-slate-300">{description}</p>}
    </motion.div>
  );
}
