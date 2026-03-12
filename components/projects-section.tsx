"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useCallback } from "react"
import { Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import FloatingShapes from "@/components/floating-shapes"

const projects = [
  {
    title: "Credentia",
    subtitle: "Blockchain-Based Certificate Verification System",
    description:
      "A decentralized application (DApp) designed to securely issue and verify academic certificates using Ethereum blockchain technology. It replaces vulnerable, centralized certificate systems with an immutable, tamper-proof, and instantly verifiable digital credentialing framework.",
    techStack: {
      frontend: ["React.js", "Tailwind CSS", "Lucide Icons", "Vite"],
      blockchain: ["Ethereum Sepolia", "Solidity", "Smart Contracts"],
      web3: ["Ethers.js", "MetaMask"],
      devTools: ["Remix IDE", "Node.js", "VS Code"],
    },
    github: "#",
    bgImage: "/Credentia_image.webp",
    accentColor: "rgba(99,102,241,1)",
    accentGlow: "rgba(99,102,241,0.45)",
  },
  {
    title: "UniVerse",
    subtitle: "AI-Powered Digital Campus Platform",
    description:
      "A comprehensive, AI-powered digital campus platform designed to unify the student experience. It serves as a central hub for social interaction, academic support, career development, and campus utilities, bridging the gap between students, faculty, and university resources.",
    techStack: {
      frontend: ["React 18 (Vite)", "TypeScript", "Tailwind CSS", "Shadcn UI", "TanStack Query", "React Router DOM"],
      backend: ["PostgreSQL (Supabase)", "Supabase Auth", "Supabase Realtime"],
      ai: ["OpenAI GPT-4o", "Google Gemini API"],
    },
    github: "#",
    bgImage: "/Universe_img.jpg",
    accentColor: "rgba(6,182,212,1)",
    accentGlow: "rgba(6,182,212,0.4)",
  },
]

function ProjectCard3D({ project, index, isInView }: { project: typeof projects[0]; index: number; isInView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, isHovered: false, shineX: 0.5, shineY: 0.5 })

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      rotateX: (0.5 - y) * 12,
      rotateY: (x - 0.5) * 12,
      isHovered: true,
      shineX: x,
      shineY: y,
    })
  }, [])

  const onMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, isHovered: false, shineX: 0.5, shineY: 0.5 })
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      style={{ perspective: "1200px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative rounded-2xl border border-white/10 overflow-hidden group transition-colors duration-400"
        style={{
          minHeight: 280,
          transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${tilt.isHovered ? 1.02 : 1}, ${tilt.isHovered ? 1.02 : 1}, ${tilt.isHovered ? 1.02 : 1})`,
          transformStyle: "preserve-3d",
          transition: tilt.isHovered ? "border-color 0.3s" : "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.3s",
          borderColor: tilt.isHovered ? project.accentGlow : undefined,
        }}
      >
        {/* Background image — full bleed, with parallax shift */}
        <div className="absolute inset-0 pointer-events-none" style={{ transformStyle: "preserve-3d" }}>
          <img
            src={project.bgImage}
            alt={`${project.title} background`}
            className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
            style={{
              opacity: 0.40,
              transform: tilt.isHovered
                ? `translateX(${-tilt.rotateY * 2}px) translateY(${tilt.rotateX * 2}px) scale(1.08)`
                : "scale(1)",
              transition: "transform 0.4s ease-out, opacity 0.4s",
            }}
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(8,8,20,0.88) 0%, rgba(8,8,20,0.65) 50%, rgba(8,8,20,0.30) 100%)",
            }}
          />
          {/* Accent glow from right edge on hover */}
          <div
            className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
            style={{
              opacity: tilt.isHovered ? 1 : 0,
              background: `radial-gradient(ellipse 60% 80% at 100% 50%, ${project.accentGlow} 0%, transparent 70%)`,
            }}
          />
        </div>

        {/* 3D Shine overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-20 rounded-2xl transition-opacity duration-400"
          style={{
            opacity: tilt.isHovered ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.shineX * 100}% ${tilt.shineY * 100}%, rgba(255,255,255,0.08) 0%, transparent 50%)`,
            mixBlendMode: "overlay",
          }}
        />

        {/* Dynamic edge shadow on tilt */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-400"
          style={{
            opacity: tilt.isHovered ? 0.7 : 0,
            boxShadow: `${tilt.rotateY * 2}px ${-tilt.rotateX * 2}px 35px ${project.accentGlow}, 0 0 25px ${project.accentGlow}`,
          }}
        />

        {/* Content */}
        <div
          className="relative z-10 p-6 md:p-8 lg:p-10 space-y-6"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div style={{ transformStyle: "preserve-3d", transform: "translateZ(35px)" }}>
            <h3 className="text-2xl md:text-3xl font-bold text-white heading-3d">{project.title}</h3>
            <p className="mt-1 text-lg font-medium" style={{ color: project.accentColor }}>
              {project.subtitle}
            </p>
          </div>

          <p className="text-gray-300 leading-relaxed max-w-3xl" style={{ transformStyle: "preserve-3d", transform: "translateZ(20px)" }}>
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="space-y-3" style={{ transformStyle: "preserve-3d", transform: "translateZ(12px)" }}>
            {Object.entries(project.techStack).map(([category, techs]) => (
              <div key={category} className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[80px]">
                  {category}:
                </span>
                <div className="flex flex-wrap gap-2">
                  {(techs as string[]).map((tech: string) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs border-white/15 text-gray-300 bg-black/30"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* GitHub button */}
          <div className="flex items-center gap-4 pt-2" style={{ transformStyle: "preserve-3d", transform: "translateZ(25px)" }}>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full gap-2 bg-transparent border-white/20 text-gray-300 hover:border-white/40 hover:text-white cursor-pointer"
              asChild
            >
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-20 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080810 0%, #0a0a14 100%)" }}
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full opacity-[0.05]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, rgba(99,102,241,0.6) 25%, transparent 50%, rgba(168,85,247,0.6) 75%, transparent 100%)",
            borderRadius: "50%",
          }}
        />
      </div>

      {/* 3D Floating Shapes */}
      <FloatingShapes
        parallaxOffset={100}
        shapes={[
          { type: "ring", size: 50, x: "5%", y: "15%", color: "rgba(99,102,241,0.5)", animation: "rotate-3d-slow", delay: 0, opacity: 0.1 },
          { type: "cube", size: 35, x: "93%", y: "30%", color: "rgba(168,85,247,0.5)", animation: "float-3d", delay: 2, opacity: 0.1 },
          { type: "orb", size: 18, x: "88%", y: "80%", color: "rgba(6,182,212,0.6)", animation: "pulse-glow-3d", delay: 1, opacity: 0.15 },
          { type: "diamond", size: 26, x: "3%", y: "70%", color: "rgba(99,102,241,0.4)", animation: "float-3d-reverse", delay: 3, opacity: 0.08 },
          { type: "tetra", size: 30, x: "50%", y: "90%", color: "rgba(168,85,247,0.4)", animation: "float-3d", delay: 4.5, opacity: 0.08 },
        ]}
      />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-widest">Work</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white heading-3d">Featured Projects</h2>
        </motion.div>

        <div className="space-y-10">
          {projects.map((project, index) => (
            <ProjectCard3D key={project.title} project={project} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
