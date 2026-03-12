"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { useTilt3D } from "@/hooks/use-tilt-3d"
import FloatingShapes from "@/components/floating-shapes"

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const tilt = useTilt3D({ maxRotation: 10, scale: 1.02, speed: 0.08 })

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-20 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #0d0d1a 50%, #0a0a0f 100%)" }}
    >
      {/* Animated radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)" }}
        />
      </div>

      {/* 3D Floating Shapes */}
      <FloatingShapes
        parallaxOffset={70}
        shapes={[
          { type: "ring", size: 45, x: "88%", y: "15%", color: "rgba(99,102,241,0.5)", animation: "rotate-3d-slow", delay: 0, opacity: 0.1 },
          { type: "cube", size: 28, x: "5%", y: "60%", color: "rgba(168,85,247,0.5)", animation: "float-3d", delay: 2, opacity: 0.1 },
          { type: "orb", size: 16, x: "92%", y: "75%", color: "rgba(59,130,246,0.6)", animation: "pulse-glow-3d", delay: 1, opacity: 0.15 },
          { type: "tetra", size: 25, x: "10%", y: "20%", color: "rgba(168,85,247,0.4)", animation: "float-3d-reverse", delay: 3, opacity: 0.08 },
        ]}
      />

      <div className="max-w-3xl mx-auto relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-widest">About Me</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white heading-3d">Who I Am</h2>
        </motion.div>

        {/* 3D tilting card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div
            ref={tilt.ref}
            onMouseMove={tilt.onMouseMove}
            onMouseEnter={tilt.onMouseEnter}
            onMouseLeave={tilt.onMouseLeave}
            className="relative rounded-2xl border border-white/10 p-8 md:p-10"
            style={{
              ...tilt.style,
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Shine overlay */}
            <div
              className={`shine-overlay ${tilt.isHovered ? "active" : ""}`}
              style={{
                background: `radial-gradient(circle at ${tilt.shine.x * 100}% ${tilt.shine.y * 100}%, rgba(255,255,255,0.10) 0%, transparent 55%)`,
              }}
            />

            {/* Tilt-reactive edge glow */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500"
              style={{
                opacity: tilt.isHovered ? 0.6 : 0,
                boxShadow: `${tilt.shine.x * 30 - 15}px ${tilt.shine.y * 30 - 15}px 40px rgba(99,102,241,0.2), 0 0 20px rgba(99,102,241,0.1)`,
              }}
            />

            <div className="space-y-6 relative z-10">
              <p className="text-lg text-gray-300 leading-relaxed" style={{ transformStyle: "preserve-3d", transform: "translateZ(20px)" }}>
                I&apos;m a passionate{" "}
                <span className="font-semibold text-white">creative developer and designer</span> with experience in
                building exceptional digital experiences. My journey began with a curiosity for how things work, which
                evolved into a deep love for creating{" "}
                <span className="text-blue-400 font-medium">innovative web solutions</span>.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed" style={{ transformStyle: "preserve-3d", transform: "translateZ(15px)" }}>
                I specialize in bridging the gap between{" "}
                <span className="text-purple-400 font-medium">design and development</span>, ensuring every project not
                only looks stunning but performs flawlessly.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed" style={{ transformStyle: "preserve-3d", transform: "translateZ(10px)" }}>
                I thrive on turning complex problems into elegant solutions - constantly pushing boundaries to craft
                experiences that are not just functional, but truly memorable. Every line of code I write is driven by
                a commitment to quality, attention to detail, and a passion for great user experiences.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
