"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const flowers = [
  {
    emoji: "🌻",
    name: "Girasoles Dorados",
    message: "Como el sol que ilumina mis días, tu sonrisa es mi luz cada mañana.",
    color: "love-yellow",
  },
  {
    emoji: "🌹",
    name: "Rosas Rosadas",
    message: 'Cada rosa representa un "te amo" que mi corazón susurra por ti.',
    color: "love-pink",
  },
  {
    emoji: "🌺",
    name: "Flores Tropicales",
    message: "Exóticas y únicas, como el amor especial que siento por ti.",
    color: "love-rose",
  },
  {
    emoji: "🌷",
    name: "Tulipanes Suaves",
    message: "Delicados y elegantes, como cada gesto tuyo que me enamora.",
    color: "love-cream",
  },
  {
    emoji: "🌼",
    name: "Margaritas Alegres",
    message: "Simples pero hermosas, como los momentos perfectos contigo.",
    color: "love-yellow",
  },
]

export function FlowerTour() {
  const [currentFlower, setCurrentFlower] = useState(0)

  const nextFlower = () => {
    setCurrentFlower((prev) => (prev + 1) % flowers.length)
  }

  const prevFlower = () => {
    setCurrentFlower((prev) => (prev - 1 + flowers.length) % flowers.length)
  }

  const flower = flowers[currentFlower]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-love-pink mb-4">Tour de Flores para Ti</h2>
        <p className="text-love-rose">Cada flor tiene un mensaje especial de amor</p>
      </div>

      <Card className="p-8 bg-love-cream/80 backdrop-blur-sm border-love-pink/20">
        <div className="text-center space-y-6">
          <div className="text-8xl mb-4 float-animation">{flower.emoji}</div>

          <h3 className="text-2xl font-bold text-love-pink">{flower.name}</h3>

          <p className="text-lg text-foreground leading-relaxed max-w-2xl mx-auto">{flower.message}</p>

          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              onClick={prevFlower}
              variant="outline"
              size="icon"
              className="border-love-pink text-love-pink hover:bg-love-pink hover:text-white bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <div className="flex gap-2">
              {flowers.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentFlower ? "bg-love-pink" : "bg-love-pink/30"
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={nextFlower}
              variant="outline"
              size="icon"
              className="border-love-pink text-love-pink hover:bg-love-pink hover:text-white bg-transparent"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {flowers.map((f, index) => (
          <Card
            key={index}
            className={`p-4 cursor-pointer transition-all hover:scale-105 ${
              index === currentFlower ? "bg-love-pink/20 border-love-pink" : "bg-love-cream/60 border-love-pink/20"
            }`}
            onClick={() => setCurrentFlower(index)}
          >
            <div className="text-center">
              <div className="text-3xl mb-2">{f.emoji}</div>
              <p className="text-sm text-love-rose font-medium">{f.name}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
