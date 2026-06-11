import * as React from "react"
import { Suspense } from "react"
import { DoctorsClient } from "@/components/doctors/doctors-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Browse Doctors by Specialty and Location | ZoomDoc",
  description: "Browse verified Allopathy, Homoeopathy, and Ayurvedic doctors in Kolkata, Howrah, Siliguri, and other regions. Filter by fee, specialty, and availability.",
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl w-full px-4 py-20 flex flex-col items-center justify-center min-h-[500px]">
        {/* Simple skeleton animation */}
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-semibold text-muted-foreground animate-pulse">Loading doctors directory...</p>
      </div>
    }>
      <DoctorsClient />
    </Suspense>
  )
}
