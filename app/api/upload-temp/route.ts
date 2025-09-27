import { put } from "@vercel/blob"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const uploadedBy = formData.get("uploadedBy") as string
    const description = formData.get("description") as string

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    if (!uploadedBy || !["elvis", "francesca"].includes(uploadedBy)) {
      return NextResponse.json({ error: "Invalid user" }, { status: 400 })
    }

    // Upload to Vercel Blob
    const blob = await put(file.name, file, {
      access: "public",
    })

    const galleryItem = {
      id: Date.now().toString(),
      filename: file.name,
      original_name: file.name,
      file_type: file.type,
      file_size: file.size,
      blob_url: blob.url,
      uploaded_by: uploadedBy,
      description: description || null,
      created_at: new Date().toISOString(),
      gallery_comments: [],
    }

    return NextResponse.json(galleryItem)
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
