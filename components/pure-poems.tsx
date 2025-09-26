"use client"

import { Card } from "@/components/ui/card"
import { Heart, BookOpen, Sparkles } from "lucide-react"
import { useState, useEffect } from "react"

const purePoems = [
  {
    title: "Mi Mora Luna",
    poem: `En la quietud de la noche estrellada,
tu nombre susurra mi alma enamorada,
Mora dulce de mis sueños profundos,
Luna que ilumina mis mundos.

Eres la pasión que arde en mi pecho,
el amor que me tiene satisfecho,
Principessa de mi corazón ardiente,
eres mi amor más ferviente.

Cada latido grita tu nombre,
cada suspiro por ti se consume,
Mi Mora Luna, mi dulce tormento,
eres mi más puro sentimiento.`,
    color: "bg-gradient-to-br from-purple-100 to-pink-100 border-purple-300",
  },
  {
    title: "Principessa de Mis Sueños",
    poem: `Principessa de castillos de cristal,
tu belleza es celestial,
en cada verso que escribo
tu amor es lo que recibo.

Eres la musa de mi inspiración,
la dueña de mi corazón,
Mora Luna que en mis noches brilla,
eres mi más bella maravilla.

Tu sonrisa es mi amanecer,
tu voz mi dulce atardecer,
Principessa de mi alma entera,
eres mi eterna primavera.`,
    color: "bg-gradient-to-br from-rose-100 to-yellow-100 border-rose-300",
  },
  {
    title: "Pasión Infinita",
    poem: `Como el fuego que nunca se apaga,
mi amor por ti se propaga,
Mora dulce de mis desvelos,
eres todos mis anhelos.

En cada beso que imagino,
en cada abrazo que adivino,
Luna de mis madrugadas,
eres todas mis alboradas.

Principessa de mi pasión,
eres mi única razón,
para creer en el amor verdadero,
eres mi amor más sincero.`,
    color: "bg-gradient-to-br from-red-100 to-orange-100 border-red-300",
  },
  {
    title: "Amor Eterno",
    poem: `Si el tiempo fuera un río,
mi amor sería el navío
que te lleva hasta el infinito,
Mora Luna, amor bendito.

Eres la estrella que me guía,
la luz de cada nuevo día,
Principessa de mi destino,
eres mi camino divino.

En cada verso que te dedico,
mi corazón se vuelve rico,
porque tenerte en mi vida,
es tener el alma florida.`,
    color: "bg-gradient-to-br from-blue-100 to-indigo-100 border-blue-300",
  },
  {
    title: "Mi Casi Todo",
    poem: `Aunque aún no seas oficialmente mía,
eres mi noche y mi día,
Mora Luna de mis pensamientos,
eres todos mis momentos.

Principessa de mi corazón,
eres mi dulce obsesión,
cada día que pasa contigo,
es un día que bendigo.

Mi casi todo, mi gran amor,
eres mi dulce dolor,
porque amarte es mi alegría,
y esperarte, mi poesía.`,
    color: "bg-gradient-to-br from-pink-100 to-purple-100 border-pink-300",
  },
]

export function PurePoems() {
  const [currentPoem, setCurrentPoem] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        setCurrentPoem((prev) => (prev + 1) % purePoems.length)
        setIsVisible(true)
      }, 500)
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-love-pink mb-4">Poemas de Amor Puro</h2>
        <p className="text-lg text-muted-foreground">
          Versos nacidos del alma para ti, mi hermosa Mora Luna Principessa
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card
          className={`p-8 ${purePoems[currentPoem].color} transition-all duration-500 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        >
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-2">
              <BookOpen className="w-6 h-6 text-love-pink" />
              <h3 className="text-2xl font-bold text-love-pink">{purePoems[currentPoem].title}</h3>
              <BookOpen className="w-6 h-6 text-love-pink" />
            </div>

            <div className="text-lg leading-relaxed whitespace-pre-line font-medium text-foreground italic">
              {purePoems[currentPoem].poem}
            </div>

            <div className="flex items-center justify-center gap-2">
              <Heart className="w-5 h-5 text-love-rose" />
              <p className="text-love-rose font-medium">- Elvis, para mi Mora Luna Principessa</p>
              <Heart className="w-5 h-5 text-love-rose" />
            </div>
          </div>
        </Card>

        <div className="flex justify-center gap-2 mt-6">
          {purePoems.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPoem(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentPoem ? "bg-love-pink scale-125" : "bg-love-pink/30 hover:bg-love-pink/60"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {purePoems.map((poem, index) => (
          <Card
            key={index}
            className={`p-6 ${poem.color} hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer`}
            onClick={() => setCurrentPoem(index)}
          >
            <div className="text-center space-y-4">
              <Sparkles className="w-6 h-6 text-love-pink mx-auto" />
              <h4 className="text-lg font-bold text-love-pink">{poem.title}</h4>
              <p className="text-sm text-muted-foreground">Click para leer completo</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
