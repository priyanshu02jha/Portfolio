"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { ChevronDown, Building2, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTilt3D } from "@/hooks/use-tilt-3d"
import FloatingShapes from "@/components/floating-shapes"

export default function ExperienceSection() {
  const [isExpanded, setIsExpanded] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const tilt = useTilt3D({ maxRotation: 10, scale: 1.02, speed: 0.08 })

  const responsibilities = [
    "Completed intensive full-stack training covering React, Node.js, JavaScript, HTML/CSS, and core web development concepts.",
    "Developed and delivered multiple practical mini-projects, applying acquired skills to front-end and basic back-end development tasks.",
    "Practiced industry workflows, utilizing Git version control and professional coding standards for clean and maintainable solutions.",
  ]

  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-20 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0c0c18 0%, #0a0a12 100%)" }}
    >
      {/* Animated diagonal lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, rgba(99,102,241,1) 0px, rgba(99,102,241,1) 1px, transparent 1px, transparent 40px)",
        }}
      />
      <motion.div
        animate={{ x: [0, 30, 0], opacity: [0.05, 0.09, 0.05] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)" }}
      />

      {/* 3D Floating Shapes */}
      <FloatingShapes
        parallaxOffset={70}
        shapes={[
          { type: "ring", size: 42, x: "88%", y: "15%", color: "rgba(99,102,241,0.5)", animation: "rotate-3d-slow", delay: 0, opacity: 0.1 },
          { type: "cube", size: 24, x: "5%", y: "75%", color: "rgba(59,130,246,0.4)", animation: "float-3d", delay: 2, opacity: 0.08 },
          { type: "orb", size: 12, x: "92%", y: "80%", color: "rgba(168,85,247,0.6)", animation: "pulse-glow-3d", delay: 1, opacity: 0.15 },
          { type: "tetra", size: 22, x: "10%", y: "25%", color: "rgba(99,102,241,0.4)", animation: "float-3d-reverse", delay: 3.5, opacity: 0.08 },
        ]}
      />

      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-widest">Career</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white heading-3d">Experience</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div
            ref={tilt.ref}
            onMouseMove={tilt.onMouseMove}
            onMouseEnter={tilt.onMouseEnter}
            onMouseLeave={tilt.onMouseLeave}
            className="relative rounded-2xl border border-white/10 p-6 md:p-8 transition-colors duration-300"
            style={{
              ...tilt.style,
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(8px)",
              borderColor: tilt.isHovered ? "rgba(99,102,241,0.4)" : undefined,
            }}
          >
            {/* Shine overlay */}
            <div
              className={`shine-overlay ${tilt.isHovered ? "active" : ""}`}
              style={{
                background: `radial-gradient(circle at ${tilt.shine.x * 100}% ${tilt.shine.y * 100}%, rgba(99,102,241,0.10) 0%, transparent 55%)`,
              }}
            />

            {/* Edge glow */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-400"
              style={{
                opacity: tilt.isHovered ? 0.5 : 0,
                boxShadow: `${tilt.shine.x * 20 - 10}px ${tilt.shine.y * 20 - 10}px 35px rgba(99,102,241,0.2), 0 0 20px rgba(99,102,241,0.1)`,
              }}
            />

            <div className="relative z-10" style={{ transformStyle: "preserve-3d" }}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="space-y-3" style={{ transformStyle: "preserve-3d", transform: "translateZ(25px)" }}>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: "rgba(99,102,241,0.15)",
                        border: "1px solid rgba(99,102,241,0.3)",
                        transformStyle: "preserve-3d",
                        transform: "translateZ(10px)",
                      }}
                    >
                      <Building2 className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Web Development Intern</h3>
                      <p className="text-blue-400">Business Core Solutions</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">August 2025 – November 2025</span>
                    <span className="text-sm">• Chennai</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="rounded-full gap-2 self-start bg-transparent border-white/20 text-gray-300 hover:border-blue-400/50 hover:text-white cursor-pointer"
                  style={{ transformStyle: "preserve-3d", transform: "translateZ(20px)" }}
                >
                  {isExpanded ? "Show Less" : "View Details"}
                  <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                </Button>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-6" style={{ transformStyle: "preserve-3d", transform: "translateZ(15px)" }}>
                      {responsibilities.map((item, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-3 text-gray-300"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
