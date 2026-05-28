import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import Button from '../components/Button.jsx';
import ParticlesBackground from '../components/ParticlesBackground.jsx';
import useTyping from '../hooks/useTyping.js';
import { profile } from '../data/profile.js';

export default function Hero() {
  const typed = useTyping(['React interfaces.', 'scalable APIs.', 'premium web products.']);

  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden pt-28">
      <ParticlesBackground />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgba(67,217,173,0.22),transparent_30%),radial-gradient(circle_at_85%_25%,rgba(255,107,107,0.16),transparent_32%),linear-gradient(135deg,#f6f8fb,#eef2ff_45%,#f8fafc)] dark:bg-[radial-gradient(circle_at_20%_15%,rgba(67,217,173,0.18),transparent_30%),radial-gradient(circle_at_85%_25%,rgba(139,92,246,0.18),transparent_32%),linear-gradient(135deg,#08111f,#111827_50%,#0f172a)]" />

      <div className="container-shell grid min-h-[calc(100vh-7rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="inline-flex rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            Available for freelance and full-time roles
          </p>
          <h1 className="mt-7 font-display text-4xl font-bold leading-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            {profile.name}
            <span className="mt-2 block text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-coral to-violet">
              builds {typed}
              <span className="text-neon">|</span>
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{profile.intro}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#projects">
              View Projects
              <FiArrowRight aria-hidden="true" />
            </Button>
            <Button href="/resume.txt" download variant="secondary">
              <FiDownload aria-hidden="true" />
              Download Resume
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {profile.socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition hover:-translate-y-1 hover:border-neon hover:text-neon dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass-panel relative rounded-[2rem] p-5"
        >
          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-slate-100 shadow-2xl dark:border-white/10">
            <div className="mb-5 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-coral" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-neon" />
            </div>
            <pre className="overflow-hidden whitespace-pre-wrap text-sm leading-7 text-slate-300">
              <code>{`const developer = {
  name: '${profile.name}',
  focus: ['React', 'Node.js', 'UX'],
  values: ['clean code', 'speed', 'accessibility'],
  status: 'shipping thoughtful products'
};`}</code>
            </pre>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/70 p-4 text-center dark:bg-white/5">
                <p className="font-display text-2xl font-bold text-slate-950 dark:text-white">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
