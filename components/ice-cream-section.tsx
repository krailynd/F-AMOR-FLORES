"use client"

import { Card } from "@/components/ui/card"
import { Heart, Star } from "lucide-react"

const iceCreamFlavors = [
  {
    name: "Fresa con Crema",
    description: "Dulce como tus besos, mi Mora querida",
    reason: "Porque eres dulce y delicada como la fresa",
    emoji: "🍓",
    color: "bg-pink-100 border-pink-300",
  },
  {
    name: "Vainilla Luna",
    description: "Clásica y perfecta, como tú mi Luna",
    reason: "Simple pero perfecta, como tu belleza natural",
    emoji: "🌙",
    color: "bg-yellow-100 border-yellow-300",
  },
  {
    name: "Chocolate Princesa",
    description: "Rico y elegante, digno de mi Principessa",
    reason: "Porque mereces lo más fino y exquisito",
    emoji: "🍫",
    color: "bg-amber-100 border-amber-300",
  },
  {
    name: "Cookies & Cream",
    description: "Divertido y único, como nuestros momentos",
    reason: "Porque juntos creamos la combinación perfecta",
    emoji: "🍪",
    color: "bg-gray-100 border-gray-300",
  },
  {
    name: "Mango Tropical",
    description: "Exótico y refrescante, como tu sonrisa",
    reason: "Porque traes color y sabor a mi vida",
    emoji: "🥭",
    color: "bg-orange-100 border-orange-300",
  },
  {
    name: "Menta Chocolate",
    description: "Refrescante y sorprendente, como tu amor",
    reason: "Porque me refrescas el alma con tu cariño",
    emoji: "🌿",
    color: "bg-green-100 border-green-300",
  },
]

export function IceCreamSection() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-love-blue mb-4">Helados Dulces para Compartir</h2>
        <p className="text-lg text-muted-foreground">Sabores que me gustaría disfrutar contigo, mi amor</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {iceCreamFlavors.map((flavor, index) => (
          <Card
            key={index}
            className={`p-6 ${flavor.color} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
          >
            <div className="text-center space-y-4">
              <div className="text-4xl">{flavor.emoji}</div>
              <h3 className="text-xl font-bold">{flavor.name}</h3>
              <div className="space-y-3">
                <p className="text-sm font-medium italic">"{flavor.description}"</p>
                <div className="flex items-start gap-2">
                  <Heart className="w-4 h-4 text-love-pink mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">{flavor.reason}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-8 bg-love-blue/10 backdrop-blur-sm border-love-blue/20 text-center">
        <div className="space-y-4">
          <div className="text-4xl">🍦💕</div>
          <h3 className="text-2xl font-bold text-love-blue">Nuestra Cita Helada</h3>
          <p className="text-lg leading-relaxed">
            Imagino el momento perfecto: tú y yo compartiendo helados bajo las estrellas, riéndonos y creando memorias
            dulces. Cada sabor sería más delicioso contigo a mi lado, mi hermosa Mora Luna Principessa.
          </p>
          <div className="flex justify-center gap-2">
            <Star className="w-5 h-5 text-love-yellow" />
            <p className="text-love-blue font-medium">¿Cuál elegirías para nuestra primera cita helada?</p>
            <Star className="w-5 h-5 text-love-yellow" />
          </div>
        </div>
      </Card>
    </div>
  )
}
