"use client"

import { Github, Mail } from "lucide-react"
import { useState, useCallback, useRef } from "react"
import FloatingShapes from "@/components/floating-shapes"

function FooterIcon3D({ href, label, icon: Icon, target, rel }: {
  href: string; label: string; icon: React.ElementType;
  target?: string; rel?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, isHovered: false })

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({ rotateX: (0.5 - y) * 25, rotateY: (x - 0.5) * 25, isHovered: true })
  }, [])

  const onMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, isHovered: false })
  }, [])

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="text-gray-500 hover:text-white transition-colors inline-block"
      aria-label={label}
      style={{
        perspective: "400px",
        transform: `perspective(400px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.isHovered ? 1.2 : 1})`,
        transformStyle: "preserve-3d",
        transition: tilt.isHovered ? "color 0.2s" : "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), color 0.2s",
      }}
    >
      <Icon className="w-5 h-5" style={{ transformStyle: "preserve-3d", transform: "translateZ(8px)" }} />
    </a>
  )
}

export default function Footer() {
  return (
    <footer
      className="relative py-8 px-4 md:px-8 lg:px-20 border-t border-white/10 overflow-hidden"
      style={{ background: "#080810" }}
    >
      {/* 3D Floating Shapes */}
      <FloatingShapes
        parallaxOffset={30}
        shapes={[
          { type: "orb", size: 8, x: "10%", y: "30%", color: "rgba(99,102,241,0.5)", animation: "pulse-glow-3d", delay: 0, opacity: 0.12 },
          { type: "ring", size: 20, x: "85%", y: "40%", color: "rgba(168,85,247,0.4)", animation: "rotate-3d-slow", delay: 1, opacity: 0.06 },
          { type: "cube", size: 12, x: "50%", y: "20%", color: "rgba(59,130,246,0.4)", animation: "float-3d", delay: 2, opacity: 0.06 },
        ]}
      />
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Priyanshu Kumar Jha. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <FooterIcon3D
            href="https://github.com/priyanshu02jha/Portfolio_1"
            label="GitHub"
            icon={Github}
            target="_blank"
            rel="noopener noreferrer"
          />
          <FooterIcon3D
            href="mailto:priyanshu02.jha@gmail.com"
            label="Email"
            icon={Mail}
          />
        </div>
      </div>
    </footer>
  )
}
