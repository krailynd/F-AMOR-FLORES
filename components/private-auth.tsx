"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { validatePrivatePassword, setPrivateAuth } from "@/lib/auth"
import { Heart, MessageCircle, Camera, BookOpen } from "lucide-react"

interface PrivateAuthProps {
  section: "gallery" | "chat" | "notes"
  onAuthenticated: () => void
}

const sectionConfig = {
  gallery: {
    title: "Galería Privada",
    description: "Nuestros momentos más especiales en fotos y videos",
    icon: Camera,
    color: "rose",
  },
  chat: {
    title: "Chat Privado",
    description: "Conversaciones íntimas solo para Elvis y Francesca",
    icon: MessageCircle,
    color: "pink",
  },
  notes: {
    title: "Notas de Amor",
    description: "Mensajes especiales y recuerdos del corazón",
    icon: BookOpen,
    color: "purple",
  },
}

export function PrivateAuth({ section, onAuthenticated }: PrivateAuthProps) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const config = sectionConfig[section]
  const Icon = config.icon

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (validatePrivatePassword(password)) {
      setPrivateAuth(section)
      onAuthenticated()
    } else {
      setError("Contraseña incorrecta. Solo Elvis y Francesca pueden acceder.")
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100/20 via-rose-100/20 to-purple-100/20 backdrop-blur-3xl" />
      <Card className="w-full max-w-md relative z-10 shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className={`p-4 bg-${config.color}-100 rounded-full shadow-lg`}>
              <Icon className={`h-8 w-8 text-${config.color}-600`} />
            </div>
          </div>
          <CardTitle className={`text-2xl font-bold text-${config.color}-800`}>{config.title}</CardTitle>
          <CardDescription className={`text-${config.color}-600`}>{config.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password" className={`text-${config.color}-700`}>
                Contraseña Especial
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa nuestra contraseña secreta"
                className={`border-${config.color}-200 focus:border-${config.color}-400 bg-white/50`}
                required
              />
            </div>
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
            <Button
              type="submit"
              className={`w-full bg-${config.color}-600 hover:bg-${config.color}-700 shadow-lg`}
              disabled={isLoading}
            >
              {isLoading ? (
                "Verificando..."
              ) : (
                <>
                  <Heart className="h-4 w-4 mr-2" />
                  Acceder a Nuestro Espacio
                </>
              )}
            </Button>
          </form>
          <div className="mt-6 text-center space-y-2">
            <p className="text-xs text-gray-500">Este es un espacio privado solo para nosotros</p>
            <div className="flex items-center justify-center gap-1">
              <Heart className="h-3 w-3 text-rose-400" />
              <span className="text-xs text-rose-600">Elvis & Francesca</span>
              <Heart className="h-3 w-3 text-rose-400" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
