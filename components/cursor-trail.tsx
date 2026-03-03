"use client"

import { useEffect, useState, useCallback, useRef } from "react"

interface Point {
  x: number
  y: number
}

export default function CursorTrail() {
  const [points, setPoints] = useState<Point[]>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const newPoint: Point = {
      x: e.clientX,
      y: e.clientY,
    }
    setPoints((prev) => [...prev.slice(-30), newPoint])
  }, [])

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [handleMouseMove])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (points.length < 2) {
        animationFrameRef.current = requestAnimationFrame(draw)
        return
      }

      // Draw dotted line trail
      ctx.strokeStyle = "rgba(139, 92, 246, 1)"
      ctx.lineWidth = 3
      ctx.setLineDash([5, 5])
      ctx.lineCap = "round"
      ctx.lineJoin = "round"

      ctx.beginPath()
      ctx.moveTo(points[0].x, points[0].y)

      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y)
      }

      ctx.stroke()
      ctx.setLineDash([])

      // Draw cursor indicator
      if (points.length > 0) {
        const lastPoint = points[points.length - 1]
        ctx.beginPath()
        ctx.arc(lastPoint.x, lastPoint.y, 7, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(139, 92, 246, 1)"
        ctx.fill()
        ctx.strokeStyle = "rgba(99, 102, 241, 0.6)"
        ctx.lineWidth = 2
        ctx.stroke()
      }

      animationFrameRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [points])

  // Fade out old points
  useEffect(() => {
    const interval = setInterval(() => {
      setPoints((prev) => prev.slice(1))
    }, 40)
    return () => clearInterval(interval)
  }, [])

  return (
    <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[9999]" style={{ mixBlendMode: "normal" }} />
  )
}
