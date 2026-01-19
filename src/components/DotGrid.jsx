import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

function DotGrid() {
  const canvasRef = useRef(null)
  const { isDark } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let mouseX = 0
    let mouseY = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Dot configuration
    const spacing = 50
    const baseRadius = 1.5
    const maxRadius = 4
    const influenceRadius = 150

    // Colors based on theme
    const baseColor = isDark ? 'rgba(255, 255, 255, ' : 'rgba(0, 0, 0, '
    const primaryColor = isDark ? [99, 102, 241] : [79, 70, 229] // Indigo
    const secondaryColor = isDark ? [245, 158, 11] : [217, 119, 6] // Amber

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cols = Math.ceil(canvas.width / spacing) + 1
      const rows = Math.ceil(canvas.height / spacing) + 1

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing
          const y = j * spacing

          // Calculate distance from mouse
          const dx = mouseX - x
          const dy = mouseY - y
          const distance = Math.sqrt(dx * dx + dy * dy)

          // Calculate displacement and size based on distance
          let offsetX = 0
          let offsetY = 0
          let radius = baseRadius
          let opacity = isDark ? 0.15 : 0.1

          if (distance < influenceRadius) {
            const force = (1 - distance / influenceRadius) * 0.8
            offsetX = -dx * force * 0.3
            offsetY = -dy * force * 0.3
            radius = baseRadius + (maxRadius - baseRadius) * force
            opacity = (isDark ? 0.15 : 0.1) + (isDark ? 0.5 : 0.4) * force
          }

          // Draw dot
          ctx.beginPath()
          ctx.arc(x + offsetX, y + offsetY, radius, 0, Math.PI * 2)

          // Gradient color based on distance
          if (distance < influenceRadius) {
            const gradient = ctx.createRadialGradient(
              x + offsetX, y + offsetY, 0,
              x + offsetX, y + offsetY, radius * 2
            )
            gradient.addColorStop(0, `rgba(${primaryColor.join(',')}, ${opacity})`)
            gradient.addColorStop(1, `rgba(${secondaryColor.join(',')}, ${opacity * 0.5})`)
            ctx.fillStyle = gradient
          } else {
            ctx.fillStyle = `${baseColor}${opacity})`
          }

          ctx.fill()
        }
      }

      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [isDark])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: isDark ? 0.6 : 0.4 }}
    />
  )
}

export default DotGrid
