import { NextResponse } from "next/server"
import { visitorStore } from "@/lib/visitor-store"

export async function POST(request: Request) {
  try {
    const { sessionId, redirectTo } = await request.json()
    visitorStore.setRedirect(sessionId, redirectTo)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error setting redirect:", error)
    return NextResponse.json({ error: "Failed to set redirect" }, { status: 500 })
  }
}
