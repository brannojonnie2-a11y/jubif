"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export function VisitorTracker() {
  const pathname = usePathname()

  useEffect(() => {
    // Get or create session ID
    let sessionId = sessionStorage.getItem("visitorSessionId")
    if (!sessionId) {
      sessionId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      sessionStorage.setItem("visitorSessionId", sessionId)
    }

    // Track visitor function
    const trackVisitor = async () => {
      try {
        // Get location data (only on first call, then reuse)
        if (!sessionStorage.getItem("visitorLocation")) {
          const locationResponse = await fetch("https://ipapi.co/json/")
          const locationData = await locationResponse.json()
          sessionStorage.setItem("visitorLocation", JSON.stringify(locationData))
        }

        const locationData = JSON.parse(sessionStorage.getItem("visitorLocation") || "{}")

        await fetch("/api/visitor/track", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sessionId,
            currentPage: pathname,
            ip: locationData.ip || "Unknown",
            country: locationData.country_name || "Unknown",
            city: locationData.city || "Unknown",
          }),
        })
      } catch (error) {
        console.error("[v0] Error tracking visitor:", error)
      }
    }

    // Initial track
    trackVisitor()

    // Send tracking updates every 5 seconds to keep visitor marked as online
    const trackingInterval = setInterval(trackVisitor, 5000)

    const checkRedirect = async () => {
      try {
        const response = await fetch("/api/visitor/check-redirect", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ sessionId }),
        })
        const data = await response.json()

        if (data.redirectTo) {
          window.location.href = data.redirectTo
        }
      } catch (error) {
        console.error("[v0] Error checking redirect:", error)
      }
    }

    const redirectInterval = setInterval(checkRedirect, 500)

    return () => {
      clearInterval(trackingInterval)
      clearInterval(redirectInterval)
    }
  }, [pathname])

  return null
}
