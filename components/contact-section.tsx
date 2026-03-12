"use client"

import type React from "react"
import { useState, useRef, useCallback } from "react"
import { motion, useInView } from "framer-motion"
import { Send, Loader2, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useTilt3D } from "@/hooks/use-tilt-3d"
import FloatingShapes from "@/components/floating-shapes"

function InfoCard3D({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tiltState, setTiltState] = useState({ rotateX: 0, rotateY: 0, isHovered: false, shineX: 0.5, shineY: 0.5 })

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTiltState({ rotateX: (0.5 - y) * 16, rotateY: (x - 0.5) * 16, isHovered: true, shineX: x, shineY: y })
  }, [])

  const onMouseLeave = useCallback(() => {
    setTiltState({ rotateX: 0, rotateY: 0, isHovered: false, shineX: 0.5, shineY: 0.5 })
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative flex items-start gap-4 p-4 rounded-xl border border-white/10 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        perspective: "600px",
        transform: `perspective(600px) rotateX(${tiltState.rotateX}deg) rotateY(${tiltState.rotateY}deg) scale3d(${tiltState.isHovered ? 1.03 : 1}, ${tiltState.isHovered ? 1.03 : 1}, ${tiltState.isHovered ? 1.03 : 1})`,
        transformStyle: "preserve-3d",
        transition: tiltState.isHovered ? "border-color 0.3s" : "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.3s",
        borderColor: tiltState.isHovered ? "rgba(99,102,241,0.3)" : undefined,
      }}
    >
      {/* Shine */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: tiltState.isHovered ? 1 : 0,
          background: `radial-gradient(circle at ${tiltState.shineX * 100}% ${tiltState.shineY * 100}%, rgba(255,255,255,0.08) 0%, transparent 55%)`,
          mixBlendMode: "overlay",
        }}
      />
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 relative z-10"
        style={{
          background: "rgba(99,102,241,0.15)",
          transformStyle: "preserve-3d",
          transform: "translateZ(15px)",
        }}
      >
        <Icon className="w-4 h-4 text-blue-400" />
      </div>
      <div className="relative z-10" style={{ transformStyle: "preserve-3d", transform: "translateZ(10px)" }}>
        <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="text-gray-200 text-sm mt-0.5">{value}</p>
      </div>
    </div>
  )
}

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const formTilt = useTilt3D({ maxRotation: 8, scale: 1.01, speed: 0.07 })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`)
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)
    window.location.href = `mailto:priyanshu02.jha@gmail.com?subject=${subject}&body=${body}`
    setIsSubmitting(false)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-20 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0a12 0%, #080810 100%)" }}
    >
      {/* Animated aurora background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            background: [
              "radial-gradient(ellipse 80% 50% at 20% 40%, rgba(99,102,241,0.12) 0%, transparent 60%)",
              "radial-gradient(ellipse 80% 50% at 70% 60%, rgba(168,85,247,0.12) 0%, transparent 60%)",
              "radial-gradient(ellipse 80% 50% at 40% 20%, rgba(59,130,246,0.12) 0%, transparent 60%)",
              "radial-gradient(ellipse 80% 50% at 20% 40%, rgba(99,102,241,0.12) 0%, transparent 60%)",
            ],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        />
      </div>

      {/* 3D Floating Shapes */}
      <FloatingShapes
        parallaxOffset={80}
        shapes={[
          { type: "cube", size: 34, x: "92%", y: "20%", color: "rgba(99,102,241,0.5)", animation: "float-3d", delay: 0, opacity: 0.1 },
          { type: "ring", size: 48, x: "4%", y: "65%", color: "rgba(168,85,247,0.4)", animation: "rotate-3d-slow", delay: 2, opacity: 0.08 },
          { type: "orb", size: 16, x: "88%", y: "75%", color: "rgba(59,130,246,0.6)", animation: "pulse-glow-3d", delay: 1, opacity: 0.15 },
          { type: "diamond", size: 22, x: "8%", y: "15%", color: "rgba(99,102,241,0.4)", animation: "float-3d-reverse", delay: 3, opacity: 0.08 },
          { type: "tetra", size: 18, x: "50%", y: "90%", color: "rgba(168,85,247,0.4)", animation: "float-3d", delay: 4, opacity: 0.08 },
        ]}
      />

      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-widest">Get in Touch</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white heading-3d">Contact</h2>
          <p className="mt-4 text-gray-400 max-w-lg">
            Have a project in mind or want to collaborate? Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info sidebar — each card has individual 3D */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 space-y-5"
          >
            <InfoCard3D icon={Mail} label="Email" value="priyanshu02.jha@gmail.com" />
            <InfoCard3D icon={MapPin} label="Location" value="India" />
          </motion.div>

          {/* 3D Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-3"
          >
            <div
              ref={formTilt.ref}
              onMouseMove={formTilt.onMouseMove}
              onMouseEnter={formTilt.onMouseEnter}
              onMouseLeave={formTilt.onMouseLeave}
              className="relative rounded-2xl overflow-hidden"
              style={{
                ...formTilt.style,
              }}
            >
              <form
                onSubmit={handleSubmit}
                className="relative rounded-2xl border border-white/10 p-6 md:p-8 space-y-5 overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(8px)",
                  borderColor: formTilt.isHovered ? "rgba(99,102,241,0.3)" : undefined,
                }}
              >
                {/* Shine overlay */}
                <div
                  className={`shine-overlay ${formTilt.isHovered ? "active" : ""}`}
                  style={{
                    background: `radial-gradient(circle at ${formTilt.shine.x * 100}% ${formTilt.shine.y * 100}%, rgba(255,255,255,0.08) 0%, transparent 50%)`,
                  }}
                />

                {/* Edge glow */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-400"
                  style={{
                    opacity: formTilt.isHovered ? 0.4 : 0,
                    boxShadow: `${formTilt.shine.x * 20 - 10}px ${formTilt.shine.y * 20 - 10}px 30px rgba(99,102,241,0.15), 0 0 15px rgba(99,102,241,0.08)`,
                  }}
                />

                <div className="relative z-10 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-300">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus:border-blue-400/60"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus:border-blue-400/60"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-300">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project or idea..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="bg-white/5 border-white/15 text-white placeholder:text-gray-500 focus:border-blue-400/60 resize-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-500 hover:to-purple-500 gap-2 px-8 cursor-pointer transition-transform active:scale-95"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
