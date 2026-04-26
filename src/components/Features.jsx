import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Crosshair, ListOrdered, Clock } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Crosshair,
    title: 'Interactive 3D AR Graphs',
    description:
      'Point your camera at any flat surface to anchor dynamic 3D math models. Walk around your equations, pinch to scale, twist to rotate, and tap key points to visualize abstract coordinates in real space.',
    color: '#FF6B35',
  },
  {
    icon: ListOrdered,
    title: 'AI-Powered Math Tutor',
    description:
      "Don't just get the answer—understand the process. Our AI engine breaks down complex algebraic equations into simple, step-by-step explanations tailored to help you actually learn the math.",
    color: '#8B5CF6',
  },
  {
    icon: Clock,
    title: 'Structured Learning Curriculum',
    description:
      'Master foundational arithmetic before moving to advanced algebra. Complete interactive lessons, explore linear and quadratic equations, and test your knowledge with built-in quizzes.',
    color: '#3B82F6',
  },
]

const stats = [
  { value: 50, suffix: 'K+', label: 'Downloads' },
  { value: 4.8, suffix: '★', label: 'App Store Rating', decimals: 1 },
  { value: 1, prefix: '<', suffix: 's', label: 'Avg. Scan Time' },
]

function CountUp({ target, decimals = 0, prefix = '', suffix = '' }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!inView) return

    // Only animate once the stats are actually on screen.
    const duration = 2000
    const startTime = Date.now()

    const tick = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(eased * target)
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [inView, target])

  return (
    <span ref={ref} style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(2.5rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--color-accent)', fontVariantNumeric: 'tabular-nums' }}>
      {prefix}{decimals > 0 ? value.toFixed(decimals) : Math.round(value)}{suffix}
    </span>
  )
}

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
}

export default function Features() {
  const sectionRef = useRef(null)

  return (
    <section
      id="features"
      ref={sectionRef}
      style={{ position: 'relative', paddingTop: '6rem', paddingBottom: '6rem', overflow: 'hidden' }}
      aria-label="Features"
    >
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '4rem' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-text-secondary)' }}>
            Features
          </span>
          <h2 style={{ marginTop: '0.75rem', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            AR-Powered Problem Solving
          </h2>
        </motion.div>

        {/* Feature Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                className="glass-card"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: i * 0.1 }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: '3rem', height: '3rem', borderRadius: '1rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1.25rem', transition: 'transform 0.3s',
                    background: `${feature.color}15`,
                  }}
                >
                  <Icon size={24} style={{ color: feature.color }} strokeWidth={1.8} />
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', letterSpacing: '-0.01em' }}>
                  {feature.title}
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Bar */}
        <motion.div
          style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'center' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.2 }}
        >
          {stats.map(stat => (
            <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <CountUp
                target={stat.value}
                decimals={stat.decimals || 0}
                prefix={stat.prefix || ''}
                suffix={stat.suffix}
              />
              <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
