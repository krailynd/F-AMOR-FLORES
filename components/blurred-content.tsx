"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Lock, Eye } from "lucide-react"

interface BlurredContentProps {
  children: ReactNode
  isAuthenticated: boolean
  onAuthClick: () => void
  title: string
  description: string
}

export function BlurredContent({ children, isAuthenticated, onAuthClick, title, description }: BlurredContentProps) {
  if (isAuthenticated) {
    return <>{children}</>
  }

  return (
    <div className="relative min-h-screen">
      {/* Contenido difuminado */}
      <div className="filter blur-lg pointer-events-none select-none">{children}</div>

      {/* Overlay de autenticación */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-rose-500/20 to-purple-500/20 backdrop-blur-sm flex items-center justify-center">
        <div className="text-center p-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/50 max-w-md mx-4">
          <div className="mb-6">
            <div className="p-4 bg-rose-100 rounded-full w-fit mx-auto mb-4">
              <Lock className="h-8 w-8 text-rose-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
            <p className="text-gray-600 text-sm">{description}</p>
          </div>

          <Button
            onClick={onAuthClick}
            className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-lg shadow-lg transition-all duration-200 hover:scale-105"
          >
            <Eye className="h-4 w-4 mr-2" />
            Desbloquear Contenido
          </Button>

          <div className="mt-4 text-xs text-gray-500">Solo Elvis y Francesca pueden acceder</div>
        </div>
      </div>
    </div>
  )
}
