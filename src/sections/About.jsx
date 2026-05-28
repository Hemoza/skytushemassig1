import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { education, profile, skills } from '../data/profile.js';

export default function About() {
  return (
    <section id="about" className="section-spacing bg-white dark:bg-slate-950">
      <div className="container-shell">
        <SectionHeading
          eyebrow="About"
          title="Product-minded engineering with a designer's eye"
          description="I care about the full journey: architecture, accessibility, motion, performance, and whether the product feels obvious to use."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">Bio</h3>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{profile.bio}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {skills.map(({ group, icon: Icon }) => (
                <div key={group} className="rounded-2xl border border-slate-200 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
                  <Icon className="text-2xl text-neon" aria-hidden="true" />
                  <p className="mt-3 font-semibold text-slate-950 dark:text-white">{group}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Production-ready workflows</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid gap-6"
          >
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Experience</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">
                4+ years shipping full-stack interfaces, dashboards, APIs, and polished product websites.
              </p>
            </div>
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Education</h3>
              <ul className="mt-3 space-y-3 text-slate-600 dark:text-slate-300">
                {education.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-neon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
