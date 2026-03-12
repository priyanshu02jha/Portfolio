"use client"

import { useScroll, useTransform, MotionValue } from "framer-motion"
import { useRef } from "react"

interface ParallaxOptions {
  /** How much to offset (positive = moves slower than scroll, negative = faster) */
  offset?: number
  /** Custom scroll target ref, defaults to window */
  target?: React.RefObject<HTMLElement | null>
}

interface ParallaxResult {
  ref: React.RefObject<HTMLDivElement | null>
  scrollYProgress: MotionValue<number>
  y: MotionValue<number>
  /** A slower parallax for deep background layers */
  yDeep: MotionValue<number>
  /** A faster parallax for mid-ground layers */
  yMid: MotionValue<number>
}

export function useParallax({ offset = 100 }: ParallaxOptions = {}): ParallaxResult {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // Standard parallax
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  // Deep background — moves very little
  const yDeep = useTransform(scrollYProgress, [0, 1], [offset * 0.3, -offset * 0.3])
  // Mid-ground — moves moderately
  const yMid = useTransform(scrollYProgress, [0, 1], [offset * 0.6, -offset * 0.6])

  return { ref, scrollYProgress, y, yDeep, yMid }
}
