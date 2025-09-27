"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getCurrentUser, setCurrentUser } from "@/lib/auth"
import { Send, ImageIcon, MapPin, Heart, User, Smile, Upload } from "lucide-react"

interface ChatMessage {
  id: string
  sender: string
  message: string | null
  message_type: string
  file_url: string | null
  file_name: string | null
  location_data: any
  created_at: string
}

const STICKERS = [
  "❤️",
  "💕",
  "💖",
  "💗",
  "💘",
  "💝",
  "💞",
  "💟",
  "🌹",
  "🌸",
  "🌺",
  "🌻",
  "🌷",
  "🌼",
  "🌿",
  "🍀",
  "😍",
  "🥰",
  "😘",
  "💋",
  "🤗",
  "😊",
  "😉",
  "🌙",
  "⭐",
  "✨",
  "💫",
  "🌟",
  "🎉",
  "🎊",
  "🎈",
  "🎁",
]

export function LoveChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [currentUser, setCurrentUserState] = useState<"elvis" | "francesca">("elvis")
  const [showStickers, setShowStickers] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const user = getCurrentUser() as "elvis" | "francesca"
    setCurrentUserState(user)
    fetchMessages()

    // Auto-refresh messages every 3 seconds
    const interval = setInterval(fetchMessages, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const fetchMessages = async () => {
    try {
      const response = await fetch("/api/chat")
      const data = await response.json()
      if (data.messages) {
        setMessages(data.messages)
      }
    } catch (error) {
      console.error("Error fetching messages:", error)
    }
  }

  const handleUserSwitch = (user: "elvis" | "francesca") => {
    setCurrentUser(user)
    setCurrentUserState(user)
  }

  const sendMessage = async (messageData: {
    message?: string
    messageType?: string
    fileUrl?: string
    fileName?: string
    locationData?: any
  }) => {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: currentUser,
          ...messageData,
        }),
      })

      if (response.ok) {
        fetchMessages()
      }
    } catch (error) {
      console.error("Error sending message:", error)
    }
  }

  const handleSendText = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    await sendMessage({ message: newMessage, messageType: "text" })
    setNewMessage("")
  }

  const handleSendSticker = async (sticker: string) => {
    await sendMessage({ message: sticker, messageType: "sticker" })
    setShowStickers(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append("file", file)
    formData.append("uploadedBy", currentUser)

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()
        const messageType = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "file"

        await sendMessage({
          messageType,
          fileUrl: data.url,
          fileName: data.filename,
        })
      }
    } catch (error) {
      console.error("Upload error:", error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleSendLocation = async () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const locationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          timestamp: new Date().toISOString(),
        }

        await sendMessage({
          messageType: "location",
          locationData,
          message: `Ubicación compartida: ${locationData.latitude.toFixed(6)}, ${locationData.longitude.toFixed(6)}`,
        })
      })
    }
  }

  const renderMessage = (msg: ChatMessage) => {
    const isOwn = msg.sender === currentUser
    const senderName = msg.sender === "elvis" ? "Elvis" : "Francesca"

    return (
      <div key={msg.id} className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-4`}>
        <div className={`max-w-xs lg:max-w-md ${isOwn ? "order-2" : "order-1"}`}>
          <div
            className={`px-4 py-2 rounded-lg ${isOwn ? "bg-rose-600 text-white" : "bg-white border border-gray-200"}`}
          >
            {msg.message_type === "text" && <p className="text-sm">{msg.message}</p>}

            {msg.message_type === "sticker" && <p className="text-2xl">{msg.message}</p>}

            {msg.message_type === "image" && msg.file_url && (
              <div>
                <img
                  src={msg.file_url || "/placeholder.svg"}
                  alt={msg.file_name || "Imagen"}
                  className="rounded max-w-full h-auto"
                />
                {msg.message && <p className="text-sm mt-2">{msg.message}</p>}
              </div>
            )}

            {msg.message_type === "video" && msg.file_url && (
              <div>
                <video src={msg.file_url} controls className="rounded max-w-full h-auto" />
                {msg.message && <p className="text-sm mt-2">{msg.message}</p>}
              </div>
            )}

            {msg.message_type === "location" && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <p className="text-sm">{msg.message}</p>
              </div>
            )}
          </div>

          <div className={`flex items-center gap-2 mt-1 ${isOwn ? "justify-end" : "justify-start"}`}>
            <Badge variant="outline" className="text-xs">
              {senderName}
            </Badge>
            <span className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 p-4">
      <div className="max-w-4xl mx-auto">
        <Card className="h-[80vh] flex flex-col">
          <CardHeader className="flex-shrink-0">
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-600" />
                Chat de Amor - Elvis & Francesca
              </CardTitle>
              <div className="flex gap-2">
                <Button
                  variant={currentUser === "elvis" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleUserSwitch("elvis")}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <User className="h-4 w-4 mr-1" />
                  Elvis
                </Button>
                <Button
                  variant={currentUser === "francesca" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleUserSwitch("francesca")}
                  className="bg-pink-600 hover:bg-pink-700"
                >
                  <User className="h-4 w-4 mr-1" />
                  Francesca
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {messages.map(renderMessage)}
              <div ref={messagesEndRef} />
            </div>

            {/* Stickers Panel */}
            {showStickers && (
              <div className="border-t p-4 bg-gray-50">
                <div className="grid grid-cols-8 gap-2">
                  {STICKERS.map((sticker, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSendSticker(sticker)}
                      className="text-2xl p-2 h-auto hover:bg-rose-100"
                    >
                      {sticker}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="border-t p-4 bg-white">
              <form onSubmit={handleSendText} className="flex gap-2">
                <div className="flex gap-1">
                  <Button type="button" variant="outline" size="sm" onClick={() => setShowStickers(!showStickers)}>
                    <Smile className="h-4 w-4" />
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                  >
                    {isUploading ? <Upload className="h-4 w-4 animate-spin" /> : <ImageIcon className="h-4 w-4" />}
                  </Button>

                  <Button type="button" variant="outline" size="sm" onClick={handleSendLocation}>
                    <MapPin className="h-4 w-4" />
                  </Button>
                </div>

                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Escribe un mensaje de amor..."
                  className="flex-1"
                />

                <Button type="submit" disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
