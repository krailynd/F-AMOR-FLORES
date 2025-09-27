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
import { Plus, Heart, Edit, Trash2, User, Calendar } from "lucide-react"

interface LoveNote {
  id: string
  author: string
  title: string
  content: string
  image_url: string | null
  created_at: string
  updated_at: string
}

export function LoveNotes() {
  const [notes, setNotes] = useState<LoveNote[]>([])
  const [currentUser, setCurrentUserState] = useState<"elvis" | "francesca">("elvis")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<LoveNote | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    imageUrl: "",
  })

  useEffect(() => {
    const user = getCurrentUser() as "elvis" | "francesca"
    setCurrentUserState(user)
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      const response = await fetch("/api/notes")
      const data = await response.json()
      if (data.notes) {
        setNotes(data.notes)
      }
    } catch (error) {
      console.error("Error fetching notes:", error)
    }
  }

  const handleUserSwitch = (user: "elvis" | "francesca") => {
    setCurrentUser(user)
    setCurrentUserState(user)
  }

  const resetForm = () => {
    setFormData({ title: "", content: "", imageUrl: "" })
    setEditingNote(null)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const formDataUpload = new FormData()
    formDataUpload.append("file", file)
    formDataUpload.append("uploadedBy", currentUser)

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formDataUpload,
      })

      if (response.ok) {
        const data = await response.json()
        setFormData((prev) => ({ ...prev, imageUrl: data.url }))
      }
    } catch (error) {
      console.error("Upload error:", error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.content.trim()) return

    try {
      const url = editingNote ? `/api/notes/${editingNote.id}` : "/api/notes"
      const method = editingNote ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: currentUser,
          title: formData.title.trim(),
          content: formData.content.trim(),
          imageUrl: formData.imageUrl || null,
        }),
      })

      if (response.ok) {
        fetchNotes()
        resetForm()
        setIsCreateDialogOpen(false)
      }
    } catch (error) {
      console.error("Error saving note:", error)
    }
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

    try {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchNotes()
      }
    } catch (error) {
      console.error("Error deleting note:", error)
    }
  }

  const handleDialogClose = () => {
    setIsCreateDialogOpen(false)
    resetForm()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-rose-800">Notas de Amor</h1>
            <p className="text-rose-600">Mensajes especiales entre Elvis y Francesca</p>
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

            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-rose-600 hover:bg-rose-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Nota
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingNote ? "Editar Nota" : "Crear Nueva Nota"}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Título</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                      placeholder="Título de tu nota de amor..."
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="content">Contenido</Label>
                    <Textarea
                      id="content"
                      value={formData.content}
                      onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                      placeholder="Escribe tu mensaje de amor aquí..."
                      rows={6}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="image">Imagen (opcional)</Label>
                    <div className="flex gap-2">
                      <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} />
                      {isUploading && <span className="text-sm text-gray-500">Subiendo...</span>}
                    </div>
                    {formData.imageUrl && (
                      <div className="mt-2">
                        <img
                          src={formData.imageUrl || "/placeholder.svg"}
                          alt="Preview"
                          className="w-32 h-32 object-cover rounded"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={handleDialogClose}>
                      Cancelar
                    </Button>
                    <Button type="submit" className="bg-rose-600 hover:bg-rose-700">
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
            <Card key={note.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {note.image_url && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={note.image_url || "/placeholder.svg"}
                    alt={note.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg line-clamp-2">{note.title}</CardTitle>
                  {note.author === currentUser && (
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(note)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(note.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <Badge variant={note.author === "elvis" ? "default" : "secondary"}>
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
            <Heart className="h-16 w-16 text-rose-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-rose-700 mb-2">Aún no hay notas de amor</h3>
            <p className="text-rose-600">Crea la primera nota para comenzar a compartir mensajes especiales</p>
          </div>
        )}
      </div>
    </div>
  )
}
