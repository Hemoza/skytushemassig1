import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { skills } from '../data/profile.js';

export default function Skills() {
  return (
    <section id="skills" className="section-spacing bg-mist dark:bg-slate-900">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Skills"
          title="A practical stack for modern products"
          description="Balanced across interface craft, server-side foundations, tooling, and product-quality delivery."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {skills.map(({ group, icon: Icon, items }, groupIndex) => (
            <motion.article
              key={group}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.08 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-neon dark:bg-white/10">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">{group}</h3>
              </div>

              <div className="mt-6 space-y-5">
                {items.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex justify-between text-sm font-semibold">
                      <span className="text-slate-700 dark:text-slate-200">{skill.name}</span>
                      <span className="text-slate-500 dark:text-slate-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-neon to-coral"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
