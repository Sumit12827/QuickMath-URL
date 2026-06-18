import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import appLogo from '../assets/images/app_logo.jpg'
import appStoreBadge from '../assets/images/black.svg'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Developer', href: '#developer' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    // After a short scroll, the nav gets the glass treatment.
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // Lock body scroll while the mobile menu is open.
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass shadow-sm'
            : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="nav-container">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group" aria-label="QuickMathAR Home">
            <div className="logo-breathe" style={{ perspective: '800px' }}>
              <img
                src={appLogo}
                alt="QuickMathAR icon"
                className="w-8 h-8 rounded-lg transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="font-semibold text-lg tracking-tight text-text-primary">
              QuickMathAR
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Theme Toggle + Download Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            <a
              href="https://apps.apple.com/in/app/quickmathar/id6780768001"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center hover:scale-105 active:scale-95 transition-transform duration-200"
              aria-label="Download QuickMathAR on the App Store"
            >
              <img src={appStoreBadge} alt="Download on the App Store" className="app-store-badge h-9 w-auto" />
            </a>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-black/5 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 backdrop-blur-xl md:hidden"
            style={{ backgroundColor: 'var(--color-bg-primary)', opacity: 0.97 }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 300, damping: 30 }}
                  className="text-3xl font-semibold text-text-primary hover:text-accent transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
                style={{ marginTop: '1rem' }}
              >
                <ThemeToggle />
              </motion.div>

              <motion.a
                href="https://apps.apple.com/in/app/quickmathar/id6780768001"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 300, damping: 30 }}
                className="mt-2 inline-flex items-center hover:scale-105 active:scale-95 transition-transform duration-200"
                onClick={() => setMobileOpen(false)}
              >
                <img src={appStoreBadge} alt="Download on the App Store" className="app-store-badge h-12 w-auto" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
