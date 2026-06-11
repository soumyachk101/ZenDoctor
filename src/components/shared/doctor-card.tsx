"use client"

import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, MapPin, Calendar, IndianRupee, Clock, Award } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface DoctorCardProps {
  doctor: {
    id: string
    slug: string
    name: string
    qualifications: string
    specialty: string
    treatmentType: "Allopathy" | "Homoeopathy" | "Ayurvedic"
    experienceYears: number
    city: string
    clinicName: string
    clinicAddress: string
    consultationFee: number
    timings: string
    availableToday: boolean
    verified: boolean
    image: string
  }
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-card border border-border rounded-xl p-5 hover-card-effect subtle-shadow flex flex-col md:flex-row gap-5"
    >
      {/* Image container */}
      <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden border border-border shrink-0 self-center md:self-start bg-muted">
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          sizes="(max-width: 768px) 96px, 128px"
          className="object-cover"
        />
      </div>

      {/* Details container */}
      <div className="flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Top Row: Name & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <h3 className="text-lg font-bold text-foreground hover:text-primary transition-colors">
                <Link href={`/doctors/${doctor.slug}`}>{doctor.name}</Link>
              </h3>
              {doctor.verified && (
                <CheckCircle2 className="h-5 w-5 text-teal-600 fill-teal-500/25 shrink-0" aria-label="Verified Doctor" />
              )}
            </div>
            <div className="flex gap-1.5">
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                doctor.treatmentType === "Allopathy" && "bg-blue-500/10 text-blue-600 dark:text-blue-400",
                doctor.treatmentType === "Homoeopathy" && "bg-purple-500/10 text-purple-600 dark:text-purple-400",
                doctor.treatmentType === "Ayurvedic" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              )}>
                {doctor.treatmentType}
              </span>
              {doctor.availableToday && (
                <span className="text-[10px] font-bold bg-green-500/10 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Available Today
                </span>
              )}
            </div>
          </div>

          {/* Credentials and Specialty */}
          <p className="text-sm font-semibold text-muted-foreground mt-0.5">
            {doctor.qualifications}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-primary font-bold mt-1.5 bg-primary/5 px-2.5 py-1 rounded-md w-fit">
            <Award className="h-3.5 w-3.5" />
            <span>{doctor.specialty}</span>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
              <span className="truncate">{doctor.clinicName}, {doctor.city}</span>
            </div>
            <div className="flex items-center gap-2">
              <IndianRupee className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>Consultation Fee: <strong className="text-foreground font-bold">₹{doctor.consultationFee}</strong></span>
            </div>
            <div className="flex items-center gap-2 col-span-1 sm:col-span-2">
              <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
              <span className="truncate">Timing: {doctor.timings}</span>
            </div>
          </div>
        </div>

        {/* Action Row */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-3 border-t border-border/60 mt-auto">
          <Link
            href={`/doctors/${doctor.slug}`}
            className="flex-1 text-center text-xs font-semibold py-2.5 rounded-lg border border-border bg-card hover:bg-muted/40 transition-colors"
          >
            View Profile
          </Link>
          <Link
            href={`/doctors/${doctor.slug}?book=true`}
            className="flex-1 text-center text-xs font-semibold py-2.5 rounded-lg bg-primary text-white hover:bg-primary-hover shadow-xs transition-colors"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
