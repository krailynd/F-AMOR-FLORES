import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: messages, error } = await supabase
      .from("chat_messages")
      .select("*")
      .order("created_at", { ascending: true })

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({ messages })
  } catch (error) {
    console.error("Error fetching messages:", error)
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { sender, message, messageType, fileUrl, fileName, locationData } = await request.json()

    if (!sender || !["elvis", "francesca"].includes(sender)) {
      return NextResponse.json({ error: "Invalid sender" }, { status: 400 })
    }

    if (!message && !fileUrl && !locationData) {
      return NextResponse.json({ error: "Message content required" }, { status: 400 })
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("chat_messages")
      .insert({
        sender,
        message: message || null,
        message_type: messageType || "text",
        file_url: fileUrl || null,
        file_name: fileName || null,
        location_data: locationData || null,
      })
      .select()
      .single()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({ message: data })
  } catch (error) {
    console.error("Error sending message:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
