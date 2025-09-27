"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { getCurrentUser, setCurrentUser } from "@/lib/auth"
import { Heart, Send, Smile, ImageIcon, MapPin, Users } from "lucide-react"

interface Message {
  id: string
  content: string
  sender: "elvis" | "francesca"
  timestamp: Date
  type: "text" | "image" | "location" | "sticker"
}

// Mensajes de ejemplo almacenados localmente
const getStoredMessages = (): Message[] => {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem("love_chat_messages")
  if (stored) {
    const parsed = JSON.parse(stored)
    return parsed.map((msg: any) => ({
      ...msg,
      timestamp: new Date(msg.timestamp),
    }))
  }
  return [
    {
      id: "1",
      content: "Hola mi amor, ¿cómo estás hoy? 💕",
      sender: "elvis",
      timestamp: new Date(Date.now() - 3600000),
      type: "text",
    },
    {
      id: "2",
      content: "¡Hola mi vida! Estoy muy bien, pensando en ti como siempre 🥰",
      sender: "francesca",
      timestamp: new Date(Date.now() - 3500000),
      type: "text",
    },
  ]
}

const saveMessages = (messages: Message[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("love_chat_messages", JSON.stringify(messages))
  }
}

const stickers = ["💕", "🥰", "😘", "❤️", "🌹", "💖", "😍", "🤗", "💋", "🌟"]

export function LoveChatTemp() {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [currentUser, setCurrentUserState] = useState<"elvis" | "francesca">("elvis")
  const [showStickers, setShowStickers] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMessages(getStoredMessages())
    setCurrentUserState(getCurrentUser() as "elvis" | "francesca")
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: currentUser,
      timestamp: new Date(),
      type: "text",
    }

    const updatedMessages = [...messages, message]
    setMessages(updatedMessages)
    saveMessages(updatedMessages)
    setNewMessage("")
  }

  const handleSendSticker = (sticker: string) => {
    const message: Message = {
      id: Date.now().toString(),
      content: sticker,
      sender: currentUser,
      timestamp: new Date(),
      type: "sticker",
    }

    const updatedMessages = [...messages, message]
    setMessages(updatedMessages)
    saveMessages(updatedMessages)
    setShowStickers(false)
  }

  const switchUser = () => {
    const newUser = currentUser === "elvis" ? "francesca" : "elvis"
    setCurrentUserState(newUser)
    setCurrentUser(newUser)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        <Card className="h-[80vh] flex flex-col shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3">
                <Heart className="h-6 w-6" />
                Chat de Amor - Elvis & Francesca
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-white/20 text-white">
                  <Users className="h-3 w-3 mr-1" />
                  Como: {currentUser === "elvis" ? "Elvis" : "Francesca"}
                </Badge>
                <Button onClick={switchUser} variant="ghost" size="sm" className="text-white hover:bg-white/20">
                  Cambiar
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Área de mensajes */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === currentUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`flex items-end gap-2 max-w-xs lg:max-w-md ${
                      message.sender === currentUser ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback
                        className={message.sender === "elvis" ? "bg-blue-500 text-white" : "bg-pink-500 text-white"}
                      >
                        {message.sender === "elvis" ? "E" : "F"}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`rounded-2xl px-4 py-2 ${
                        message.sender === currentUser ? "bg-rose-500 text-white" : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {message.type === "sticker" ? (
                        <span className="text-2xl">{message.content}</span>
                      ) : (
                        <p className="text-sm">{message.content}</p>
                      )}
                      <p
                        className={`text-xs mt-1 ${message.sender === currentUser ? "text-rose-100" : "text-gray-500"}`}
                      >
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Panel de stickers */}
            {showStickers && (
              <div className="p-4 bg-gray-50 border-t">
                <div className="grid grid-cols-5 gap-2">
                  {stickers.map((sticker, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="text-2xl h-12 hover:bg-rose-100"
                      onClick={() => handleSendSticker(sticker)}
                    >
                      {sticker}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Área de entrada */}
            <div className="p-4 bg-white border-t">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowStickers(!showStickers)}
                  className="text-rose-500 hover:bg-rose-50"
                >
                  <Smile className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-rose-500 hover:bg-rose-50"
                  title="Próximamente: Enviar imagen"
                >
                  <ImageIcon className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-rose-500 hover:bg-rose-50"
                  title="Próximamente: Compartir ubicación"
                >
                  <MapPin className="h-5 w-5" />
                </Button>
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Escribe un mensaje de amor..."
                  className="flex-1 border-rose-200 focus:border-rose-400"
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-rose-500 hover:bg-rose-600"
                  disabled={!newMessage.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">💝 Versión temporal - Los mensajes se guardan localmente</p>
          <p className="text-xs text-gray-500 mt-1">
            Una vez que se ejecuten los scripts de la base de datos, tendrás chat en tiempo real
          </p>
        </div>
      </div>
    </div>
  )
}
