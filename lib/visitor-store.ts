// In-memory store for tracking live visitors
type Visitor = {
  sessionId: string
  ip: string
  country: string
  city: string
  currentPage: string
  lastSeen: number
  status: "online" | "offline"
  offlineSince?: number
  redirectTo?: string
}

class VisitorStore {
  private visitors: Map<string, Visitor> = new Map()
  private readonly ACTIVITY_TIMEOUT = 10000 // 10 seconds - mark as offline
  private readonly REMOVAL_TIMEOUT = 60000 // 60 seconds - remove offline visitors

  addVisitor(visitor: Omit<Visitor, "status">) {
    this.visitors.set(visitor.sessionId, { ...visitor, status: "online" })
    this.updateStatuses()
  }

  updateVisitor(sessionId: string, updates: Partial<Visitor>) {
    const visitor = this.visitors.get(sessionId)
    if (visitor) {
      this.visitors.set(sessionId, {
        ...visitor,
        ...updates,
        lastSeen: Date.now(),
        status: "online",
        offlineSince: undefined,
      })
    }
  }

  getVisitor(sessionId: string): Visitor | undefined {
    return this.visitors.get(sessionId)
  }

  getAllVisitors(): Visitor[] {
    this.updateStatuses()
    return Array.from(this.visitors.values())
  }

  setRedirect(sessionId: string, redirectTo: string) {
    const visitor = this.visitors.get(sessionId)
    if (visitor) {
      this.visitors.set(sessionId, { ...visitor, redirectTo })
    }
  }

  clearRedirect(sessionId: string) {
    const visitor = this.visitors.get(sessionId)
    if (visitor) {
      const { redirectTo, ...rest } = visitor
      this.visitors.set(sessionId, rest)
    }
  }

  private updateStatuses() {
    const now = Date.now()

    for (const [sessionId, visitor] of this.visitors.entries()) {
      const timeSinceLastSeen = now - visitor.lastSeen

      // Mark as offline if no activity for ACTIVITY_TIMEOUT
      if (timeSinceLastSeen > this.ACTIVITY_TIMEOUT && visitor.status === "online") {
        this.visitors.set(sessionId, {
          ...visitor,
          status: "offline",
          offlineSince: now,
        })
      }

      // Remove if offline for more than REMOVAL_TIMEOUT
      if (visitor.status === "offline" && visitor.offlineSince) {
        const timeSinceOffline = now - visitor.offlineSince
        if (timeSinceOffline > this.REMOVAL_TIMEOUT) {
          this.visitors.delete(sessionId)
        }
      }
    }
  }
}

export const visitorStore = new VisitorStore()
