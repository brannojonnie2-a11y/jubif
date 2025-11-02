"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { VisitorTracker } from "@/components/visitor-tracker"

export default function ProcessingPage() {
  const [shouldRedirect, setShouldRedirect] = useState(false)
  const [redirectUrl, setRedirectUrl] = useState("")

  useEffect(() => {
    const checkRedirect = async () => {
      try {
        const response = await fetch("/api/visitor/check-redirect")
        const data = await response.json()

        if (data.shouldRedirect && data.redirectTo) {
          setShouldRedirect(true)
          setRedirectUrl(data.redirectTo)
        }
      } catch (error) {
        console.error("[v0] Error checking redirect:", error)
      }
    }

    const interval = setInterval(checkRedirect, 500)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (shouldRedirect && redirectUrl) {
      window.location.href = redirectUrl
    }
  }, [shouldRedirect, redirectUrl])

  return (
    <>
      <VisitorTracker />
      <div className="min-h-screen bg-[#f5f3f0] relative overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#e8e5e0] transform rotate-12 translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#ebe8e3] transform -rotate-12 -translate-x-1/4 translate-y-1/4" />
        </div>

        {/* Processing container */}
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-md p-8 shadow-lg">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <Image src="/images/jubii-logo.png" alt="jubii" width={120} height={40} className="object-contain" />
            </div>

            {/* Loading spinner */}
            <div className="flex justify-center mb-8">
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-8 border-gray-200 rounded-full" />
                <div className="absolute inset-0 border-8 border-[#4a9b8e] border-t-transparent rounded-full animate-spin" />
              </div>
            </div>

            {/* Links */}
            <div className="mt-6 text-center text-sm">
              <div className="flex items-center justify-center gap-1 text-[#4a9b8e]">
                <span>•</span>
                <a href="#" className="hover:underline">
                  Hjem
                </a>
                <span>•</span>
                <a href="#" className="hover:underline">
                  Support
                </a>
                <span>•</span>
                <a href="#" className="hover:underline">
                  Status
                </a>
              </div>
              <div className="flex items-center justify-center gap-1 mt-2 text-[#4a9b8e]">
                <span>•</span>
                <a href="#" className="hover:underline">
                  Ny konto
                </a>
                <span>•</span>
                <a href="#" className="hover:underline">
                  Genaktiver konto
                </a>
              </div>
              <div className="mt-2 text-[#4a9b8e]">
                <span>•</span>
                <a href="#" className="hover:underline">
                  Glemt adgangskode
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}
