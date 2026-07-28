import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiMail, FiMapPin, FiPhone, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { profile } from '../data/portfolioData'

// Replace these with your own EmailJS credentials from https://www.emailjs.com
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const contactInfo = [
  { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: FiMapPin, label: 'Location', value: profile.location, href: undefined },
]

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
        // EmailJS not configured yet — simulate success so the UI can be demoed.
        await new Promise((res) => setTimeout(res, 900))
        setStatus('success')
        formRef.current?.reset()
        return
      }

      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      setStatus('success')
      formRef.current?.reset()
    } catch (err) {
      console.error(err)
      setStatus('error')
    } finally {
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="section">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something great"
        description="Have a project in mind or an open role? I usually reply within a day."
        align="center"
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-2 space-y-5"
        >
          {contactInfo.map((item) => (
            <div key={item.label} className="glass-card cursor-hover flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-white">
                <item.icon size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-secondary">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="cursor-hover font-medium text-white hover:text-accent transition-colors">
                    {item.value}
                  </a>
                ) : (
                  <p className="font-medium text-white">{item.value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="glass-card p-6">
            <p className="text-sm text-secondary leading-relaxed">
              Prefer email? Reach out directly and I&apos;ll get back with next steps, typical
              timelines and a rough estimate for your project.
            </p>
          </div>
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass-card lg:col-span-3 space-y-5 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-wider text-secondary">
                Name
              </label>
              <input
                id="name"
                name="user_name"
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-secondary/60 outline-none transition-colors focus:border-accent/50"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-wider text-secondary">
                Email
              </label>
              <input
                id="email"
                name="user_email"
                type="email"
                required
                placeholder="you@company.com"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-secondary/60 outline-none transition-colors focus:border-accent/50"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="mb-2 block text-xs uppercase tracking-wider text-secondary">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="Project inquiry"
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-secondary/60 outline-none transition-colors focus:border-accent/50"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-wider text-secondary">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell me a bit about your project..."
              className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-secondary/60 outline-none transition-colors focus:border-accent/50"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="cursor-hover btn-primary w-full disabled:opacity-60"
          >
            {status === 'sending' ? (
              'Sending...'
            ) : (
              <>
                <FiSend /> Send Message
              </>
            )}
          </button>

          {status === 'success' && (
            <p className="flex items-center gap-2 text-sm text-emerald-400">
              <FiCheckCircle /> Message sent. I&apos;ll be in touch soon.
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 text-sm text-red-400">
              <FiAlertCircle /> Something went wrong. Please email me directly.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
