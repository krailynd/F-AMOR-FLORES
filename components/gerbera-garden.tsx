"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Sparkles } from "lucide-react"

const gerberas = [
  {
    id: 1,
    emoji: "🌼",
    color: "Amarilla Radiante",
    meaning: "Te",
    message: "Eres la luz que ilumina cada rincón de mi corazón",
    bgColor: "bg-love-yellow/20",
  },
  {
    id: 2,
    emoji: "🌸",
    color: "Rosa Delicada",
    meaning: "Quiero",
    message: "Mi amor por ti crece cada día como una flor en primavera",
    bgColor: "bg-love-pink/20",
  },
  {
    id: 3,
    emoji: "🌺",
    color: "Rosa Intensa",
    meaning: "Mucho Amor",
    message: "Eres mi todo, mi razón de ser, mi amor eterno",
    bgColor: "bg-love-rose/20",
  },
]

export function GerberaGarden() {
  const [selectedGerbera, setSelectedGerbera] = useState<number | null>(null)
  const [showAllMessage, setShowAllMessage] = useState(false)

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-love-pink mb-4">Las 3 Gerberas Especiales</h2>
        <p className="text-love-rose mb-2">Cada gerbera forma parte del mensaje más importante:</p>
        <p className="text-2xl font-bold text-love-pink">"Te Quiero Mucho Amor"</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {gerberas.map((gerbera) => (
          <Card
            key={gerbera.id}
            className={`p-6 cursor-pointer transition-all hover:scale-105 ${
              selectedGerbera === gerbera.id
                ? `${gerbera.bgColor} border-love-pink shadow-lg`
                : "bg-love-cream/60 border-love-pink/20"
            }`}
            onClick={() => setSelectedGerbera(selectedGerbera === gerbera.id ? null : gerbera.id)}
          >
            <div className="text-center space-y-4">
              <div className="text-6xl pulse-love">{gerbera.emoji}</div>

              <h3 className="text-xl font-bold text-love-pink">{gerbera.color}</h3>

              <div className="text-3xl font-bold text-love-rose">"{gerbera.meaning}"</div>

              {selectedGerbera === gerbera.id && (
                <div className="mt-4 p-4 bg-white/50 rounded-lg">
                  <p className="text-foreground italic">{gerbera.message}</p>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button
          onClick={() => setShowAllMessage(!showAllMessage)}
          className="bg-love-pink hover:bg-love-rose text-white px-8 py-3 text-lg"
        >
          <Heart className="w-5 h-5 mr-2" />
          {showAllMessage ? "Ocultar" : "Ver"} Mensaje Completo
          <Sparkles className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {showAllMessage && (
        <Card className="p-8 bg-gradient-to-r from-love-yellow/20 via-love-pink/20 to-love-rose/20 border-love-pink/30">
          <div className="text-center space-y-6">
            <div className="flex justify-center gap-4 text-6xl">
              <span className="float-animation">🌼</span>
              <span className="float-animation" style={{ animationDelay: "0.5s" }}>
                🌸
              </span>
              <span className="float-animation" style={{ animationDelay: "1s" }}>
                🌺
              </span>
            </div>

            <h3 className="text-3xl font-bold text-love-pink">Francesca, mi amor eterno</h3>

            <p className="text-xl text-foreground leading-relaxed max-w-3xl mx-auto">
              Estas tres gerberas representan las tres palabras más importantes que mi corazón puede expresar:{" "}
              <span className="font-bold text-love-yellow">"Te"</span> por ser única e irreemplazable,{" "}
              <span className="font-bold text-love-pink">"Quiero"</span>
              con toda la intensidad de mi ser, y <span className="font-bold text-love-rose">"Mucho Amor"</span>
              porque no hay medida para lo que siento por ti.
            </p>

            <p className="text-lg text-love-rose font-medium">
              Cada día contigo es como caminar en un jardín lleno de estas flores, donde cada paso me recuerda lo
              afortunado que soy de tenerte.
            </p>

            <div className="text-2xl text-love-pink font-bold">Con amor infinito, Elvis 💕</div>
          </div>
        </Card>
      )}
    </div>
  )
}
