import { useCallback, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, ExternalLink } from 'lucide-react'
import profileImg from '../assets/images/profile.jpg'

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

const socials = [
  {
    icon: Mail,
    label: 'Email',
    handle: 'sumitdowney@gmail.com',
    action: 'Send Message',
    href: 'mailto:sumitdowney@gmail.com',
    color: '#FF6B35',
  },
  {
    icon: Github,
    label: 'GitHub',
    handle: '/Sumit12827',
    action: 'View Profile',
    href: 'https://github.com/Sumit12827',
    color: '#8B5CF6',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: '/sumit-375534294',
    action: 'Connect',
    href: 'https://www.linkedin.com/in/sumit-375534294/',
    color: '#3B82F6',
  },
]

export default function Developer() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [avatarTilt, setAvatarTilt] = useState({ x: 0, y: 0 })

  const handleAvatarMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setAvatarTilt({ x: y * -8, y: x * 8 })
  }, [])

  const handleAvatarMouseLeave = useCallback(() => {
    setAvatarTilt({ x: 0, y: 0 })
  }, [])

  return (
    <section
      id="developer"
      ref={sectionRef}
      style={{ position: 'relative', paddingTop: '6rem', paddingBottom: '6rem', overflow: 'hidden' }}
      aria-label="Developer"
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
            Developer
          </span>
          <h2 style={{ marginTop: '0.75rem', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Meet the Creator
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem' }} className="dev-layout">
          {/* Avatar Card */}
          <motion.div
            style={{ flexShrink: 0 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 25 }}
            onMouseMove={handleAvatarMouseMove}
            onMouseLeave={handleAvatarMouseLeave}
          >
            <div
              className="avatar-ring"
              style={{
                transform: `rotateX(${avatarTilt.x}deg) rotateY(${avatarTilt.y}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
            >
              <div style={{ width: '12rem', height: '12rem', borderRadius: '50%', overflow: 'hidden', backgroundColor: 'var(--color-bg-secondary)' }}>
                <img
                  src={profileImg}
                  alt="Sumit — Developer of QuickMathAR"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Bio + Socials */}
          <div style={{ flex: 1, textAlign: 'center', maxWidth: '36rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
            >
              <h3 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em' }}>Sumit</h3>
              <span style={{
                display: 'inline-block', marginTop: '0.5rem',
                padding: '0.25rem 0.75rem', borderRadius: '9999px',
                fontSize: '0.75rem', fontWeight: 500,
                backgroundColor: 'var(--color-accent-soft)', color: 'var(--color-accent-dark)',
              }}>
                Developer & Designer
              </span>
              <p style={{ marginTop: '1.25rem', color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.7, maxWidth: '32rem', marginLeft: 'auto', marginRight: 'auto' }}>
                Computer Science student passionate about building innovative apps and solving
                real-world problems through technology. QuickMathAR started as a weekend project
                to help my classmates visualize calculus problems.
              </p>
            </motion.div>

            {/* Social Cards */}
            <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              {socials.map((social, i) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.label !== 'Email' ? '_blank' : undefined}
                    rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                    className="glass-card"
                    style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 300, damping: 30 }}
                  >
                    <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', backgroundColor: `${social.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} style={{ color: social.color }} strokeWidth={1.8} />
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{social.label}</p>
                      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', marginTop: '0.125rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{social.handle}</p>
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 500, color: 'var(--color-accent)' }}>
                      {social.action}
                      <ExternalLink size={12} />
                    </span>
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* On large screens, make it side-by-side */}
      <style>{`
        @media (min-width: 1024px) {
          .dev-layout {
            flex-direction: row !important;
            align-items: center !important;
            gap: 4rem !important;
          }
          .dev-layout > div:last-child {
            text-align: left !important;
          }
          .dev-layout > div:last-child p {
            margin-left: 0 !important;
          }
        }
      `}</style>
    </section>
  )
}
