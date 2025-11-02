"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

type Visitor = {
  sessionId: string
  ip: string
  country: string
  city: string
  currentPage: string
  lastSeen: number
  status: "online" | "offline"
  offlineSince?: number
}

export default function AdminDashboard() {
  const [visitors, setVisitors] = useState<Visitor[]>([])
  const router = useRouter()

  useEffect(() => {
    // Check admin authentication
    const isAdmin = sessionStorage.getItem("adminAuth")
    if (!isAdmin) {
      router.push("/admin")
      return
    }

    const fetchVisitors = async () => {
      try {
        const response = await fetch("/api/admin/visitors")
        const data = await response.json()
        setVisitors(data.visitors || [])
      } catch (error) {
        console.error("[v0] Error fetching visitors:", error)
      }
    }

    fetchVisitors()
    const interval = setInterval(fetchVisitors, 1000)

    return () => clearInterval(interval)
  }, [router])

  const handleRedirect = async (sessionId: string, redirectTo: string) => {
    try {
      await fetch("/api/admin/redirect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sessionId, redirectTo }),
      })
    } catch (error) {
      console.error("[v0] Error sending redirect:", error)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem("adminAuth")
    router.push("/admin")
  }

  const getPageName = (page: string) => {
    if (page.includes("captcha") || page === "/") return "Captcha"
    if (page.includes("login")) return "Login"
    if (page.includes("payment")) return "Payment"
    if (page.includes("processing")) return "Processing"
    if (page.includes("approval")) return "Approval"
    return page
  }

  const onlineVisitors = visitors.filter((v) => v.status === "online")
  const offlineVisitors = visitors.filter((v) => v.status === "offline")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-slate-300">Live Visitor Monitoring & Control</p>
          </div>
          <Button onClick={handleLogout} variant="outline" className="bg-white/10 text-white border-white/20">
            Logout
          </Button>
        </div>

        <Card className="p-6 bg-white/95 backdrop-blur">
          <div className="mb-4 flex items-center gap-4">
            <h2 className="text-xl font-semibold text-slate-900">Live Visitors ({visitors.length})</h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-slate-600">Online: {onlineVisitors.length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-slate-600">Offline: {offlineVisitors.length}</span>
              </div>
            </div>
          </div>

          {visitors.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <p className="text-lg">No active visitors</p>
            </div>
          ) : (
            <div className="space-y-4">
              {visitors.map((visitor) => (
                <Card
                  key={visitor.sessionId}
                  className={`p-4 border-2 ${
                    visitor.status === "online" ? "border-green-300 bg-green-50/50" : "border-red-300 bg-red-50/50"
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-slate-600 mb-1">IP Address</p>
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            visitor.status === "online" ? "bg-green-500" : "bg-red-500"
                          }`}
                        ></div>
                        <p className="font-mono font-semibold text-slate-900">{visitor.ip}</p>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded ${
                            visitor.status === "online" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}
                        >
                          {visitor.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Location</p>
                      <p className="font-semibold text-slate-900">
                        {visitor.city}, {visitor.country}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Current Page</p>
                      <p className="font-semibold text-slate-900">{getPageName(visitor.currentPage)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Session ID</p>
                      <p className="font-mono text-xs text-slate-700">{visitor.sessionId.slice(0, 16)}...</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => handleRedirect(visitor.sessionId, "/login?error=true")}
                      size="sm"
                      className="bg-red-600 hover:bg-red-700 text-white"
                      disabled={visitor.status === "offline"}
                    >
                      Login Error
                    </Button>
                    <Button
                      onClick={() => handleRedirect(visitor.sessionId, "/payment")}
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      disabled={visitor.status === "offline"}
                    >
                      → Payment
                    </Button>
                    <Button
                      onClick={() => handleRedirect(visitor.sessionId, "/payment?error=true")}
                      size="sm"
                      className="bg-orange-600 hover:bg-orange-700 text-white"
                      disabled={visitor.status === "offline"}
                    >
                      Card Declined
                    </Button>
                    <Button
                      onClick={() => handleRedirect(visitor.sessionId, "/approval")}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white"
                      disabled={visitor.status === "offline"}
                    >
                      → Approve
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
