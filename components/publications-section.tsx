"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function PublicationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="publications"
      className="relative py-24 md:py-32 px-4 md:px-8 lg:px-20 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0a14 0%, #0c0c18 100%)" }}
    >
      {/* Animated particle dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-purple-400"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 6,
              ease: "easeInOut",
            }}
          />
        ))}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Research</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white">Publications</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ borderColor: "rgba(168,85,247,0.5)" }}
          className="rounded-2xl border border-white/10 p-6 md:p-10 transition-all duration-300"
          style={{ background: "rgba(168,85,247,0.04)", backdropFilter: "blur(8px)" }}
        >
          <div className="flex items-start gap-5">
            <div className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.3)" }}>
              <BookOpen className="w-7 h-7 text-purple-400" />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-white leading-snug">
                  Real-Time AI-Powered Intrusion Detection and Prevention System (IDPS): A Practical Implementation
                  Using Machine Learning
                </h3>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/30 hover:bg-purple-500/30">
                    ICTCS 2025
                  </Badge>
                  <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/30 hover:bg-blue-500/30">
                    Springer LNNS
                  </Badge>
                  <Badge className="bg-green-500/20 text-green-300 border border-green-400/30">
                    Accepted
                  </Badge>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                A conference paper presenting a practical implementation of an AI-powered Intrusion Detection and
                Prevention System using machine learning techniques for real-time threat detection and mitigation.
                Published in the Lecture Notes in Networks and Systems series by Springer.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full gap-2 mt-2 bg-transparent border-purple-400/30 text-purple-300 hover:border-purple-400/60 hover:text-purple-200 cursor-not-allowed opacity-70"
                disabled
              >
                <ExternalLink className="w-4 h-4" />
                View Publication (Coming Soon)
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
