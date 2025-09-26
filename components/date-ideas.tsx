"use client"

import { Card } from "@/components/ui/card"
import { Heart, MapPin, Clock, Star } from "lucide-react"

const dateIdeas = [
  {
    title: "Picnic Bajo las Estrellas",
    description: "Una manta, comida deliciosa y tú bajo la luna llena",
    time: "Noche",
    location: "Parque o campo abierto",
    why: "Porque eres mi Luna y quiero admirarte bajo tu elemento natural",
    emoji: "🌙",
    color: "bg-blue-100 border-blue-300",
  },
  {
    title: "Jardín de Flores Reales",
    description: "Caminar entre flores reales, como en este jardín virtual",
    time: "Tarde",
    location: "Jardín botánico",
    why: "Para que veas que las flores reales no se comparan con tu belleza",
    emoji: "🌸",
    color: "bg-pink-100 border-pink-300",
  },
  {
    title: "Café y Poesía",
    description: "Leer poemas juntos mientras tomamos café",
    time: "Mañana",
    location: "Café acogedor",
    why: "Porque quiero escribir versos contigo, mi Principessa",
    emoji: "☕",
    color: "bg-amber-100 border-amber-300",
  },
  {
    title: "Atardecer en la Playa",
    description: "Ver el sol ocultarse mientras caminamos por la arena",
    time: "Atardecer",
    location: "Playa",
    why: "Como las moras que crecen cerca del mar, dulces y naturales",
    emoji: "🌅",
    color: "bg-orange-100 border-orange-300",
  },
  {
    title: "Cine Bajo las Estrellas",
    description: "Película romántica al aire libre, abrazados",
    time: "Noche",
    location: "Cine al aire libre",
    why: "Para crear nuestra propia historia de amor",
    emoji: "🎬",
    color: "bg-purple-100 border-purple-300",
  },
  {
    title: "Mercado de Flores",
    description: "Elegir flores juntos para nuestro hogar futuro",
    time: "Mañana",
    location: "Mercado local",
    why: "Porque quiero construir un jardín de amor contigo",
    emoji: "🌻",
    color: "bg-yellow-100 border-yellow-300",
  },
]

export function DateIdeas() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-love-purple mb-4">Citas de Ensueño</h2>
        <p className="text-lg text-muted-foreground">Momentos especiales que sueño vivir contigo</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dateIdeas.map((date, index) => (
          <Card
            key={index}
            className={`p-6 ${date.color} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{date.emoji}</div>
                <h3 className="text-xl font-bold">{date.title}</h3>
              </div>

              <p className="text-sm leading-relaxed">{date.description}</p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{date.time}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{date.location}</span>
                </div>
              </div>

              <div className="border-t pt-3">
                <div className="flex items-start gap-2">
                  <Heart className="w-4 h-4 text-love-pink mt-0.5 flex-shrink-0" />
                  <p className="text-xs italic text-muted-foreground">"{date.why}"</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-8 bg-love-purple/10 backdrop-blur-sm border-love-purple/20 text-center">
        <div className="space-y-4">
          <div className="flex justify-center gap-2">
            <Star className="w-6 h-6 text-love-yellow" />
            <Heart className="w-6 h-6 text-love-pink heart-beat" />
            <Star className="w-6 h-6 text-love-yellow" />
          </div>
          <h3 className="text-2xl font-bold text-love-purple">Mi Sueño Contigo</h3>
          <p className="text-lg leading-relaxed">
            Cada una de estas citas es un sueño que tengo contigo, mi hermosa Mora Luna Principessa. Aunque aún no seas
            oficialmente mía, mi corazón ya planea mil aventuras a tu lado. Cada momento sería perfecto simplemente
            porque estarías tú.
          </p>
          <p className="text-love-purple font-medium">¿Cuál te gustaría vivir primero conmigo? 💕</p>
        </div>
      </Card>
    </div>
  )
}
