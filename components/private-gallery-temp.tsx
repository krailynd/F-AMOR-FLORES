"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getCurrentUser, setCurrentUser, clearGalleryAuth } from "@/lib/auth"
import { Upload, Heart, MessageCircle, User, LogOut, Play } from "lucide-react"

interface GalleryItem {
  id: string
  filename: string
  original_name: string
  file_type: string
  file_size: number
  blob_url: string
  uploaded_by: string
  description: string | null
  created_at: string
  gallery_comments: Array<{
    id: string
    author: string
    comment: string
    created_at: string
  }>
}

export function PrivateGalleryTemp() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [currentUser, setCurrentUserState] = useState<"elvis" | "francesca">("elvis")
  const [isUploading, setIsUploading] = useState(false)
  const [newComment, setNewComment] = useState<{ [key: string]: string }>({})
  const [playingVideo, setPlayingVideo] = useState<string | null>(null)

  useEffect(() => {
    const user = getCurrentUser() as "elvis" | "francesca"
    setCurrentUserState(user)
    loadGalleryFromStorage()
  }, [])

  const loadGalleryFromStorage = () => {
    try {
      const stored = localStorage.getItem("gallery-items")
      if (stored) {
        setItems(JSON.parse(stored))
      }
    } catch (error) {
      console.error("Error loading gallery from storage:", error)
    }
  }

  const saveGalleryToStorage = (newItems: GalleryItem[]) => {
    try {
      localStorage.setItem("gallery-items", JSON.stringify(newItems))
      setItems(newItems)
    } catch (error) {
      console.error("Error saving gallery to storage:", error)
    }
  }

  const handleUserSwitch = (user: "elvis" | "francesca") => {
    setCurrentUser(user)
    setCurrentUserState(user)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append("file", file)
    formData.append("uploadedBy", currentUser)
    formData.append("description", "")

    try {
      const response = await fetch("/api/upload-temp", {
        method: "POST",
        body: formData,
      })

      if (response.ok) {
        const newItem = await response.json()
        const updatedItems = [newItem, ...items]
        saveGalleryToStorage(updatedItems)
      }
    } catch (error) {
      console.error("Upload error:", error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleAddComment = (itemId: string) => {
    const comment = newComment[itemId]
    if (!comment?.trim()) return

    const updatedItems = items.map((item) => {
      if (item.id === itemId) {
        const newCommentObj = {
          id: Date.now().toString(),
          author: currentUser,
          comment: comment.trim(),
          created_at: new Date().toISOString(),
        }
        return {
          ...item,
          gallery_comments: [...item.gallery_comments, newCommentObj],
        }
      }
      return item
    })

    saveGalleryToStorage(updatedItems)
    setNewComment({ ...newComment, [itemId]: "" })
  }

  const handleLogout = () => {
    clearGalleryAuth()
    window.location.reload()
  }

  const renderMediaItem = (item: GalleryItem) => {
    if (item.file_type.startsWith("image/")) {
      return (
        <img
          src={item.blob_url || "/placeholder.svg"}
          alt={item.description || item.filename}
          className="w-full h-64 object-cover rounded-lg"
        />
      )
    } else if (item.file_type.startsWith("video/")) {
      return (
        <div className="relative">
          <video
            src={item.blob_url}
            className="w-full h-64 object-cover rounded-lg"
            controls={playingVideo === item.id}
            onClick={() => setPlayingVideo(playingVideo === item.id ? null : item.id)}
          />
          {playingVideo !== item.id && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-lg cursor-pointer">
              <Play className="h-12 w-12 text-white" />
            </div>
          )}
        </div>
      )
    } else {
      return (
        <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Archivo: {item.filename}</p>
        </div>
      )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-rose-800">Nuestra Galería Privada</h1>
            <p className="text-rose-600">Momentos especiales de Elvis y Francesca</p>
            <p className="text-sm text-rose-500 mt-1">
              ⚠️ Modo temporal - Los datos se guardan localmente hasta que se configure la base de datos
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <Button
                variant={currentUser === "elvis" ? "default" : "outline"}
                onClick={() => handleUserSwitch("elvis")}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <User className="h-4 w-4 mr-2" />
                Elvis
              </Button>
              <Button
                variant={currentUser === "francesca" ? "default" : "outline"}
                onClick={() => handleUserSwitch("francesca")}
                className="bg-pink-600 hover:bg-pink-700"
              >
                <User className="h-4 w-4 mr-2" />
                Francesca
              </Button>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Salir
            </Button>
          </div>
        </div>

        {/* Upload Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Subir Archivo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Input
                type="file"
                accept="image/*,video/*,.gif"
                onChange={handleFileUpload}
                disabled={isUploading}
                className="flex-1"
              />
              <Badge variant="secondary">Subiendo como: {currentUser === "elvis" ? "Elvis" : "Francesca"}</Badge>
            </div>
            {isUploading && <p className="text-sm text-gray-600 mt-2">Subiendo archivo...</p>}
          </CardContent>
        </Card>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <CardContent className="p-0">
                {renderMediaItem(item)}
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <Badge variant={item.uploaded_by === "elvis" ? "default" : "secondary"}>
                      {item.uploaded_by === "elvis" ? "Elvis" : "Francesca"}
                    </Badge>
                    <span className="text-xs text-gray-500">{new Date(item.created_at).toLocaleDateString()}</span>
                  </div>

                  {item.description && <p className="text-sm text-gray-700 mb-3">{item.description}</p>}

                  {/* Comments */}
                  <div className="space-y-2">
                    {item.gallery_comments.map((comment) => (
                      <div key={comment.id} className="bg-gray-50 p-2 rounded text-sm">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-rose-600">
                            {comment.author === "elvis" ? "Elvis" : "Francesca"}
                          </span>
                          <span className="text-xs text-gray-500">
                            {new Date(comment.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p>{comment.comment}</p>
                      </div>
                    ))}
                  </div>

                  {/* Add Comment */}
                  <div className="mt-3 flex gap-2">
                    <Input
                      placeholder="Agregar comentario..."
                      value={newComment[item.id] || ""}
                      onChange={(e) => setNewComment({ ...newComment, [item.id]: e.target.value })}
                      className="flex-1 text-sm"
                    />
                    <Button size="sm" onClick={() => handleAddComment(item.id)} disabled={!newComment[item.id]?.trim()}>
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 text-rose-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-rose-700 mb-2">Aún no hay recuerdos aquí</h3>
            <p className="text-rose-600">
              Sube la primera foto o video para comenzar vuestra galería de momentos especiales
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
