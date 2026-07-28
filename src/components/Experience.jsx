import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { experience } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        eyebrow="Experience"
        title="A timeline of shipped work"
        description="Every role sharpened a different part of the stack — here's the path so far."
      />

      <div className="relative">
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent sm:left-1/2" />

        <div className="space-y-12">
          {experience.map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative flex flex-col sm:flex-row sm:items-start gap-6 pl-10 sm:pl-0 ${
                i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              <div className="absolute left-0 top-1 h-4 w-4 rounded-full bg-gradient-primary shadow-glow sm:left-1/2 sm:-translate-x-1/2" />

              <div className="sm:w-1/2" />

              <div className={`glass-card cursor-hover w-full sm:w-1/2 p-6 ${i % 2 === 0 ? 'sm:pl-10' : 'sm:pr-10'}`}>
                <span className="font-mono text-xs text-accent">{item.year}</span>
                <h3 className="font-display text-lg font-semibold text-white mt-1">{item.role}</h3>
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-hover text-sm text-primary-400 hover:text-accent transition-colors mb-3 inline-block"
                  >
                    {item.company}
                  </a>
                ) : (
                  <p className="text-sm text-primary-400 mb-3">{item.company}</p>
                )}
                <p className="text-sm text-secondary mb-3">{item.description}</p>
                <ul className="space-y-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm text-secondary">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
