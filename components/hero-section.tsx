"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Github, FileText, Mail, ExternalLink } from "lucide-react"
import { useTilt3D } from "@/hooks/use-tilt-3d"
import FloatingShapes from "@/components/floating-shapes"

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animFrameRef = useRef<number>(0)
  const [mounted, setMounted] = useState(false)
  const tilt = useTilt3D({ maxRotation: 6, scale: 1.0, speed: 0.06 })

  useEffect(() => {
    setMounted(true)
  }, [])

  // Particle star field on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener("resize", onResize)

    // Particles
    const NUM = 160
    const particles = Array.from({ length: NUM }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      speed: Math.random() * 0.25 + 0.05,
      opacity: Math.random() * 0.6 + 0.2,
      twinkleOffset: Math.random() * Math.PI * 2,
    }))

    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      t += 0.008

      particles.forEach((p) => {
        // Twinkle
        const alpha = p.opacity * (0.6 + 0.4 * Math.sin(t * 1.5 + p.twinkleOffset))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 210, 255, ${alpha})`
        ctx.fill()

        // Slow drift upward
        p.y -= p.speed
        if (p.y < -5) {
          p.y = h + 5
          p.x = Math.random() * w
        }
      })

      animFrameRef.current = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animFrameRef.current)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#040408]">

      {/* Star field canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Aurora blobs — large, slow, layered */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Blob 1 — blue */}
        <motion.div
          animate={{
            x: [0, 60, -40, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle at 40% 40%, rgba(59,130,246,0.28) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Blob 2 — purple */}
        <motion.div
          animate={{
            x: [0, -70, 50, 0],
            y: [0, 60, -30, 0],
            scale: [1, 0.9, 1.12, 1],
          }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute -bottom-20 -right-20 w-[650px] h-[650px] rounded-full"
          style={{
            background: "radial-gradient(circle at 60% 60%, rgba(168,85,247,0.26) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Blob 3 — cyan center glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.28, 0.15],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.22) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        {/* Blob 4 — pink accent top-right */}
        <motion.div
          animate={{
            x: [0, -30, 20, 0],
            y: [0, 40, -20, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)",
            filter: "blur(55px)",
          }}
        />
      </div>

      {/* Horizontal scan line — subtle */}
      <motion.div
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-px pointer-events-none z-0"
        style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)" }}
      />

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, rgba(4,4,8,0.7) 100%)",
        }}
      />

      {/* 3D Floating Shapes */}
      <FloatingShapes
        parallaxOffset={60}
        shapes={[
          { type: "cube", size: 40, x: "8%", y: "15%", color: "rgba(99,102,241,0.6)", animation: "float-3d", delay: 0, opacity: 0.12 },
          { type: "ring", size: 55, x: "85%", y: "20%", color: "rgba(168,85,247,0.5)", animation: "rotate-3d-slow", delay: 2, opacity: 0.1 },
          { type: "orb", size: 20, x: "15%", y: "70%", color: "rgba(59,130,246,0.7)", animation: "pulse-glow-3d", delay: 1, opacity: 0.2 },
          { type: "diamond", size: 30, x: "90%", y: "65%", color: "rgba(236,72,153,0.5)", animation: "float-3d-reverse", delay: 3, opacity: 0.12 },
          { type: "tetra", size: 35, x: "5%", y: "45%", color: "rgba(99,102,241,0.5)", animation: "float-3d-reverse", delay: 4, opacity: 0.1 },
          { type: "orb", size: 12, x: "70%", y: "80%", color: "rgba(168,85,247,0.6)", animation: "pulse-glow-3d", delay: 2.5, opacity: 0.18 },
          { type: "ring", size: 25, x: "40%", y: "10%", color: "rgba(59,130,246,0.4)", animation: "rotate-3d-slow", delay: 5, duration: "35s", opacity: 0.08 },
          { type: "cube", size: 18, x: "65%", y: "40%", color: "rgba(236,72,153,0.4)", animation: "float-3d", delay: 1.5, opacity: 0.08 },
        ]}
      />

      {/* ── 3D Content Wrapper ── */}
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseEnter={tilt.onMouseEnter}
        onMouseLeave={tilt.onMouseLeave}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20"
        style={tilt.style}
      >


        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-sm text-gray-400"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(20px)" }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(50px)" }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight heading-3d">
            Hi, I&apos;m{" "}
            <span
              className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              style={{ WebkitBackgroundClip: "text" }}
            >
              Priyanshu
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-xl sm:text-2xl text-gray-300 font-light mb-6"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(35px)" }}
        >
          Creative Developer &amp; Designer
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-base sm:text-lg text-gray-400 mb-12 max-w-xl mx-auto leading-relaxed"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(25px)" }}
        >
          Building exceptional digital experiences where elegant design meets robust engineering.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-wrap justify-center gap-4 mb-14"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(40px)" }}
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(99,102,241,0.6)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)",
              boxShadow: "0 0 24px rgba(99,102,241,0.45)",
            }}
          >
            View My Work
            <ExternalLink className="w-4 h-4" />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.12)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white border border-white/20 bg-white/7 backdrop-blur-md transition-all duration-300 cursor-pointer"
          >
            Get In Touch
            <Mail className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex justify-center gap-4"
        >
          {[
            { icon: Github, label: "GitHub", href: "https://github.com/priyanshu02jha/Portfolio_1", download: false },
            { icon: FileText, label: "Resume", href: "/resume.pdf", download: true },
            { icon: Mail, label: "Email", href: "mailto:priyanshu02.jha@gmail.com", download: false },
          ].map(({ icon: Icon, label, href, download }) => (
            <a
              key={label}
              href={href}
              target={download ? undefined : "_blank"}
              rel={download ? undefined : "noopener noreferrer"}
              download={download ? "Priyanshu_Kumar_Jha_Resume.pdf" : undefined}
              title={label}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl backdrop-blur-md bg-white/8 border border-white/15 text-gray-300 hover:text-white hover:bg-white/15 hover:border-white/30 hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              style={{ boxShadow: "0 0 16px rgba(99,102,241,0.2)" }}
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
        <div className="w-1 h-1 rounded-full bg-white/40" />
      </motion.div>
    </section>
  )
}
