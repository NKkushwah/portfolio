import { motion } from 'framer-motion'
import { FiCode, FiLayers, FiZap } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { profile } from '../data/portfolioData'

const highlights = [
  {
    icon: FiCode,
    title: 'Clean Architecture',
    text: 'Structured, reusable code that scales with the product instead of fighting it.',
  },
  {
    icon: FiLayers,
    title: 'Full Ownership',
    text: 'Comfortable across the stack — database schema, API design, and pixel-level UI.',
  },
  {
    icon: FiZap,
    title: 'Performance First',
    text: 'Every build is measured against real Lighthouse scores, not guesses.',
  },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="glass-card relative aspect-[4/5] w-full overflow-hidden p-2">
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10">
              <span className="font-display text-7xl font-bold gradient-text">NK</span>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 glass-card p-4 hidden sm:block">
            <p className="font-display text-2xl font-bold text-white">B.Tech CSE</p>
            <p className="text-xs text-secondary">ITM University, Gwalior · 2026</p>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="About Me"
            title="Turning ideas into reliable, scalable products"
            description={profile.summary}
          />

          <div className="space-y-5">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card cursor-hover flex items-start gap-4 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-white">
                  <h.icon size={20} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white">{h.title}</h3>
                  <p className="text-sm text-secondary mt-1">{h.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
