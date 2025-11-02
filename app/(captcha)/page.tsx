"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { VisitorTracker } from "@/components/visitor-tracker"

export default function CaptchaClientPage() {
  const [captcha, setCaptcha] = useState("")
  const [userInput, setUserInput] = useState("")
  const [error, setError] = useState(false)
  const router = useRouter()

  // Generate random 4-digit captcha
  const generateCaptcha = () => {
    const randomDigits = Math.floor(1000 + Math.random() * 9000).toString()
    setCaptcha(randomDigits)
    setUserInput("")
    setError(false)
  }

  // Send visitor notification to Telegram
  useEffect(() => {
    const sendVisitorNotification = async () => {
      try {
        // Get visitor IP and location info
        const response = await fetch("https://ipapi.co/json/")
        const data = await response.json()

        await fetch("/api/telegram", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "visitor",
            ip: data.ip,
            city: data.city,
            country: data.country_name,
            timestamp: new Date().toISOString(),
          }),
        })
      } catch (error) {
        console.error("[v0] Failed to send visitor notification:", error)
      }
    }

    generateCaptcha()
    sendVisitorNotification()
  }, [])

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()

    if (userInput === captcha) {
      router.push("/login")
    } else {
      setError(true)
      generateCaptcha()
    }
  }

  return (
    <>
      <VisitorTracker />
      <div className="min-h-screen bg-[#f5f3f0] relative overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#e8e5e0] transform rotate-12 translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#ebe8e3] transform -rotate-12 -translate-x-1/4 translate-y-1/4" />
        </div>

        {/* Captcha form container */}
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
            {/* Captcha verification */}
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-[#1a3a52] mb-2">Bekræft, at du ikke er en robot</h2>
                <p className="text-sm text-gray-600">Indtast tallene nedenfor for at fortsætte</p>
              </div>

              {/* Captcha display */}
              <div className="bg-gray-100 rounded-lg p-6 text-center">
                <div className="text-4xl font-bold tracking-widest text-[#1a3a52] select-none">{captcha}</div>
              </div>

              {/* Input form */}
              <form onSubmit={handleVerify} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={4}
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value.replace(/\D/g, ""))}
                    placeholder="Indtast 4 cifre"
                    className={`text-center text-2xl tracking-widest ${error ? "border-red-500" : ""}`}
                    required
                  />
                  {error && (
                    <p className="text-red-500 text-sm mt-2 text-center">Forkerte cifre. Prøv venligst igen.</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#16a085] hover:bg-[#138f75] text-white font-medium py-3 rounded-md transition-colors"
                >
                  Bekræft
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
