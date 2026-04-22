import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Eye, Lock, Mail, CheckCircle } from 'lucide-react'

const badges = [
  { label: 'No Data Sold', icon: CheckCircle },
  { label: 'On-Device Processing', icon: CheckCircle },
  { label: 'GDPR Compliant', icon: CheckCircle },
]

const sections = [
  {
    id: 'data-collection',
    icon: Eye,
    title: 'Information We Collect',
    content: [
      'We use your camera locally to find surfaces for placing 3D math graphs. Your camera video is never recorded, saved, or sent to the internet.',
      'The math equations you scan or type are processed anonymously. We do not link your math questions to any personal information.',
      'We never ask for your name, email, or contact details, making this a completely safe and COPPA-compliant space for students to learn.',
    ],
  },
  {
    id: 'data-usage',
    icon: Shield,
    title: 'How We Use Your Data',
    content: [
      'All 3D tracking happens directly on your device to create Augmented Reality experiences. No spatial data is ever uploaded.',
      'We use your math inputs for one purpose only: to give you step-by-step explanations and help you understand the problem.',
      'We will never sell, trade, or share any of your data with advertising companies or third parties under any circumstances.',
    ],
  },
  {
    id: 'security',
    icon: Lock,
    title: 'Data Security',
    content: [
      'Your camera and room mapping data stays securely on your phone. It never leaves your device.',
      'We use a secure, on-device foundational AI model to solve equations. This means your math problems are solved locally and never sent to external servers.',
      'Your privacy is guaranteed from the start. You do not need to create an account or sign in to use QuickMathAR.',
    ],
  },
  {
    id: 'rights',
    icon: Shield,
    title: 'Your Rights',
    content: [
      'You have full control. You can ask us to delete any app usage data we might have at any time.',
      'You can easily save and export your entire math solution history whenever you want.',
      'If you prefer, you can turn off all app analytics in the settings menu with a single tap.',
    ],
  },
  {
    id: 'contact',
    icon: Mail,
    title: 'Contact',
    content: [
      'If you have any questions or concerns about your privacy, please contact the developer, Sumit.',
      'Email: sumitdowney@gmail.com',
      'We take your privacy seriously and will do our best to reply to you within 48 hours.',
    ],
  },
]

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('data-collection')
  const [readingProgress, setReadingProgress] = useState(0)
  const contentRef = useRef(null)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return
      const el = contentRef.current
      const rect = el.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const totalHeight = el.scrollHeight
      const scrolled = Math.max(0, -rect.top + windowHeight * 0.3)
      const progress = Math.min(scrolled / (totalHeight - windowHeight * 0.5), 1)
      setReadingProgress(progress * 100)

      const sectionEls = el.querySelectorAll('[data-section-id]')
      sectionEls.forEach(sectionEl => {
        const sRect = sectionEl.getBoundingClientRect()
        if (sRect.top < windowHeight * 0.5 && sRect.bottom > windowHeight * 0.3) {
          setActiveSection(sectionEl.dataset.sectionId)
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const el = document.querySelector(`[data-section-id="${id}"]`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      id="privacy"
      ref={sectionRef}
      style={{ position: 'relative', paddingTop: '6rem', paddingBottom: '6rem', backgroundColor: 'var(--color-bg-secondary)', opacity: 0.92 }}
      aria-label="Privacy Policy"
    >
      <div className="section-container">
        {/* Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '3rem' }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-text-secondary)' }}>Privacy</span>
          <h2 style={{ marginTop: '0.75rem', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Your Data, Your Control
          </h2>
          <p style={{ marginTop: '1rem', color: 'var(--color-text-secondary)', maxWidth: '40rem', marginLeft: 'auto', marginRight: 'auto' }}>
            We believe privacy is a fundamental right. Here&apos;s exactly how QuickMathAR handles your information.
          </p>

          {/* Badges */}
          <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            {badges.map(badge => (
              <span key={badge.label} className="badge-pill">
                <badge.icon size={14} />
                {badge.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Content Layout */}
        <div style={{ display: 'flex', gap: '2rem' }}>
          {/* Sidebar (desktop only) */}
          <div style={{ display: 'none', width: '14rem', flexShrink: 0 }} className="lg-sidebar">
            <div style={{ position: 'sticky', top: '6rem' }}>
              {/* Reading Progress */}
              <div style={{ position: 'absolute', left: 0, top: 0, width: '3px', height: '100%', backgroundColor: 'rgba(0,0,0,0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
                <div
                  style={{ width: '100%', backgroundColor: 'var(--color-accent)', borderRadius: '9999px', transition: 'height 0.15s', height: `${readingProgress}%` }}
                />
              </div>

              <nav style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }} aria-label="Privacy sections">
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    style={{
                      textAlign: 'left', fontSize: '0.875rem', padding: '0.375rem 0',
                      transition: 'color 0.2s', border: 'none', background: 'none', cursor: 'pointer',
                      color: activeSection === section.id ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                      fontWeight: activeSection === section.id ? 500 : 400,
                    }}
                  >
                    {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Sections */}
          <div ref={contentRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {sections.map((section, i) => {
              const Icon = section.icon
              return (
                <motion.div
                  key={section.id}
                  data-section-id={section.id}
                  className="glass-card"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.05, type: 'spring', stiffness: 300, damping: 30 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', backgroundColor: 'var(--color-accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} style={{ color: 'var(--color-accent)' }} strokeWidth={1.8} />
                    </div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, letterSpacing: '-0.01em' }}>{section.title}</h3>
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {section.content.map((item, j) => (
                      <li
                        key={j}
                        className="privacy-list-item"
                        style={{ color: 'var(--color-text-secondary)', fontSize: '0.9375rem', lineHeight: 1.7, paddingLeft: '1rem', borderLeft: '2px solid var(--color-glass-border)' }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Show sidebar on large screens via CSS */}
      <style>{`
        @media (min-width: 1024px) {
          .lg-sidebar { display: block !important; }
        }
      `}</style>
    </section>
  )
}
