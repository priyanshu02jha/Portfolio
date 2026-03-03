"use client"

import { useEffect, useRef } from "react"

interface Star {
  x: number
  y: number
  size: number
  speed: number
  opacity: number
  twinkleSpeed: number
  twinklePhase: number
}

interface Asteroid {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  rotation: number
  rotationSpeed: number
  opacity: number
}

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let stars: Star[] = []
    let asteroids: Asteroid[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = document.documentElement.scrollHeight
      initElements()
    }

    const initElements = () => {
      // Initialize stars
      stars = []
      const starCount = Math.floor((canvas.width * canvas.height) / 3000)
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speed: Math.random() * 0.3 + 0.1,
          opacity: Math.random() * 0.7 + 0.3,
          twinkleSpeed: Math.random() * 0.02 + 0.01,
          twinklePhase: Math.random() * Math.PI * 2,
        })
      }

      // Initialize asteroids
      asteroids = []
      const asteroidCount = Math.floor((canvas.width * canvas.height) / 80000)
      for (let i = 0; i < asteroidCount; i++) {
        asteroids.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 4 + 2,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: Math.random() * 0.3 + 0.1,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          opacity: Math.random() * 0.4 + 0.2,
        })
      }
    }

    const drawStar = (star: Star, time: number) => {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3 + 0.7
      const opacity = star.opacity * twinkle

      ctx.beginPath()
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
      ctx.fill()

      // Simple glow
      const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 3)
      glow.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.5})`)
      glow.addColorStop(1, "transparent")

      ctx.beginPath()
      ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2)
      ctx.fillStyle = glow
      ctx.fill()
    }

    const drawAsteroid = (asteroid: Asteroid) => {
      ctx.save()
      ctx.translate(asteroid.x, asteroid.y)
      ctx.rotate(asteroid.rotation)

      ctx.beginPath()
      const points = 6
      for (let i = 0; i < points; i++) {
        const angle = (i / points) * Math.PI * 2
        const radiusVariation = 0.7 + Math.sin(i * 2) * 0.3
        const radius = asteroid.size * radiusVariation
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()

      ctx.fillStyle = `rgba(150, 150, 160, ${asteroid.opacity})`
      ctx.fill()

      ctx.restore()
    }

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw stars first (background)
      stars.forEach((star) => {
        drawStar(star, time)
        star.y += star.speed
        if (star.y > canvas.height) {
          star.y = 0
          star.x = Math.random() * canvas.width
        }
      })

      // Draw and update asteroids
      asteroids.forEach((asteroid) => {
        drawAsteroid(asteroid)
        asteroid.x += asteroid.speedX
        asteroid.y += asteroid.speedY
        asteroid.rotation += asteroid.rotationSpeed

        if (asteroid.y > canvas.height + asteroid.size) {
          asteroid.y = -asteroid.size
          asteroid.x = Math.random() * canvas.width
        }
        if (asteroid.x > canvas.width + asteroid.size) asteroid.x = -asteroid.size
        if (asteroid.x < -asteroid.size) asteroid.x = canvas.width + asteroid.size
      })

      animationId = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener("resize", resize)
    animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ background: "transparent" }} />
  )
}
