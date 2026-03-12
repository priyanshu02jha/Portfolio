"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useCallback } from "react"
import FloatingShapes from "@/components/floating-shapes"

const skills = [
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", color: "#E34F26", bgColor: "rgba(227, 79, 38, 0.15)" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", color: "#1572B6", bgColor: "rgba(21, 114, 182, 0.15)" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", color: "#F7DF1E", bgColor: "rgba(247, 223, 30, 0.15)" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", color: "#61DAFB", bgColor: "rgba(97, 218, 251, 0.15)" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", color: "#FFFFFF", bgColor: "rgba(255, 255, 255, 0.1)", invert: true },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", color: "#339933", bgColor: "rgba(51, 153, 51, 0.15)" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "#3776AB", bgColor: "rgba(55, 118, 171, 0.15)" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", color: "#007396", bgColor: "rgba(0, 115, 150, 0.15)" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", color: "#F05032", bgColor: "rgba(240, 80, 50, 0.15)" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", color: "#FFFFFF", bgColor: "rgba(255, 255, 255, 0.1)", invert: true },
  { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", color: "#007ACC", bgColor: "rgba(0, 122, 204, 0.15)" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", color: "#4479A1", bgColor: "rgba(68, 121, 161, 0.15)" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", color: "#47A248", bgColor: "rgba(71, 162, 72, 0.15)" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", color: "#336791", bgColor: "rgba(51, 103, 145, 0.15)" },
  { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/white", color: "#FFFFFF", bgColor: "rgba(255, 255, 255, 0.1)" },
  { name: "Solidity", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg", color: "#627EEA", bgColor: "rgba(98, 126, 234, 0.15)", invert: true },
  { name: "Ethereum", icon: "https://cdn.simpleicons.org/ethereum/627EEA", color: "#627EEA", bgColor: "rgba(98, 126, 234, 0.15)" },
  { name: "Spline", icon: "https://cdn.simpleicons.org/spline/white", color: "#9B59B6", bgColor: "rgba(155, 89, 182, 0.15)" },
  { name: "Framer", icon: "https://cdn.simpleicons.org/framer/white", color: "#0055FF", bgColor: "rgba(0, 85, 255, 0.15)" },
]

function SkillCard3D({ skill, index, isInView }: { skill: typeof skills[0]; index: number; isInView: boolean }) {
  const [tiltState, setTiltState] = useState({ rotateX: 0, rotateY: 0, isHovered: false, shineX: 0.5, shineY: 0.5 })
  const cardRef = useRef<HTMLDivElement>(null)

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTiltState({
      rotateX: (0.5 - y) * 25,
      rotateY: (x - 0.5) * 25,
      isHovered: true,
      shineX: x,
      shineY: y,
    })
  }, [])

  const onMouseLeave = useCallback(() => {
    setTiltState({ rotateX: 0, rotateY: 0, isHovered: false, shineX: 0.5, shineY: 0.5 })
  }, [])

  return (
    <motion.div
      key={skill.name}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="flex flex-col items-center gap-3 group cursor-pointer"
      style={{ perspective: "600px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl border border-white/10 group-hover:border-blue-400/50 p-3 transition-colors duration-300"
        style={{
          backgroundColor: skill.bgColor,
          transform: `perspective(600px) rotateX(${tiltState.rotateX}deg) rotateY(${tiltState.rotateY}deg) scale3d(${tiltState.isHovered ? 1.15 : 1}, ${tiltState.isHovered ? 1.15 : 1}, ${tiltState.isHovered ? 1.15 : 1})`,
          transformStyle: "preserve-3d",
          transition: tiltState.isHovered ? "border-color 0.3s" : "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.3s",
          boxShadow: tiltState.isHovered
            ? `${tiltState.rotateY * 0.8}px ${-tiltState.rotateX * 0.8}px 20px ${skill.bgColor}, 0 0 15px ${skill.bgColor}`
            : "none",
        }}
      >
        {/* Shine overlay */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300"
          style={{
            opacity: tiltState.isHovered ? 1 : 0,
            background: `radial-gradient(circle at ${tiltState.shineX * 100}% ${tiltState.shineY * 100}%, rgba(255,255,255,0.20) 0%, transparent 55%)`,
          }}
        />

        <img
          src={skill.icon}
          alt={skill.name}
          className={`relative z-10 w-10 h-10 md:w-12 md:h-12 object-contain transition-all duration-300 ${skill.invert ? "brightness-0 invert" : ""}`}
          crossOrigin="anonymous"
          style={{
            transformStyle: "preserve-3d",
            transform: tiltState.isHovered ? "translateZ(20px)" : "translateZ(0px)",
            transition: "transform 0.3s ease",
          }}
        />
      </div>
      <span className="text-xs text-gray-400 group-hover:text-blue-400 transition-colors text-center font-medium">
        {skill.name}
      </span>
    </motion.div>
  )
}

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-20 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #080810 100%)" }}
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(99,102,241,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating glow orbs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0], opacity: [0.07, 0.14, 0.07] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-20 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)" }}
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 20, 0], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-20 left-20 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)" }}
      />

      {/* 3D Floating Shapes */}
      <FloatingShapes
        parallaxOffset={90}
        shapes={[
          { type: "cube", size: 32, x: "92%", y: "10%", color: "rgba(99,102,241,0.5)", animation: "float-3d", delay: 0, opacity: 0.1 },
          { type: "ring", size: 40, x: "3%", y: "80%", color: "rgba(168,85,247,0.5)", animation: "rotate-3d-slow", delay: 1.5, opacity: 0.1 },
          { type: "diamond", size: 22, x: "50%", y: "5%", color: "rgba(59,130,246,0.4)", animation: "float-3d-reverse", delay: 3, opacity: 0.08 },
          { type: "orb", size: 14, x: "85%", y: "85%", color: "rgba(236,72,153,0.5)", animation: "pulse-glow-3d", delay: 2, opacity: 0.15 },
          { type: "tetra", size: 20, x: "8%", y: "30%", color: "rgba(99,102,241,0.4)", animation: "float-3d-reverse", delay: 4, opacity: 0.08 },
        ]}
      />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-widest">Stack</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white heading-3d">Skills & Technologies</h2>
          <p className="mt-3 text-gray-400 text-lg">Tools and technologies I use to build amazing digital products</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-6 md:gap-8"
        >
          {skills.map((skill, index) => (
            <SkillCard3D key={skill.name} skill={skill} index={index} isInView={isInView} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
