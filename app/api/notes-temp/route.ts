import { NextResponse } from "next/server"

export async function GET() {
  try {
    return NextResponse.json({ notes: [] })
  } catch (error) {
    console.error("Error fetching notes:", error)
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 })
  }
}

export async function POST() {
  try {
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error creating note:", error)
    return NextResponse.json({ error: "Failed to create note" }, { status: 500 })
  }
}
