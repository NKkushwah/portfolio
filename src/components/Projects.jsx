import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolioData'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading
        eyebrow="Featured Work"
        title="Projects built for real users"
        description="A selection of platforms I've designed and built end to end — from data model to deployment."
        align="center"
      />

      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="glass-card group flex flex-col overflow-hidden"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent opacity-80" />

              <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-bg/60">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-hover flex h-11 w-11 items-center justify-center rounded-full bg-gradient-primary text-white shadow-glow hover:scale-110 transition-transform"
                  aria-label={`Live demo of ${project.title}`}
                >
                  <FiExternalLink size={18} />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-hover flex h-11 w-11 items-center justify-center rounded-full glass text-white hover:scale-110 hover:border-accent/50 transition-transform"
                  aria-label={`GitHub repository for ${project.title}`}
                >
                  <FiGithub size={18} />
                </a>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
              <p className="text-xs font-mono text-accent mt-1">{project.subtitle}</p>
              <p className="text-sm text-secondary mt-3 flex-1">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="tech-badge">
                    {t}
                  </span>
                ))}
              </div>

              <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5">
                {project.features.slice(0, 6).map((f) => (
                  <li key={f} className="flex items-center gap-1.5 text-xs text-secondary">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-primary-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-hover btn-primary flex-1 !py-2.5 text-sm"
                >
                  Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-hover btn-outline flex-1 !py-2.5 text-sm"
                >
                  <FiGithub /> Code
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
