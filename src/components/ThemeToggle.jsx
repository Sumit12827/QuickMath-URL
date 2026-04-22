import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      style={{
        position: 'relative',
        width: '3.25rem',
        height: '1.75rem',
        borderRadius: '9999px',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        background: isDark
          ? 'linear-gradient(135deg, #1a3a6e, #0d2240)'
          : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
        boxShadow: isDark
          ? '0 2px 10px rgba(26, 58, 110, 0.4), inset 0 1px 2px rgba(255,255,255,0.05)'
          : '0 2px 10px rgba(245, 158, 11, 0.3), inset 0 1px 2px rgba(255,255,255,0.3)',
        transition: 'background 0.5s ease, box-shadow 0.5s ease',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {/* Stars (visible in dark mode) */}
      <motion.div
        animate={{ opacity: isDark ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <div style={{ position: 'absolute', top: '5px', left: '6px', width: '2px', height: '2px', borderRadius: '50%', background: '#fff', opacity: 0.8 }} />
        <div style={{ position: 'absolute', top: '14px', left: '12px', width: '1.5px', height: '1.5px', borderRadius: '50%', background: '#fff', opacity: 0.6 }} />
        <div style={{ position: 'absolute', top: '8px', left: '18px', width: '1px', height: '1px', borderRadius: '50%', background: '#fff', opacity: 0.5 }} />
      </motion.div>

      {/* Toggle Knob */}
      <motion.div
        layout
        animate={{
          x: isDark ? 22 : 2,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
        style={{
          width: '1.35rem',
          height: '1.35rem',
          borderRadius: '50%',
          position: 'absolute',
          top: '50%',
          left: 0,
          marginTop: '-0.675rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: isDark
            ? 'linear-gradient(145deg, #c8d6e5, #8395a7)'
            : 'linear-gradient(145deg, #fff, #fde68a)',
          boxShadow: isDark
            ? '0 1px 4px rgba(0,0,0,0.4), inset 0 -1px 2px rgba(0,0,0,0.2)'
            : '0 1px 4px rgba(0,0,0,0.15), inset 0 -1px 2px rgba(0,0,0,0.05)',
          transition: 'background 0.5s ease, box-shadow 0.5s ease',
        }}
      >
        {/* Sun icon */}
        <motion.svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? -90 : 0, scale: isDark ? 0.5 : 1 }}
          transition={{ duration: 0.3 }}
          style={{ position: 'absolute' }}
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </motion.svg>

        {/* Moon icon */}
        <motion.svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="#c8d6e5"
          stroke="none"
          animate={{ opacity: isDark ? 1 : 0, rotate: isDark ? 0 : 90, scale: isDark ? 1 : 0.5 }}
          transition={{ duration: 0.3 }}
          style={{ position: 'absolute' }}
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </motion.svg>

        {/* Moon craters (dark mode only) */}
        <motion.div
          animate={{ opacity: isDark ? 0.3 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ position: 'absolute', pointerEvents: 'none' }}
        >
          <div style={{ position: 'absolute', top: '2px', right: '3px', width: '3px', height: '3px', borderRadius: '50%', background: 'rgba(0,0,0,0.15)' }} />
          <div style={{ position: 'absolute', bottom: '3px', left: '2px', width: '2px', height: '2px', borderRadius: '50%', background: 'rgba(0,0,0,0.1)' }} />
        </motion.div>
      </motion.div>
    </button>
  )
}
