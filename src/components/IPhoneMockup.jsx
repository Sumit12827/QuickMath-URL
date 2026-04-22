import { useState, useEffect, useCallback } from 'react'
import screen1 from '../assets/images/screenshot_1.png'
import screen2 from '../assets/images/screenshot_2.png'
import screen3 from '../assets/images/screenshot_3.png'

const screenshots = [
  screen1,
  screen2,
  screen3,
]

export default function IPhoneMockup() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % screenshots.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -10, y: x * 10 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
  }, [])

  return (
    <div
      className="iphone-float"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="iphone-frame"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        <div className="iphone-notch" />
        <div className="iphone-screen">
          {screenshots.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`QuickMathAR screenshot ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              style={{
                opacity: i === activeIndex ? 1 : 0,
                transform: i === activeIndex ? 'scale(1)' : 'scale(1.05)',
              }}
            />
          ))}
        </div>

        {/* Carousel Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              aria-label={`Show screenshot ${i + 1}`}
              className="w-1.5 h-1.5 rounded-full transition-all duration-300"
              style={{
                background: i === activeIndex ? 'var(--color-accent)' : 'rgba(255,255,255,0.4)',
                transform: i === activeIndex ? 'scale(1.3)' : 'scale(1)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
