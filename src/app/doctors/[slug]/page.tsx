import * as React from "react"
import { doctors } from "@/data/doctors"
import { ProfileClient } from "@/components/doctors/profile-client"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

interface PageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

// Dynamic SEO metadata based on doctor attributes
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const doctor = doctors.find((d) => d.slug === slug)
  
  if (!doctor) {
    return {
      title: "Doctor Profile Not Found | ZoomDoc",
    }
  }

  return {
    title: `${doctor.name} - ${doctor.specialty} in ${doctor.city} | ZoomDoc`,
    description: `Book consultation slots for ${doctor.name} (${doctor.qualifications}) at ${doctor.clinicName}, ${doctor.city}. Learn about visiting timings, consultation fees, and read doctor bio.`,
  }
}

export default async function DoctorProfilePage({ params, searchParams }: PageProps) {
  const { slug } = await params
  const sParams = await searchParams
  
  const initialBookOpen = sParams.book === "true"
  const doctor = doctors.find((d) => d.slug === slug)

  if (!doctor) {
    return (
      <div className="mx-auto max-w-7xl w-full px-4 py-20 text-center min-h-[500px] flex flex-col items-center justify-center">
        <h2 className="text-xl font-bold text-foreground">Profile Not Found</h2>
        <p className="text-xs text-muted-foreground mt-1.5 max-w-sm">
          We couldn't locate a profile page for the requested practitioner slug.
        </p>
        <Link
          href="/doctors"
          className="mt-6 text-xs font-semibold bg-primary text-white hover:bg-primary-hover px-5 py-2.5 rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Directory</span>
        </Link>
      </div>
    )
  }

  return <ProfileClient doctor={doctor} initialBookOpen={initialBookOpen} />
}
