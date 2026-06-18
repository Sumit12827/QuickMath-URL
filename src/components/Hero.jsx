import { motion } from 'framer-motion'
import GradientOrbs from './GradientOrbs'
import ParticleDust from './ParticleDust'
import IPhoneMockup from './IPhoneMockup'
import appStoreBadge from '../assets/images/black.svg'
import { useTheme } from '../context/ThemeContext'

const headlineWords = ['Math,', 'Visualized in 3D.']
// Two beats keep the hero headline easy to scan.

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.4 },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
}

export default function Hero() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section
      id="hero"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '5rem', paddingBottom: '4rem', position: 'relative', overflow: 'hidden' }}
      aria-label="Hero"
    >
      {/* Background Effects */}
      <GradientOrbs />
      <ParticleDust count={25} />

      <div className="section-container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {/* Left Content */}
          <div style={{ flex: '1 1 400px', maxWidth: '560px', textAlign: 'left' }}>
            {/* Headline */}
            <motion.h1
              style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 0.95 }}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {headlineWords.map((word, i) => (
                <motion.span
                  key={i}
                  variants={wordVariants}
                  style={{
                    display: 'inline-block',
                    marginRight: '1rem',
                    ...(i === 1 ? {
                      background: isDark
                        ? 'linear-gradient(to right, #4A9EFF, #60B5FF)'
                        : 'linear-gradient(to right, #FF6B35, #FB923C)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      transition: 'background 0.5s ease',
                    } : {}),
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              style={{ marginTop: '1.5rem', fontSize: '1.15rem', color: 'var(--color-text-secondary)', maxWidth: '28rem', lineHeight: 1.7 }}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.6 }}
            >
              Transform your physical space into an interactive classroom. Place accurate 3D math graphs, explore complex algebraic concepts, and learn with step-by-step AI tutoring right from your desk.
            </motion.p>

            {/* CTAs */}
            <motion.div
              style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.8 }}
            >
              {/* Primary CTA */}
              <a
                href="https://apps.apple.com/in/app/quickmathar/id6780768001"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <img src={appStoreBadge} alt="Download on the App Store" className="app-store-badge" style={{ height: '3.5rem', width: 'auto' }} />
              </a>

              {/* Secondary CTA */}
              <a
                href="#features"
                className="glass"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.875rem 1.5rem', borderRadius: '9999px',
                  fontSize: '1rem', fontWeight: 500, textDecoration: 'none',
                  color: 'var(--color-text-primary)',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <svg style={{ width: '1.25rem', height: '1.25rem' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Learn More
              </a>
            </motion.div>
          </div>

          {/* Right — iPhone Mockup */}
          <motion.div
            style={{ flexShrink: 0 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8, type: 'spring', stiffness: 200, damping: 25 }}
          >
            <IPhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
