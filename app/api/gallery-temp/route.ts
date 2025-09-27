import { NextResponse } from "next/server"

export async function GET() {
  try {
    return NextResponse.json({ items: [] })
  } catch (error) {
    console.error("Error fetching gallery:", error)
    return NextResponse.json({ error: "Failed to fetch gallery" }, { status: 500 })
  }
}
