import { motion } from 'framer-motion'
import { FiCode, FiServer, FiShield, FiDatabase } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { services } from '../data/portfolioData'

const iconMap = {
  code: FiCode,
  server: FiServer,
  shield: FiShield,
  database: FiDatabase,
}

export default function Services() {
  return (
    <section id="services" className="section">
      <SectionHeading
        eyebrow="Services"
        title="What I can build for you"
        description="Focused engagements that take a product from idea to a live, maintainable platform."
        align="center"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] || FiCode
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card cursor-hover group p-7"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-secondary leading-relaxed">{service.description}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
