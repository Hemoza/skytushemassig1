import { AnimatePresence, motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi';
import Button from './Button.jsx';

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project preview`}
          onClick={onClose}
        >
          <motion.article
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-neon">{project.category}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/5 text-slate-700 transition hover:bg-slate-900/10 dark:bg-white/10 dark:text-white"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <img
              src={project.image}
              alt={`${project.title} interface preview`}
              loading="lazy"
              className="mt-6 aspect-video w-full rounded-2xl object-cover"
            />
            <p className="mt-5 text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={project.live} target="_blank" rel="noreferrer">
                <FiExternalLink aria-hidden="true" />
                Live Demo
              </Button>
              <Button href={project.github} target="_blank" rel="noreferrer" variant="secondary">
                <FiGithub aria-hidden="true" />
                GitHub
              </Button>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
