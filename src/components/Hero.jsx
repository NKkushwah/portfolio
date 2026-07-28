import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload, FiSend } from 'react-icons/fi'
import { FaReact, FaNodeJs } from 'react-icons/fa'
import { SiMongodb, SiTailwindcss, SiExpress } from 'react-icons/si'
import { profile } from '../data/portfolioData'

const roles = [
  'Full Stack MERN Developer',
  'React & Next.js Engineer',
  'Node.js API Architect',
  'AI-Integrated Web Builder',
]

function useTypewriter(words, speed = 55, pause = 1400) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 1.6)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setIndex((i) => i + 1)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, speed, pause])

  return text
}

const orbitIcons = [
  { Icon: FaReact, color: '#61DAFB', radius: 130, duration: 16 },
  { Icon: SiMongodb, color: '#22c55e', radius: 130, duration: 16, offset: 90 },
  { Icon: SiExpress, color: '#e2e8f0', radius: 130, duration: 16, offset: 180 },
  { Icon: FaNodeJs, color: '#22c55e', radius: 130, duration: 16, offset: 270 },
]

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="section grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* Left: Text */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-white"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 h-8 font-mono text-lg sm:text-xl text-accent"
          >
            <span>{typed}</span>
            <span className="ml-1 animate-blink text-primary">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="body-text mt-6 max-w-xl"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="cursor-hover btn-primary">
              <FiSend /> Hire Me
            </a>
            <a href="#projects" className="cursor-hover btn-outline">
              View Projects
            </a>
            <a href={profile.resumeUrl} download className="cursor-hover btn-outline">
              <FiDownload /> Resume
            </a>
          </motion.div>
        </div>

        {/* Right: Signature floating code card with orbiting tech icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto hidden aspect-square w-full max-w-md items-center justify-center lg:flex"
        >
          {/* orbit ring */}
          <div className="absolute h-[280px] w-[280px] rounded-full border border-white/5" />

          {orbitIcons.map(({ Icon, color, radius, duration, offset = 0 }, i) => (
            <div
              key={i}
              className="absolute h-full w-full animate-spin-slower"
              style={{
                animationDuration: `${duration}s`,
                animationDelay: `${-offset / 20}s`,
              }}
            >
              <div
                className="absolute flex h-11 w-11 items-center justify-center rounded-full glass"
                style={{
                  top: `calc(50% - ${radius}px)`,
                  left: 'calc(50% - 22px)',
                }}
              >
                <Icon size={20} color={color} />
              </div>
            </div>
          ))}

          {/* glass code card */}
          <div className="glass-card relative z-10 w-[300px] animate-float p-5 font-mono text-xs sm:text-sm">
            <div className="mb-3 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
            </div>
            <p className="text-secondary">
              <span className="text-primary-400">const</span> developer = {'{'}
            </p>
            <p className="pl-4 text-white">
              name: <span className="text-accent">&apos;Nandkishore&apos;</span>,
            </p>
            <p className="pl-4 text-white">
              stack: <span className="text-accent">&apos;MERN&apos;</span>,
            </p>
            <p className="pl-4 text-white">
              loves: [<span className="text-accent">&apos;clean code&apos;</span>],
            </p>
            <p className="pl-4 text-white">
              available: <span className="text-primary-400">true</span>,
            </p>
            <p className="text-secondary">{'}'}</p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="cursor-hover absolute bottom-8 left-1/2 -translate-x-1/2 text-secondary hover:text-accent"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll down"
      >
        <FiArrowDown size={22} />
      </motion.a>
    </section>
  )
}
