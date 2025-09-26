"use client"

import React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { X, Heart, Music, Sparkles, Star, Crown, Moon, Flower } from "lucide-react"

const poems = [
  {
    title: "Mi Mora Dulce",
    content:
      "Eres mi mora dulce y tierna,\nque endulza cada amanecer,\ntu sonrisa es mi linterna\nque me guía al atardecer.\n\nMora mía, fruto divino,\neres mi dulce tentación,\nen cada beso encuentro el vino\nque embriaga mi corazón.",
    color: "bg-purple-100 border-purple-300",
    icon: Heart,
  },
  {
    title: "Luna de Mis Noches",
    content:
      "Luna bella que iluminas\nmis noches de soledad,\ncon tu luz me fascinas\ny me das tranquilidad.\n\nEres mi luna llena,\nmi estrella más brillante,\naliviando cada pena\ncon tu amor radiante.",
    color: "bg-blue-100 border-blue-300",
    icon: Moon,
  },
  {
    title: "Mi Principessa",
    content:
      "Principessa de mi reino,\nreina de mi corazón,\neres mi más bello sueño,\nmi dulce inspiración.\n\nCon corona de cariño\nte proclamo mi señora,\neres mi eterno niño\ny mi amada aurora.",
    color: "bg-pink-100 border-pink-300",
    icon: Crown,
  },
  {
    title: "Casi Algo Especial",
    content:
      "Aunque no seas mi novia,\neres mi casi todo,\nmi corazón se agobia\ncuando no estás a mi modo.\n\nEres mi casi amor,\nmi casi eternidad,\nmi casi por favor,\nmi casi realidad.",
    color: "bg-yellow-100 border-yellow-300",
    icon: Heart,
  },
  {
    title: "Tres Apodos, Un Amor",
    content:
      "Mora, Luna, Principessa,\ntres nombres para un ser,\neres mi dulce promesa\nde un amor por nacer.\n\nEn cada apodo vivo\nun pedazo de mi alma,\neres mi motivo\ny mi eterna calma.",
    color: "bg-rose-100 border-rose-300",
    icon: Heart,
  },
  {
    title: "Flores en Tu Nombre",
    content:
      "Cada flor que veo me recuerda\na tu belleza sin igual,\nrosas, gerberas, cada cuerda\nde mi corazón musical.\n\nEn jardines de colores\nveo reflejado tu ser,\neres la reina de las flores,\nmi razón de florecer.",
    color: "bg-green-100 border-green-300",
    icon: Flower,
  },
  {
    title: "Bailando en Sueños",
    content:
      "Sueño que bailamos juntos\nal compás de nuestro amor,\ntus pasos y los míos, puntos\nque dibujan nuestro ardor.\n\nEn vals o en bachata,\nno importa el ritmo que sea,\ncontigo mi alma se desata\ny en música se recrea.",
    color: "bg-indigo-100 border-indigo-300",
    icon: Music,
  },
  {
    title: "Cartas al Viento",
    content:
      "Escribo cartas al viento\ncon palabras de amor,\nque lleguen a tu momento\ny toquen tu corazón.\n\nCada verso es un suspiro,\ncada rima un latido,\nque hacia ti siempre giro\ncomo girasol perdido.",
    color: "bg-orange-100 border-orange-300",
    icon: Heart,
  },
  {
    title: "Mi Casi Todo",
    content:
      "No eres mi novia aún,\npero eres mi universo,\nmi casi todo común,\nmi más hermoso verso.\n\nEn este casi que vivimos\nhay más amor que en mil sí,\nporque en el casi construimos\nun mundo solo para ti y para mí.",
    color: "bg-teal-100 border-teal-300",
    icon: Heart,
  },
  {
    title: "Helados y Sonrisas",
    content:
      "Imagino compartir helados\nbajo el sol de la tarde,\ntus labios endulzados\ny mi corazón que arde.\n\nSabores que se mezclan\ncomo nuestras almas dos,\nmomentos que se reflejan\nen los ojos de mi dios.",
    color: "bg-cyan-100 border-cyan-300",
    icon: Heart,
  },
  {
    title: "Regalo del Alma",
    content:
      "Esta página es mi regalo,\ncada verso una caricia,\ncada palabra un halago\nque tu corazón acaricia.\n\nNo tengo oro ni diamantes,\nsolo versos de pasión,\npero son más importantes\nque cualquier otra expresión.",
    color: "bg-amber-100 border-amber-300",
    icon: Star,
  },
  {
    title: "Susurros de Medianoche",
    content:
      "En la quietud de la noche\nte susurro mi secreto,\nque eres mi dulce derroche\nde amor puro y discreto.\n\nCada estrella es testigo\nde lo que siento por ti,\neres mi abrigo\ny mi razón de existir.",
    color: "bg-violet-100 border-violet-300",
    icon: Moon,
  },
  {
    title: "Jardín de Promesas",
    content:
      "En el jardín de mis sueños\nsiembro flores de esperanza,\ncada pétalo son pequeños\nversos de mi confianza.\n\nPrometo cuidar este amor\ncomo jardinero fiel,\nregándolo con ardor\nhasta que florezca en él.",
    color: "bg-emerald-100 border-emerald-300",
    icon: Flower,
  },
  {
    title: "Melodía del Corazón",
    content:
      "Tu nombre es mi canción,\ntu risa mi melodía,\neres la inspiración\nde cada poesía.\n\nEn el pentagrama del alma\nescribí tu dulce nombre,\neres mi eterna calma\ny mi razón de ser hombre.",
    color: "bg-sky-100 border-sky-300",
    icon: Music,
  },
  {
    title: "Cartas de Terciopelo",
    content:
      "Escribo en papel de sueños\ncon tinta de corazón,\npalabras que son pequeños\nbesos de mi devoción.\n\nCada carta que te envío\nlleva un pedazo de mí,\neres mi dulce desvío\ny mi puerto feliz.",
    color: "bg-fuchsia-100 border-fuchsia-300",
    icon: Heart,
  },
  {
    title: "Danza de Mariposas",
    content:
      "Como mariposas danzan\nmis pensamientos hacia ti,\ncon delicada esperanza\nde que pienses en mí.\n\nEres mi primavera eterna,\nmi jardín de ilusión,\nla luz que me gobierna\ny mi dulce obsesión.",
    color: "bg-lime-100 border-lime-300",
    icon: Sparkles,
  },
  {
    title: "Cofre de Tesoros",
    content:
      "Guardo en el cofre del alma\ncada sonrisa que me das,\neres mi eterna calma\ny mi felicidad.\n\nNo necesito riquezas\nni joyas de gran valor,\ntu amor y tus ternezas\nson mi mayor tesoro.",
    color: "bg-red-100 border-red-300",
    icon: Heart,
  },
  {
    title: "Caminos de Esperanza",
    content:
      "Cada día que despierto\nespero verte llegar,\neres mi puerto\ny mi lugar.\n\nEn los caminos del tiempo\nsiempre te voy a esperar,\neres mi complemento\ny mi razón de amar.",
    color: "bg-slate-100 border-slate-300",
    icon: Star,
  },
  {
    title: "Sinfonía de Amor",
    content:
      "Eres la sinfonía\nque mi corazón compone,\ncada nota es alegría\nque en mi pecho se dispone.\n\nNo hay música más bella\nque el sonido de tu voz,\neres mi estrella\ny mi dulce adiós.",
    color: "bg-stone-100 border-stone-300",
    icon: Music,
  },
  {
    title: "Eternidad en Versos",
    content:
      "Si pudiera escribir\nla eternidad en versos,\ncada línea sería para ti\ny tus encantos diversos.\n\nEres mi musa eterna,\nmi inspiración divina,\nla luz que me gobierna\ny mi alma cristalina.",
    color: "bg-zinc-100 border-zinc-300",
    icon: Crown,
  },
]

export function FloatingPoems() {
  const [visiblePoems, setVisiblePoems] = useState<number[]>([])
  const [selectedPoem, setSelectedPoem] = useState<number | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6 && visiblePoems.length < 2) {
        const randomPoem = Math.floor(Math.random() * poems.length)
        // Evitar duplicados
        if (!visiblePoems.includes(randomPoem)) {
          setVisiblePoems((prev) => [...prev, randomPoem])

          setTimeout(() => {
            setVisiblePoems((prev) => prev.filter((id) => id !== randomPoem))
          }, 12000) // Tiempo de vida más corto
        }
      }
    }, 3000) // Intervalo más largo para aparición gradual

    return () => clearInterval(interval)
  }, [visiblePoems])

  const handlePoemClick = (poemIndex: number) => {
    setSelectedPoem(poemIndex)
    setVisiblePoems((prev) => prev.filter((id) => id !== poemIndex))
  }

  return (
    <>
      {/* Cartas flotantes */}
      {visiblePoems.map((poemIndex, index) => {
        const IconComponent = poems[poemIndex].icon
        return (
          <div
            key={`${poemIndex}-${index}-${Date.now()}`}
            className="fixed z-20 cursor-pointer animate-fade-in-out"
            style={{
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 70 + 15}%`,
              animationDelay: `${index * 0.5}s`, // Mayor delay entre cartas
              animationDuration: "12s", // Duración ajustada
            }}
            onClick={() => handlePoemClick(poemIndex)}
          >
            <Card
              className={`p-4 max-w-xs ${poems[poemIndex].color} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-pulse`}
            >
              <div className="flex items-center gap-2 mb-2">
                <IconComponent className="w-4 h-4 text-love-pink" />
                <h3 className="font-bold text-sm">{poems[poemIndex].title}</h3>
              </div>
              <p className="text-xs leading-relaxed">
                {poems[poemIndex].content.split("\n").slice(0, 2).join("\n")}...
              </p>
              <p className="text-xs text-muted-foreground mt-2">Haz click para leer completo</p>
            </Card>
          </div>
        )
      })}

      {/* Modal del poema seleccionado */}
      {selectedPoem !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className={`max-w-md w-full ${poems[selectedPoem].color} shadow-2xl`}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  {React.createElement(poems[selectedPoem].icon, {
                    className: "w-5 h-5 text-love-pink heart-beat",
                  })}
                  <h2 className="text-xl font-bold">{poems[selectedPoem].title}</h2>
                </div>
                <button onClick={() => setSelectedPoem(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <p className="text-sm leading-relaxed whitespace-pre-line">{poems[selectedPoem].content}</p>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Con amor infinito, Elvis</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}
