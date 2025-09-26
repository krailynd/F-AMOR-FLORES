"use client"

import { useState, useEffect } from "react"

interface Animal {
  id: number
  type: "cat" | "dog"
  x: number
  y: number
  sound: string
  visible: boolean
}

export function FloatingAnimals() {
  const [animals, setAnimals] = useState<Animal[]>([])

  useEffect(() => {
    const initialAnimals: Animal[] = []

    // Crear 6 gatos y 4 perros que aparecen y desaparecen
    for (let i = 0; i < 6; i++) {
      initialAnimals.push({
        id: i,
        type: "cat",
        x: Math.random() * 90,
        y: Math.random() * 90,
        sound: "meow",
        visible: false,
      })
    }

    for (let i = 6; i < 10; i++) {
      initialAnimals.push({
        id: i,
        type: "dog",
        x: Math.random() * 90,
        y: Math.random() * 90,
        sound: "woof",
        visible: false,
      })
    }

    setAnimals(initialAnimals)

    const visibilityInterval = setInterval(() => {
      setAnimals((prev) =>
        prev.map((animal) => {
          if (!animal.visible && Math.random() > 0.7) {
            return { ...animal, visible: true, x: Math.random() * 90, y: Math.random() * 90 }
          } else if (animal.visible && Math.random() > 0.8) {
            return { ...animal, visible: false }
          }
          return animal
        }),
      )
    }, 2000)

    return () => clearInterval(visibilityInterval)
  }, [])

  const playSound = (animal: Animal) => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()

    if (animal.type === "cat") {
      // Sonido de ronroneo para gatos
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.setValueAtTime(50, audioContext.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(80, audioContext.currentTime + 0.5)

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 1)
    } else {
      // Sonido de ladrido para perros
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.setValueAtTime(200, audioContext.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.2)

      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.3)
    }
  }

  const handleAnimalClick = (animal: Animal) => {
    playSound(animal)
    setAnimals((prev) =>
      prev.map((a) => (a.id === animal.id ? { ...a, x: Math.random() * 90, y: Math.random() * 90 } : a)),
    )
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {animals
        .filter((animal) => animal.visible)
        .map((animal) => (
          <div
            key={animal.id}
            className="absolute w-8 h-8 cursor-pointer pointer-events-auto transition-all duration-1000 hover:scale-125 animate-bounce bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center shadow-lg"
            style={{
              left: `${animal.x}%`,
              top: `${animal.y}%`,
              animationDelay: `${animal.id * 0.3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
            onClick={() => handleAnimalClick(animal)}
            title={animal.type === "cat" ? "Click para ronroneo" : "Click para ladrido"}
          >
            <div className="text-xs font-bold text-purple-600">{animal.type === "cat" ? "🐾" : "🦴"}</div>
          </div>
        ))}
    </div>
  )
}
