"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Heart, Sun, Music, Star, Home, Move as Dove, Gift } from "lucide-react"

const messages = [
  { text: "Eres mi sol en días nublados", icon: Sun },
  { text: "Tu sonrisa es mi melodía favorita", icon: Music },
  { text: "Contigo, cada día es una aventura", icon: Star },
  { text: "Eres la respuesta a todas mis oraciones", icon: Heart },
  { text: "Mi corazón late solo por ti", icon: Heart },
  { text: "Eres mi hogar, sin importar dónde estemos", icon: Home },
  { text: "Tu amor es mi fuerza y mi paz", icon: Dove },
  { text: "Cada momento contigo es un regalo", icon: Gift },
]

export function LoveMessages() {
  const [currentMessage, setCurrentMessage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const CurrentIcon = messages[currentMessage].icon

  return (
    <Card className="max-w-xl mx-auto p-6 bg-love-pink/10 backdrop-blur-sm border-love-pink/30">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <CurrentIcon className="w-6 h-6 text-love-pink pulse-love" />
        </div>

        <p className="text-lg text-love-rose font-medium transition-all duration-500">
          {messages[currentMessage].text}
        </p>

        <div className="flex justify-center gap-1">
          {messages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentMessage ? "bg-love-pink" : "bg-love-pink/30"
              }`}
            />
          ))}
        </div>
      </div>
    </Card>
  )
}
