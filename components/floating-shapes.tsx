"use client"

import { motion } from "framer-motion"
import { useParallax } from "@/hooks/use-parallax"

interface Shape {
  type: "cube" | "ring" | "orb" | "tetra" | "diamond"
  size: number
  x: string      // CSS position (e.g. "10%")
  y: string
  color: string
  delay?: number
  animation?: "float-3d" | "float-3d-reverse" | "rotate-3d-slow" | "pulse-glow-3d" | "orbit-3d"
  opacity?: number
  duration?: string
}

interface FloatingShapesProps {
  shapes: Shape[]
  parallaxOffset?: number
}

function ShapeRenderer({ shape }: { shape: Shape }) {
  const baseStyle: React.CSSProperties = {
    left: shape.x,
    top: shape.y,
    animationDelay: `${shape.delay || 0}s`,
    animationDuration: shape.duration || undefined,
    opacity: shape.opacity ?? 0.15,
  }

  switch (shape.type) {
    case "cube":
      return (
        <div
          className={`shape-3d shape-wireframe ${shape.animation || "float-3d"}`}
          style={{
            ...baseStyle,
            width: shape.size,
            height: shape.size,
            borderColor: shape.color,
            borderRadius: 4,
            boxShadow: `0 0 20px ${shape.color}40, inset 0 0 15px ${shape.color}20`,
            transform: `perspective(400px) rotateX(45deg) rotateY(45deg)`,
          }}
        />
      )
    case "ring":
      return (
        <div
          className={`shape-3d ${shape.animation || "rotate-3d-slow"}`}
          style={{
            ...baseStyle,
            width: shape.size,
            height: shape.size,
            borderRadius: "50%",
            border: `1.5px solid ${shape.color}`,
            background: "transparent",
            boxShadow: `0 0 25px ${shape.color}30, inset 0 0 20px ${shape.color}15`,
          }}
        />
      )
    case "orb":
      return (
        <div
          className={`shape-3d ${shape.animation || "pulse-glow-3d"}`}
          style={{
            ...baseStyle,
            width: shape.size,
            height: shape.size,
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 35%, ${shape.color}60, ${shape.color}10, transparent 70%)`,
            boxShadow: `0 0 30px ${shape.color}25`,
          }}
        />
      )
    case "tetra":
      return (
        <div
          className={`shape-3d ${shape.animation || "float-3d-reverse"}`}
          style={{
            ...baseStyle,
            width: 0,
            height: 0,
            borderLeft: `${shape.size / 2}px solid transparent`,
            borderRight: `${shape.size / 2}px solid transparent`,
            borderBottom: `${shape.size}px solid ${shape.color}35`,
            filter: `drop-shadow(0 0 12px ${shape.color}30)`,
          }}
        />
      )
    case "diamond":
      return (
        <div
          className={`shape-3d shape-wireframe ${shape.animation || "float-3d"}`}
          style={{
            ...baseStyle,
            width: shape.size,
            height: shape.size,
            borderColor: shape.color,
            transform: `perspective(400px) rotateX(45deg) rotateZ(45deg)`,
            boxShadow: `0 0 20px ${shape.color}35, inset 0 0 10px ${shape.color}15`,
          }}
        />
      )
    default:
      return null
  }
}

export default function FloatingShapes({ shapes, parallaxOffset = 80 }: FloatingShapesProps) {
  const { ref, yDeep } = useParallax({ offset: parallaxOffset })

  return (
    <motion.div
      ref={ref}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{
        y: yDeep,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      {shapes.map((shape, i) => (
        <ShapeRenderer key={i} shape={shape} />
      ))}
    </motion.div>
  )
}
