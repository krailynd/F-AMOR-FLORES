"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Sparkles, Music, BookOpen } from "lucide-react"
import { FloatingPetals } from "@/components/floating-petals"
import { LoveMessages } from "@/components/love-messages"
import { GerberaGarden } from "@/components/gerbera-garden"
import { FloatingPoems } from "@/components/floating-poems"
import { FlowerMeanings } from "@/components/flower-meanings"
import { IceCreamSection } from "@/components/ice-cream-section"
import { DateIdeas } from "@/components/date-ideas"
import { MusicSection } from "@/components/music-section"
import { PurePoems } from "@/components/pure-poems"
import { FloatingAnimals } from "@/components/floating-animals"

export default function HomePage() {
  const [currentSection, setCurrentSection] = useState("welcome")
  const [showHearts, setShowHearts] = useState(false)

  useEffect(() => {
    setShowHearts(true)
    const interval = setInterval(() => {
      setShowHearts((prev) => !prev)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-love-cream via-love-yellow/20 to-love-pink/30 relative overflow-hidden">
      <FloatingPetals />
      <FloatingPoems />
      <FloatingAnimals />

      {/* Header romántico */}
      <div className="md:ml-[320px] ml-0">
        <header className="relative z-10 text-center py-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-love-pink pulse-love" />
            <h1 className="text-4xl md:text-6xl font-bold text-love-pink">Flores de Amor</h1>
            <Heart className="w-8 h-8 text-love-pink pulse-love" />
          </div>
          <p className="text-xl md:text-2xl text-love-rose font-medium">Para mi hermosa Mora Luna Principessa 💕</p>
          <p className="text-lg text-muted-foreground mt-2">- Elvis, con todo mi amor</p>
        </header>

        <nav className="relative z-10 flex flex-wrap justify-center gap-2 mb-8 px-4">
          <Button
            onClick={() => setCurrentSection("welcome")}
            variant={currentSection === "welcome" ? "default" : "outline"}
            className="bg-love-pink hover:bg-love-rose text-white"
          >
            <Heart className="w-4 h-4 mr-2" />
            Bienvenida
          </Button>
          <Button
            onClick={() => setCurrentSection("poemas")}
            variant={currentSection === "poemas" ? "default" : "outline"}
            className="bg-love-purple hover:bg-love-purple/80 text-white"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Poemas Puros
          </Button>
          <Button
            onClick={() => setCurrentSection("flores")}
            variant={currentSection === "flores" ? "default" : "outline"}
            className="bg-love-yellow hover:bg-love-yellow/80 text-foreground"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Jardín de Flores
          </Button>
          <Button
            onClick={() => setCurrentSection("helados")}
            variant={currentSection === "helados" ? "default" : "outline"}
            className="bg-love-blue hover:bg-love-blue/80 text-white"
          >
            <Heart className="w-4 h-4 mr-2" />
            Helados Dulces
          </Button>
          <Button
            onClick={() => setCurrentSection("citas")}
            variant={currentSection === "citas" ? "default" : "outline"}
            className="bg-love-purple hover:bg-love-purple/80 text-white"
          >
            <Heart className="w-4 h-4 mr-2" />
            Citas Románticas
          </Button>
          <Button
            onClick={() => setCurrentSection("musica")}
            variant={currentSection === "musica" ? "default" : "outline"}
            className="bg-love-rose hover:bg-love-pink text-white"
          >
            <Music className="w-4 h-4 mr-2" />
            Nuestra Música
          </Button>
          <Button
            onClick={() => setCurrentSection("gerberas")}
            variant={currentSection === "gerberas" ? "default" : "outline"}
            className="bg-love-rose hover:bg-love-pink text-white"
          >
            <Music className="w-4 h-4 mr-2" />3 Gerberas
          </Button>
        </nav>

        <main className="relative z-10 container mx-auto px-4 pb-16">
          {currentSection === "welcome" && (
            <div className="text-center space-y-8">
              <Card className="max-w-4xl mx-auto p-8 bg-gradient-to-br from-love-cream/90 via-love-pink/10 to-love-yellow/20 backdrop-blur-sm border-love-pink/30 glow-effect">
                <div className="space-y-8">
                  <div className="flex justify-center gap-4">
                    <Sparkles className="w-16 h-16 text-love-yellow animate-pulse" />
                    <Heart className="w-16 h-16 text-love-pink animate-pulse" />
                    <Sparkles className="w-16 h-16 text-love-blue animate-pulse" />
                  </div>
                  <h2 className="text-4xl font-bold text-love-pink">¡Bienvenida mi hermosa Mora Luna!</h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                    <div className="text-center space-y-2">
                      <Heart className="w-12 h-12 text-love-purple mx-auto" />
                      <h3 className="text-xl font-bold text-love-purple">Mi Mora</h3>
                      <p className="text-sm text-muted-foreground">Dulce como la fruta que endulza mis días</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Sparkles className="w-12 h-12 text-love-blue mx-auto" />
                      <h3 className="text-xl font-bold text-love-blue">Mi Luna</h3>
                      <p className="text-sm text-muted-foreground">Luz que ilumina mis noches más oscuras</p>
                    </div>
                    <div className="text-center space-y-2">
                      <Sparkles className="w-12 h-12 text-love-yellow mx-auto" />
                      <h3 className="text-xl font-bold text-love-yellow">Mi Principessa</h3>
                      <p className="text-sm text-muted-foreground">Realeza que reina en mi corazón</p>
                    </div>
                  </div>

                  <p className="text-lg text-foreground leading-relaxed">
                    Mi querida Principessa, he creado este espacio especial lleno de amor para ti. Aunque aún no seas
                    oficialmente mi novia, eres mi casi todo, mi luna que ilumina mis noches, mi mora dulce que endulza
                    mis días. Cada sección de esta página está hecha para consentirte y demostrarte cuánto significas
                    para mí.
                  </p>

                  <div className="bg-white/30 rounded-lg p-6 border border-love-pink/20">
                    <h3 className="text-2xl font-bold text-love-pink mb-4">Explora nuestro mundo de amor</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="text-center">
                        <BookOpen className="w-8 h-8 text-love-pink mx-auto mb-2" />
                        <p>Poemas de amor puro escritos para ti</p>
                      </div>
                      <div className="text-center">
                        <Sparkles className="w-8 h-8 text-love-rose mx-auto mb-2" />
                        <p>Jardín de flores con significados especiales</p>
                      </div>
                      <div className="text-center">
                        <Heart className="w-8 h-8 text-love-purple mx-auto mb-2" />
                        <p>Gatos y perros flotantes que hacen sonidos</p>
                      </div>
                      <div className="text-center">
                        <Music className="w-8 h-8 text-love-blue mx-auto mb-2" />
                        <p>Música para bailar juntos</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center gap-4">
                    <Sparkles className="w-12 h-12 text-love-blue float-animation" />
                    <Heart
                      className="w-12 h-12 text-love-pink float-animation heart-beat"
                      style={{ animationDelay: "0.5s" }}
                    />
                    <Sparkles className="w-12 h-12 text-love-yellow float-animation" style={{ animationDelay: "1s" }} />
                  </div>
                  <p className="text-love-rose font-medium text-xl">Para mi casi todo, con amor infinito - Elvis</p>
                </div>
              </Card>
              <LoveMessages />
            </div>
          )}

          {currentSection === "poemas" && <PurePoems />}
          {currentSection === "flores" && <FlowerMeanings />}
          {currentSection === "helados" && <IceCreamSection />}
          {currentSection === "citas" && <DateIdeas />}
          {currentSection === "musica" && <MusicSection />}
          {currentSection === "gerberas" && <GerberaGarden />}
        </main>
      </div>

      {/* Corazones flotantes */}
      {showHearts && (
        <div className="fixed inset-0 pointer-events-none z-5">
          {[...Array(6)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-love-pink/40 sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
                fontSize: `${Math.random() * 20 + 10}px`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
