"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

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

      <div className="max-w-3xl mx-auto relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-sm font-medium text-blue-400 uppercase tracking-widest">About Me</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white">Who I Am</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="space-y-6"
        >
          <p className="text-lg text-gray-300 leading-relaxed">
            I&apos;m a passionate{" "}
            <span className="font-semibold text-white">creative developer and designer</span> with experience in
            building exceptional digital experiences. My journey began with a curiosity for how things work, which
            evolved into a deep love for creating{" "}
            <span className="text-blue-400 font-medium">innovative web solutions</span>.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed">
            I specialize in bridging the gap between{" "}
            <span className="text-purple-400 font-medium">design and development</span>, ensuring every project not
            only looks stunning but performs flawlessly.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed">
            I thrive on turning complex problems into elegant solutions - constantly pushing boundaries to craft
            experiences that are not just functional, but truly memorable. Every line of code I write is driven by
            a commitment to quality, attention to detail, and a passion for great user experiences.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
