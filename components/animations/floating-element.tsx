"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface FloatingElementProps {
  children: React.ReactNode
  className?: string
  intensity?: number
  speed?: number
}

export default function FloatingElement({ 
  children, 
  className, 
  intensity = 10, 
  speed = 3 
}: FloatingElementProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let animationId: number

    const animate = () => {
      const time = Date.now() * 0.001 * speed
      setOffset({
        x: Math.sin(time) * intensity,
        y: Math.cos(time * 0.7) * intensity * 0.5,
      })
      animationId = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animationId)
  }, [intensity, speed])

  return (
    <div
      className={cn(className)}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: "transform 0.1s ease-out",
      }}
    >
      {children}
    </div>
  )
}
