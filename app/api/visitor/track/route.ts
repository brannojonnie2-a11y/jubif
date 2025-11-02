import { NextResponse } from "next/server"
import { visitorStore } from "@/lib/visitor-store"

export async function POST(request: Request) {
  try {
    const { sessionId, currentPage, ip, country, city } = await request.json()

    visitorStore.addVisitor({
      sessionId,
      ip,
      country,
      city,
      currentPage,
      lastSeen: Date.now(),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error tracking visitor:", error)
    return NextResponse.json({ error: "Failed to track visitor" }, { status: 500 })
  }
}
