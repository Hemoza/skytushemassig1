import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { services } from '../data/profile.js';

export default function Services() {
  return (
    <section id="services" className="section-spacing bg-white dark:bg-slate-950">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Services"
          title="How I can help your product move faster"
          description="Focused engagements for founders, studios, and teams that need thoughtful technical execution."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, icon: Icon, description }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="glass-panel rounded-3xl p-6 transition hover:-translate-y-2 hover:border-neon/50"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-neon dark:bg-white/10">
                <Icon aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
