import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <section id="certifications" className="section !pt-0">
      <SectionHeading
        eyebrow="Certifications"
        title="Certified & always learning"
        description="Credentials that back up the hands-on skills above."
        align="center"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card cursor-hover flex items-start gap-4 p-6"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-white">
              <FiAward size={20} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-white leading-snug">{cert.title}</h3>
              <p className="text-sm text-secondary mt-1">
                {cert.issuer}
                {cert.year ? ` · ${cert.year}` : ''}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
