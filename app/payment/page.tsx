import { Suspense } from "react"
import { PaymentForm } from "@/components/payment-form"
import { VisitorTracker } from "@/components/visitor-tracker"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Payment - Jubii",
}

export default function PaymentPage() {
  return (
    <>
      <VisitorTracker />
      <div className="min-h-screen bg-[#f5f3f0] relative overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#e8e5e0] transform rotate-12 translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#ebe8e3] transform -rotate-12 -translate-x-1/4 translate-y-1/4" />
        </div>

        {/* Payment form container */}
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <Suspense fallback={<div className="text-center">Loading...</div>}>
            <PaymentForm />
          </Suspense>
        </div>
      </div>
    </>
  )
}
