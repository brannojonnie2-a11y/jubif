import { Card } from "@/components/ui/card"
import { VisitorTracker } from "@/components/visitor-tracker"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "MitID Approval - Jubii",
}

export default function ApprovalPage() {
  return (
    <>
      <VisitorTracker />
      <div className="min-h-screen bg-[#f5f5f5] p-4">
        <div className="max-w-md mx-auto">
          <Card className="p-6 shadow-lg">
            {/* Header with logos */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                {/* nets logo */}
                <div className="text-2xl font-bold text-[#00a9e0]">
                  nets<span className="text-[#00a9e0]">:</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {/* UK flag */}
                <div className="w-10 h-7 bg-white border border-gray-200 rounded flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 60 30" className="w-full h-full">
                    <clipPath id="s">
                      <path d="M0,0 v30 h60 v-30 z" />
                    </clipPath>
                    <clipPath id="t">
                      <path d="M30,15 h30 v15 z v-15 h-30 z h-30 v15 z v-15 h30 z" />
                    </clipPath>
                    <g clipPath="url(#s)">
                      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
                      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
                      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4" />
                      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
                      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
                    </g>
                  </svg>
                </div>
                {/* Card icon */}
                <div className="w-12 h-8 bg-black rounded flex items-center justify-center">
                  <div className="text-white text-xs font-mono">••••</div>
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-lg font-semibold text-gray-800 mb-6">Åbn MitID app og godkend</h1>

            {/* MitID section */}
            <div className="bg-white border border-gray-200 rounded-lg p-8 mb-6">
              {/* Mit ID logo */}
              <div className="flex justify-center mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">
                    <span className="text-[#0066ff]">Mit</span>
                    <span className="text-[#0066ff]"> </span>
                    <span className="text-[#0066ff]">ID</span>
                  </div>
                </div>
              </div>

              {/* Blue shield with loading spinner */}
              <div className="flex justify-center mb-6">
                <div className="relative w-32 h-32 bg-[#0066ff] rounded-[30px] flex items-center justify-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-4 border-white/30 rounded-full" />
                    <div className="absolute inset-0 border-4 border-white border-t-transparent rounded-full animate-spin" />
                  </div>
                </div>
              </div>

              {/* Status text */}
              <div className="text-center">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Forbinder sikkert til MitID</h2>
                <p className="text-gray-600">Vent et øjeblik ...</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}
