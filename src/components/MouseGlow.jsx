import { useState, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [particles, setParticles] = useState([])
  const particleId = useRef(0)
  const { isDark } = useTheme()

  // Colors based on theme
  const primaryColor = isDark ? 'rgba(99, 102, 241, ' : 'rgba(79, 70, 229, '
  const secondaryColor = isDark ? 'rgba(245, 158, 11, ' : 'rgba(217, 119, 6, '

  useEffect(() => {
    let lastX = 0
    let lastY = 0

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)

      // Create particles on movement (throttled by distance)
      const distance = Math.sqrt(
        Math.pow(e.clientX - lastX, 2) + Math.pow(e.clientY - lastY, 2)
      )

      if (distance > 15) {
        lastX = e.clientX
        lastY = e.clientY

        const newParticle = {
          id: particleId.current++,
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 8 + 4,
          color: Math.random() > 0.5 ? 'primary' : 'secondary',
        }

        setParticles(prev => [...prev.slice(-20), newParticle])
      }
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.body.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isVisible])

  // Clean up old particles
  useEffect(() => {
    const cleanup = setInterval(() => {
      setParticles(prev => prev.slice(-15))
    }, 100)
    return () => clearInterval(cleanup)
  }, [])

  return (
    <>
      {/* Main glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          background: `radial-gradient(800px circle at ${position.x}px ${position.y}px, ${primaryColor}${isDark ? '0.12' : '0.08'}), transparent 40%)`,
        }}
      />

      {/* Particles */}
      {particles.map((particle, index) => (
        <div
          key={particle.id}
          className="pointer-events-none fixed rounded-full z-40"
          style={{
            left: particle.x - particle.size / 2,
            top: particle.y - particle.size / 2,
            width: particle.size,
            height: particle.size,
            background: particle.color === 'primary'
              ? `radial-gradient(circle, ${primaryColor}0.8), transparent)`
              : `radial-gradient(circle, ${secondaryColor}0.8), transparent)`,
            boxShadow: particle.color === 'primary'
              ? `0 0 10px ${primaryColor}0.6)`
              : `0 0 10px ${secondaryColor}0.6)`,
            animation: 'particleFade 1s ease-out forwards',
            opacity: 1 - (index / particles.length) * 0.5,
          }}
        />
      ))}

      {/* Cursor ring */}
      <div
        className="pointer-events-none fixed w-8 h-8 rounded-full border-2 z-50 transition-transform duration-100"
        style={{
          opacity: isVisible ? 1 : 0,
          left: position.x - 16,
          top: position.y - 16,
          borderColor: isDark ? 'rgba(99, 102, 241, 0.6)' : 'rgba(79, 70, 229, 0.6)',
          boxShadow: isDark
            ? '0 0 20px rgba(99, 102, 241, 0.4), inset 0 0 20px rgba(99, 102, 241, 0.1)'
            : '0 0 20px rgba(79, 70, 229, 0.3), inset 0 0 20px rgba(79, 70, 229, 0.1)',
        }}
      />

      {/* Inner dot */}
      <div
        className="pointer-events-none fixed w-2 h-2 rounded-full z-50"
        style={{
          opacity: isVisible ? 1 : 0,
          left: position.x - 4,
          top: position.y - 4,
          backgroundColor: isDark ? 'white' : '#4f46e5',
          boxShadow: isDark
            ? '0 0 10px rgba(255, 255, 255, 0.8)'
            : '0 0 10px rgba(79, 70, 229, 0.6)',
        }}
      />
    </>
  )
}

export default MouseGlow
