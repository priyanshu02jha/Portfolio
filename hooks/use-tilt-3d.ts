"use client"

import { useRef, useState, useCallback, useEffect } from "react"

interface TiltOptions {
    maxRotation?: number
    perspective?: number
    scale?: number
    speed?: number
    reset?: boolean
}

interface TiltResult {
    ref: React.RefObject<HTMLDivElement | null>
    style: React.CSSProperties
    shine: { x: number; y: number }
    isHovered: boolean
    onMouseMove: (e: React.MouseEvent) => void
    onMouseEnter: () => void
    onMouseLeave: () => void
}

export function useTilt3D({
    maxRotation = 8,
    perspective = 1200,
    scale = 1.02,
    speed = 0.08,
    reset = true,
}: TiltOptions = {}): TiltResult {
    const ref = useRef<HTMLDivElement>(null)
    const [isHovered, setIsHovered] = useState(false)
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
    const [shine, setShine] = useState({ x: 0.5, y: 0.5 })
    const targetRef = useRef({ rotateX: 0, rotateY: 0 })
    const frameRef = useRef<number>(0)

    const animate = useCallback(() => {
        setTilt((prev) => {
            const dx = targetRef.current.rotateX - prev.rotateX
            const dy = targetRef.current.rotateY - prev.rotateY
            if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) {
                return targetRef.current
            }
            return {
                rotateX: prev.rotateX + dx * speed,
                rotateY: prev.rotateY + dy * speed,
            }
        })
        frameRef.current = requestAnimationFrame(animate)
    }, [speed])

    useEffect(() => {
        frameRef.current = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(frameRef.current)
    }, [animate])

    const onMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (!ref.current) return
            const rect = ref.current.getBoundingClientRect()
            const x = (e.clientX - rect.left) / rect.width
            const y = (e.clientY - rect.top) / rect.height
            const rotateX = (0.5 - y) * maxRotation * 2
            const rotateY = (x - 0.5) * maxRotation * 2
            targetRef.current = { rotateX, rotateY }
            setShine({ x, y })
        },
        [maxRotation]
    )

    const onMouseEnter = useCallback(() => {
        setIsHovered(true)
    }, [])

    const onMouseLeave = useCallback(() => {
        setIsHovered(false)
        if (reset) {
            targetRef.current = { rotateX: 0, rotateY: 0 }
        }
    }, [reset])

    const style: React.CSSProperties = {
        perspective: `${perspective}px`,
        transform: `perspective(${perspective}px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${isHovered ? scale : 1}, ${isHovered ? scale : 1}, ${isHovered ? scale : 1})`,
        transformStyle: "preserve-3d" as const,
        transition: isHovered ? "none" : "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
        willChange: "transform",
    }

    return { ref, style, shine, isHovered, onMouseMove, onMouseEnter, onMouseLeave }
}
