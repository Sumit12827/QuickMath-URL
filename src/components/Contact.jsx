import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, ArrowRight } from 'lucide-react'

const Github = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const Linkedin = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    id: 'email',
    action: 'Get in Touch',
    href: 'mailto:sumitdowney@gmail.com',
    color: '#FF6B35',
  },
  {
    icon: Github,
    label: 'GitHub',
    id: 'github',
    action: 'View Code',
    href: 'https://github.com/Sumit12827',
    color: '#8B5CF6',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    id: 'linkedin',
    action: 'Connect',
    href: 'https://www.linkedin.com/in/sumit-375534294/',
    color: '#3B82F6',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="contact"
      ref={ref}
      style={{ position: 'relative', paddingTop: '6rem', paddingBottom: '6rem', backgroundColor: 'var(--color-bg-secondary)', opacity: 0.92 }}
      aria-label="Contact"
    >
      <div className="section-container">
        {/* Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '4rem' }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-text-secondary)' }}>
            Contact
          </span>
          <h2 style={{ marginTop: '0.75rem', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Let&apos;s Connect
          </h2>
          <p style={{ marginTop: '1rem', color: 'var(--color-text-secondary)', maxWidth: '28rem', marginLeft: 'auto', marginRight: 'auto' }}>
            Have a question, feedback, or want to collaborate? Reach out through any of these channels.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto' }}>
          {contacts.map((contact, i) => {
            const Icon = contact.icon
            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={contact.label !== 'Email' ? '_blank' : undefined}
                rel={contact.label !== 'Email' ? 'noopener noreferrer' : undefined}
                className={`contact-card--${contact.id}`}
                style={{
                  borderRadius: '1rem', padding: '2rem',
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  textAlign: 'center', gap: '1.25rem', cursor: 'pointer',
                  textDecoration: 'none', color: 'inherit',
                  transition: 'transform 0.3s, box-shadow 0.3s, background-color 0.5s, border-color 0.5s',
                }}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, type: 'spring', stiffness: 300, damping: 30 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: '4rem', height: '4rem', borderRadius: '1rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: `${contact.color}12`,
                    transition: 'transform 0.3s',
                  }}
                >
                  <Icon size={28} style={{ color: contact.color }} strokeWidth={1.6} />
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.01em' }}>{contact.label}</h3>

                {/* Action */}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-text-secondary)', transition: 'color 0.2s' }}>
                  {contact.action}
                  <ArrowRight size={16} />
                </span>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
