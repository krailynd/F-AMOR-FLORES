"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Heart, MessageCircle, BookOpen, Camera, Menu, Home, Sparkles, EyeOff, Eye } from "lucide-react"
import { isNavigationVisible, setNavigationVisible } from "@/lib/auth"

const navigationItems = [
  {
    name: "Inicio",
    href: "/",
    icon: Home,
    description: "Página principal con flores de amor",
  },
  {
    name: "Chat de Amor",
    href: "/chat",
    icon: MessageCircle,
    description: "Conversaciones privadas entre Elvis y Francesca",
  },
  {
    name: "Notas de Amor",
    href: "/notas",
    icon: BookOpen,
    description: "Mensajes especiales y recuerdos",
  },
  {
    name: "Galería Privada",
    href: "/galeria",
    icon: Camera,
    description: "Fotos íntimas protegidas con contraseña",
  },
]

export function MainNavigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    setIsVisible(isNavigationVisible())
  }, [])

  const toggleVisibility = () => {
    const newVisibility = !isVisible
    setIsVisible(newVisibility)
    setNavigationVisible(newVisibility)
  }

  const NavigationContent = () => (
    <div className="flex flex-col space-y-2">
      {navigationItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
            <Button
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start gap-3 ${
                isActive ? "bg-rose-600 hover:bg-rose-700 text-white" : "hover:bg-rose-50 text-rose-700"
              }`}
            >
              <Icon className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">{item.name}</div>
                <div className="text-xs opacity-70">{item.description}</div>
              </div>
            </Button>
          </Link>
        )
      })}
    </div>
  )

  return (
    <>
      <div className="fixed top-4 right-4 z-50">
        <Button
          onClick={toggleVisibility}
          variant="outline"
          size="icon"
          className="bg-white/90 backdrop-blur-sm border-rose-200 hover:bg-rose-50 shadow-lg"
          title={isVisible ? "Ocultar navegación" : "Mostrar navegación"}
        >
          {isVisible ? <EyeOff className="h-4 w-4 text-rose-600" /> : <Eye className="h-4 w-4 text-rose-600" />}
        </Button>
      </div>

      {/* Desktop Navigation */}
      {isVisible && (
        <nav className="hidden md:block fixed top-4 left-4 z-50">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-rose-200 p-4 min-w-[280px]">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-rose-200">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-600" />
                <span className="font-semibold text-rose-800">Navegación</span>
                <Sparkles className="h-4 w-4 text-rose-400" />
              </div>
            </div>
            <NavigationContent />
          </div>
        </nav>
      )}

      {/* Mobile Navigation */}
      {isVisible && (
        <div className="md:hidden fixed top-4 left-4 z-50">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="bg-white/90 backdrop-blur-sm border-rose-200 hover:bg-rose-50"
              >
                <Menu className="h-5 w-5 text-rose-600" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-gradient-to-b from-rose-50 to-pink-50">
              <div className="flex items-center gap-2 mb-6 pt-4">
                <Heart className="h-6 w-6 text-rose-600" />
                <span className="text-xl font-bold text-rose-800">Flores de Amor</span>
              </div>
              <NavigationContent />
              <div className="mt-8 p-4 bg-rose-100 rounded-lg">
                <p className="text-sm text-rose-700 text-center">💕 Para mi hermosa Mora Luna Principessa</p>
                <p className="text-xs text-rose-600 text-center mt-1">- Con amor, Elvis</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      )}
    </>
  )
}
