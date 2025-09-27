import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { galleryItemId, author, comment } = await request.json()

    if (!galleryItemId || !author || !comment) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (!["elvis", "francesca"].includes(author)) {
      return NextResponse.json({ error: "Invalid author" }, { status: 400 })
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("gallery_comments")
      .insert({
        gallery_item_id: galleryItemId,
        author,
        comment,
      })
      .select()
      .single()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({ comment: data })
  } catch (error) {
    console.error("Error adding comment:", error)
    return NextResponse.json({ error: "Failed to add comment" }, { status: 500 })
  }
}
