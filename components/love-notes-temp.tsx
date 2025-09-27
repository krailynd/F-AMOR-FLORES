"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { getCurrentUser, setCurrentUser } from "@/lib/auth"
import { Plus, Heart, Edit, Trash2, User, Calendar, ImageIcon, Users } from "lucide-react"

interface LoveNote {
  id: string
  author: string
  title: string
  content: string
  image_url: string | null
  created_at: string
  updated_at: string
}

// Notas de ejemplo almacenadas localmente
const getStoredNotes = (): LoveNote[] => {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem("love_notes")
  if (stored) {
    return JSON.parse(stored)
  }
  return [
    {
      id: "1",
      author: "elvis",
      title: "Para mi hermosa Mora Luna",
      content:
        "Cada día que pasa me enamoro más de ti. Tu sonrisa ilumina mi mundo y tu amor me da fuerzas para seguir adelante. Eres mi princesa, mi todo. 💕",
      image_url: null,
      created_at: new Date(Date.now() - 86400000).toISOString(),
      updated_at: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "2",
      author: "francesca",
      title: "Mi amor eterno",
      content:
        "Elvis, mi vida, no hay palabras suficientes para expresar lo que siento por ti. Eres mi refugio, mi hogar, mi felicidad. Te amo más allá de las estrellas. 🌟",
      image_url: null,
      created_at: new Date(Date.now() - 43200000).toISOString(),
      updated_at: new Date(Date.now() - 43200000).toISOString(),
    },
  ]
}

const saveNotes = (notes: LoveNote[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("love_notes", JSON.stringify(notes))
  }
}

export function LoveNotesTemp() {
  const [notes, setNotes] = useState<LoveNote[]>([])
  const [currentUser, setCurrentUserState] = useState<"elvis" | "francesca">("elvis")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<LoveNote | null>(null)

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    imageUrl: "",
  })

  useEffect(() => {
    const user = getCurrentUser() as "elvis" | "francesca"
    setCurrentUserState(user)
    setNotes(getStoredNotes())
  }, [])

  const handleUserSwitch = (user: "elvis" | "francesca") => {
    setCurrentUser(user)
    setCurrentUserState(user)
  }

  const resetForm = () => {
    setFormData({ title: "", content: "", imageUrl: "" })
    setEditingNote(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.content.trim()) return

    const now = new Date().toISOString()

    if (editingNote) {
      // Editar nota existente
      const updatedNotes = notes.map((note) =>
        note.id === editingNote.id
          ? {
              ...note,
              title: formData.title.trim(),
              content: formData.content.trim(),
              image_url: formData.imageUrl || null,
              updated_at: now,
            }
          : note,
      )
      setNotes(updatedNotes)
      saveNotes(updatedNotes)
    } else {
      // Crear nueva nota
      const newNote: LoveNote = {
        id: Date.now().toString(),
        author: currentUser,
        title: formData.title.trim(),
        content: formData.content.trim(),
        image_url: formData.imageUrl || null,
        created_at: now,
        updated_at: now,
      }
      const updatedNotes = [newNote, ...notes]
      setNotes(updatedNotes)
      saveNotes(updatedNotes)
    }

    resetForm()
    setIsCreateDialogOpen(false)
  }

  const handleEdit = (note: LoveNote) => {
    setEditingNote(note)
    setFormData({
      title: note.title,
      content: note.content,
      imageUrl: note.image_url || "",
    })
    setIsCreateDialogOpen(true)
  }

  const handleDelete = async (noteId: string) => {
    if (!confirm("¿Estás seguro de que quieres eliminar esta nota?")) return

    const updatedNotes = notes.filter((note) => note.id !== noteId)
    setNotes(updatedNotes)
    saveNotes(updatedNotes)
  }

  const handleDialogClose = () => {
    setIsCreateDialogOpen(false)
    resetForm()
  }

  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-purple-800">Notas de Amor</h1>
            <p className="text-purple-600">Mensajes especiales entre Elvis y Francesca</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-white/20 text-purple-700">
                <Users className="h-3 w-3 mr-1" />
                Como: {currentUser === "elvis" ? "Elvis" : "Francesca"}
              </Badge>
              <Button
                variant={currentUser === "elvis" ? "default" : "outline"}
                onClick={() => handleUserSwitch("elvis")}
                className="bg-blue-600 hover:bg-blue-700"
                size="sm"
              >
                <User className="h-4 w-4 mr-2" />
                Elvis
              </Button>
              <Button
                variant={currentUser === "francesca" ? "default" : "outline"}
                onClick={() => handleUserSwitch("francesca")}
                className="bg-pink-600 hover:bg-pink-700"
                size="sm"
              >
                <User className="h-4 w-4 mr-2" />
                Francesca
              </Button>
            </div>

            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700 shadow-lg">
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Nota
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-purple-800">
                    {editingNote ? "Editar Nota" : "Crear Nueva Nota"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="title" className="text-purple-700">
                      Título
                    </Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                      placeholder="Título de tu nota de amor..."
                      className="border-purple-200 focus:border-purple-400"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="content" className="text-purple-700">
                      Contenido
                    </Label>
                    <Textarea
                      id="content"
                      value={formData.content}
                      onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                      placeholder="Escribe tu mensaje de amor aquí..."
                      rows={6}
                      className="border-purple-200 focus:border-purple-400"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="imageUrl" className="text-purple-700">
                      URL de Imagen (opcional)
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="imageUrl"
                        type="url"
                        value={formData.imageUrl}
                        onChange={handleImageUrlChange}
                        placeholder="https://ejemplo.com/imagen.jpg"
                        className="border-purple-200 focus:border-purple-400"
                      />
                      <Button type="button" variant="outline" size="icon" title="Próximamente: Subir imagen">
                        <ImageIcon className="h-4 w-4" />
                      </Button>
                    </div>
                    {formData.imageUrl && (
                      <div className="mt-2">
                        <img
                          src={formData.imageUrl || "/placeholder.svg?height=128&width=128"}
                          alt="Preview"
                          className="w-32 h-32 object-cover rounded border"
                          onError={(e) => {
                            e.currentTarget.src = "/generic-unavailable-image.png"
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={handleDialogClose}>
                      Cancelar
                    </Button>
                    <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                      {editingNote ? "Actualizar" : "Crear"} Nota
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <Card
              key={note.id}
              className="overflow-hidden hover:shadow-lg transition-all duration-200 hover:scale-105 bg-white/80 backdrop-blur-sm border-0 shadow-xl"
            >
              {note.image_url && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={note.image_url || "/placeholder.svg?height=192&width=384"}
                    alt={note.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/generic-unavailable-image.png"
                    }}
                  />
                </div>
              )}

              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg line-clamp-2 text-gray-800">{note.title}</CardTitle>
                  {note.author === currentUser && (
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(note)}
                        className="hover:bg-purple-100"
                      >
                        <Edit className="h-4 w-4 text-purple-600" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(note.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <Badge
                    variant={note.author === "elvis" ? "default" : "secondary"}
                    className={note.author === "elvis" ? "bg-blue-500" : "bg-pink-500"}
                  >
                    {note.author === "elvis" ? "Elvis" : "Francesca"}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    {new Date(note.created_at).toLocaleDateString()}
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-gray-700 line-clamp-4">{note.content}</p>
                {note.updated_at !== note.created_at && (
                  <p className="text-xs text-gray-500 mt-2">
                    Editado: {new Date(note.updated_at).toLocaleDateString()}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {notes.length === 0 && (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 text-purple-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-purple-700 mb-2">Aún no hay notas de amor</h3>
            <p className="text-purple-600">Crea la primera nota para comenzar a compartir mensajes especiales</p>
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">💝 Versión temporal - Las notas se guardan localmente</p>
          <p className="text-xs text-gray-500 mt-1">
            Una vez que se ejecuten los scripts de la base de datos, tendrás sincronización completa
          </p>
        </div>
      </div>
    </div>
  )
}
