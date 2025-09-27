"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { validateGalleryPassword, setGalleryAuth } from "@/lib/auth"
import { Heart, Lock } from "lucide-react"

interface GalleryAuthProps {
  onAuthenticated: () => void
}

export function GalleryAuth({ onAuthenticated }: GalleryAuthProps) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (validateGalleryPassword(password)) {
      setGalleryAuth()
      onAuthenticated()
    } else {
      setError("Contraseña incorrecta. Solo Elvis y Francesca pueden acceder.")
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-rose-100 rounded-full">
              <Lock className="h-8 w-8 text-rose-600" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-rose-800">Galería Privada</CardTitle>
          <CardDescription className="text-rose-600">Un espacio especial solo para Elvis y Francesca</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-rose-700">
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa la contraseña especial"
                className="border-rose-200 focus:border-rose-400"
                required
              />
            </div>
            {error && <p className="text-sm text-red-600 bg-red-50 p-2 rounded">{error}</p>}
            <Button type="submit" className="w-full bg-rose-600 hover:bg-rose-700" disabled={isLoading}>
              {isLoading ? (
                "Verificando..."
              ) : (
                <>
                  <Heart className="h-4 w-4 mr-2" />
                  Acceder a Nuestra Galería
                </>
              )}
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-xs text-rose-500">Esta galería contiene nuestros momentos más especiales</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
