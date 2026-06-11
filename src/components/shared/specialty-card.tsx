"use client"

import Link from "next/link"
import { Heart, Sparkles, Stethoscope, Baby, Bone, Dna, Leaf, Pill } from "lucide-react"
import { motion } from "framer-motion"

const iconMap = {
  Heart,
  Sparkles,
  Stethoscope,
  Baby,
  Bone,
  Dna,
  Leaf,
  Pill,
}

interface SpecialtyCardProps {
  name: string
  iconName: keyof typeof iconMap
  description: string
  doctorCount: number
}

export function SpecialtyCard({ name, iconName, description, doctorCount }: SpecialtyCardProps) {
  const Icon = iconMap[iconName] || Stethoscope

  return (
    <Link href={`/doctors?specialty=${encodeURIComponent(name)}`}>
      <motion.div
        whileHover={{ y: -4 }}
        className="group relative flex flex-col justify-between h-full p-6 bg-card border border-border rounded-xl hover:border-primary/30 subtle-shadow hover-card-effect cursor-pointer"
      >
        <div>
          {/* Icon wrapper */}
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/40 text-primary transition-colors group-hover:bg-primary group-hover:text-white mb-4">
            <Icon className="h-6 w-6 transition-transform group-hover:rotate-6" />
          </div>
          
          <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between">
          <span className="text-xs font-semibold text-primary bg-accent/30 px-2.5 py-0.5 rounded-full">
            {doctorCount} Doctors
          </span>
          <span className="text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
            Find Now &rarr;
          </span>
        </div>
      </motion.div>
    </Link>
  )
}
