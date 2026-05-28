import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import Button from '../components/Button.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { projects } from '../data/profile.js';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const categories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], []);
  const filteredProjects =
    activeCategory === 'All' ? projects : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section-spacing bg-white dark:bg-slate-950">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected builds with real product constraints"
          description="A mix of dashboards, commerce, mobile prototypes, and backend foundations."
        />

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`focus-ring rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? 'bg-slate-950 text-white dark:bg-neon dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-neon dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="glass-panel group overflow-hidden rounded-3xl"
            >
              <button type="button" onClick={() => setSelectedProject(project)} className="block w-full text-left">
                <img
                  src={project.image}
                  alt={`${project.title} thumbnail`}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
              <div className="p-6">
                <p className="text-sm font-semibold text-neon">{project.category}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={project.live} target="_blank" rel="noreferrer" className="px-4 py-2.5">
                    <FiExternalLink aria-hidden="true" />
                    Live
                  </Button>
                  <Button href={project.github} target="_blank" rel="noreferrer" variant="secondary" className="px-4 py-2.5">
                    <FiGithub aria-hidden="true" />
                    Code
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
