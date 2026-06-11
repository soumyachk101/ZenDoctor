"use client"

import Link from "next/link"
import Image from "next/image"
import { MapPin, Users, Heart } from "lucide-react"
import { motion } from "framer-motion"

interface ClinicCardProps {
  clinic: {
    id: string
    slug: string
    name: string
    address: string
    city: string
    specialties: string[]
    doctorCount: number
    description: string
    image: string
  }
}

export function ClinicCard({ clinic }: ClinicCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col bg-card border border-border rounded-xl overflow-hidden hover-card-effect subtle-shadow h-full"
    >
      {/* Image container */}
      <div className="relative h-44 w-full bg-muted border-b border-border">
        <Image
          src={clinic.image}
          alt={clinic.name}
          fill
          sizes="(max-width: 768px) 100vw, 350px"
          className="object-cover"
        />
        <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
          <Users className="h-3 w-3" />
          <span>{clinic.doctorCount} Doctors</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-5 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-foreground hover:text-primary transition-colors">
            <Link href={`/doctors?clinic=${encodeURIComponent(clinic.name)}`}>
              {clinic.name}
            </Link>
          </h3>
          
          <div className="flex items-start gap-1.5 text-xs text-muted-foreground mt-2">
            <MapPin className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
            <span className="leading-relaxed">{clinic.address}</span>
          </div>

          <p className="mt-3 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {clinic.description}
          </p>

          {/* Specialties Tags */}
          <div className="flex flex-wrap gap-1 mt-4">
            {clinic.specialties.map((spec) => (
              <span
                key={spec}
                className="text-[10px] font-semibold bg-accent/30 text-primary px-2 py-0.5 rounded-md"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Action Link */}
        <Link
          href={`/doctors?clinic=${encodeURIComponent(clinic.name)}`}
          className="mt-2 w-full text-center text-xs font-semibold py-2 rounded-lg bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all border border-primary/10"
        >
          View Doctors at Clinic
        </Link>
      </div>
    </motion.div>
  )
}
