import { NextResponse } from "next/server"
import { visitorStore } from "@/lib/visitor-store"

export async function POST(request: Request) {
  try {
    const { sessionId } = await request.json()
    const visitor = visitorStore.getVisitor(sessionId)

    if (visitor?.redirectTo) {
      const redirectTo = visitor.redirectTo
      visitorStore.clearRedirect(sessionId)
      return NextResponse.json({ redirectTo })
    }

    return NextResponse.json({ redirectTo: null })
  } catch (error) {
    console.error("[v0] Error checking redirect:", error)
    return NextResponse.json({ error: "Failed to check redirect" }, { status: 500 })
  }
}
