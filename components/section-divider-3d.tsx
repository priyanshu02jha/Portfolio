"use client"

import { motion } from "framer-motion"

interface SectionDivider3DProps {
  color?: string
  variant?: "glow" | "plane" | "dots"
}

export default function SectionDivider3D({
  color = "rgba(99,102,241,0.4)",
  variant = "glow",
}: SectionDivider3DProps) {
  if (variant === "dots") {
    return (
      <div className="relative w-full h-16 flex items-center justify-center overflow-hidden" style={{ perspective: "600px" }}>
        <motion.div
          className="flex items-center gap-3"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateX: [0, 10, 0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="rounded-full"
              style={{
                width: 4 + (2 - Math.abs(i - 2)) * 2,
                height: 4 + (2 - Math.abs(i - 2)) * 2,
                background: color,
                boxShadow: `0 0 12px ${color}, 0 0 24px ${color}`,
                transform: `translateZ(${(2 - Math.abs(i - 2)) * 15}px)`,
              }}
              animate={{
                opacity: [0.4, 0.8, 0.4],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>
    )
  }

  if (variant === "plane") {
    return (
      <div className="relative w-full h-20 overflow-hidden" style={{ perspective: "800px" }}>
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-px"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${color} 30%, ${color} 70%, transparent 100%)`,
            boxShadow: `0 0 20px ${color}, 0 0 40px ${color}50`,
            transformStyle: "preserve-3d",
          }}
          animate={{
            rotateX: [60, 55, 60],
            scaleX: [1, 1.05, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Reflection */}
        <motion.div
          className="absolute left-1/2 top-[55%] -translate-x-1/2 w-[50%] h-px"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${color}40 30%, ${color}40 70%, transparent 100%)`,
            transformStyle: "preserve-3d",
            filter: "blur(3px)",
          }}
          animate={{
            rotateX: [-60, -55, -60],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    )
  }

  // Default: glow variant
  return (
    <div className="relative w-full h-12 overflow-hidden" style={{ perspective: "600px" }}>
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-md h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          boxShadow: `0 0 30px ${color}, 0 0 60px ${color}40`,
          transformStyle: "preserve-3d",
        }}
        animate={{
          rotateY: [0, 3, 0, -3, 0],
          scaleX: [0.8, 1, 0.8],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  )
}
