import { put } from "@vercel/blob"
import { createClient } from "@/lib/supabase/server"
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

    // Save to database
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("gallery_items")
      .insert({
        filename: file.name,
        original_name: file.name,
        file_type: file.type,
        file_size: file.size,
        blob_url: blob.url,
        uploaded_by: uploadedBy,
        description: description || null,
      })
      .select()
      .single()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({
      id: data.id,
      url: blob.url,
      filename: file.name,
      size: file.size,
      type: file.type,
      uploadedBy,
      description,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
