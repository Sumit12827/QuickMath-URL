export default function Footer() {
  return (
    <footer style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem', borderTop: '1px solid rgba(0,0,0,0.08)' }} role="contentinfo">
      <div className="section-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        {/* Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.875rem' }} aria-label="Footer navigation">
          <a
            href="#privacy"
            style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
          >
            Privacy
          </a>
          <span className="footer-dot" style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.08)' }} aria-hidden="true" />
          <a
            href="https://apps.apple.com/in/app/quickmathar/id6780768001"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
          >
            App Store
          </a>
        </nav>

        {/* Copyright */}
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', textAlign: 'center' }}>
          QuickMathAR © {new Date().getFullYear()} Sumit. Built with curiosity and caffeine.
        </p>
      </div>
    </footer>
  )
}
