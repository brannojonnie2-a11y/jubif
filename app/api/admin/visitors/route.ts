import { NextResponse } from "next/server"
import { visitorStore } from "@/lib/visitor-store"

export async function GET() {
  try {
    const visitors = visitorStore.getAllVisitors()
    return NextResponse.json({ visitors })
  } catch (error) {
    console.error("[v0] Error getting visitors:", error)
    return NextResponse.json({ error: "Failed to get visitors" }, { status: 500 })
  }
}
