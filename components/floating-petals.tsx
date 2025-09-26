"use client"

import { useEffect, useState } from "react"
import { Sparkles, Heart } from "lucide-react"

export function FloatingPetals() {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; type: string }>>([])

  useEffect(() => {
    const newPetals = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      type: Math.random() > 0.5 ? "sparkle" : "heart", // Reemplazando emojis con tipos de iconos
    }))
    setPetals(newPetals)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute petal-fall"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
          }}
        >
          {petal.type === "sparkle" ? (
            <Sparkles className="w-6 h-6 text-love-pink/60" />
          ) : (
            <Heart className="w-5 h-5 text-love-rose/60" />
          )}
        </div>
      ))}
    </div>
  )
}
