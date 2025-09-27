"use client"

import { useState, useEffect } from "react"
import { PrivateAuth } from "@/components/private-auth"
import { BlurredContent } from "@/components/blurred-content"
import { LoveChatTemp } from "@/components/love-chat-temp"
import { isPrivateAuthenticated } from "@/lib/auth"

export default function ChatPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    setIsAuthenticated(isPrivateAuthenticated("chat"))
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto mb-4"></div>
          <p className="text-rose-600">Cargando chat de amor...</p>
        </div>
      </div>
    )
  }

  if (showAuth) {
    return (
      <PrivateAuth
        section="chat"
        onAuthenticated={() => {
          setIsAuthenticated(true)
          setShowAuth(false)
        }}
      />
    )
  }

  return (
    <BlurredContent
      isAuthenticated={isAuthenticated}
      onAuthClick={() => setShowAuth(true)}
      title="Chat Privado"
      description="Conversaciones íntimas solo para Elvis y Francesca"
    >
      <LoveChatTemp />
    </BlurredContent>
  )
}
