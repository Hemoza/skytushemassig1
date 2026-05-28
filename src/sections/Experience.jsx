import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { timeline } from '../data/profile.js';

export default function Experience() {
  return (
    <section id="experience" className="section-spacing bg-mist dark:bg-slate-900">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Timeline"
          title="Experience built through shipping"
          description="Roles focused on execution, collaboration, and dependable product outcomes."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-slate-200 dark:bg-white/10 sm:left-1/2" />
          <div className="space-y-8">
            {timeline.map((item, index) => {
              const isRight = index % 2 !== 0;

              return (
                <motion.article
                  key={item.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className={`relative pl-12 sm:w-1/2 sm:pl-0 ${isRight ? 'sm:ml-auto sm:pl-10' : 'sm:pr-10'}`}
                >
                  <span
                    className={`absolute left-[11px] top-6 h-3 w-3 rounded-full bg-neon ring-8 ring-mist dark:ring-slate-900 sm:left-auto ${
                      isRight ? 'sm:-left-1.5' : 'sm:-right-1.5'
                    }`}
                  />
                  <div className="glass-panel rounded-3xl p-6">
                    <p className="text-sm font-bold text-neon">{item.year}</p>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{item.company}</p>
                    <p className="mt-4 text-slate-600 dark:text-slate-300">{item.detail}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
