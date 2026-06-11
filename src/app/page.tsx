"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Search, MapPin, CheckCircle2, ShieldCheck, CalendarRange, Sparkles, Building, ChevronRight, Stethoscope } from "lucide-react"
import { motion } from "framer-motion"
import { doctors } from "@/data/doctors"
import { clinics } from "@/data/clinics"
import { specialties } from "@/data/specialties"
import { DoctorCard } from "@/components/shared/doctor-card"
import { ClinicCard } from "@/components/shared/clinic-card"
import { SpecialtyCard } from "@/components/shared/specialty-card"
import { cn } from "@/lib/utils"

export default function Home() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedCity, setSelectedCity] = React.useState("")
  const [selectedSpecialty, setSelectedSpecialty] = React.useState("")

  // List of unique cities for search filter
  const cities = Array.from(new Set(doctors.map((d) => d.city)))

  // Handle Search Submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery) params.set("query", searchQuery)
    if (selectedCity) params.set("city", selectedCity)
    if (selectedSpecialty) params.set("specialty", selectedSpecialty)
    
    router.push(`/doctors?${params.toString()}`)
  }

  // Quick stats
  const totalDoctors = doctors.length + 42
  const totalClinics = clinics.length + 18
  const satisfactionRate = 98.4

  return (
    <div className="flex flex-col w-full pb-20">
      
      {/* 1. Hero Section with Search */}
      <section className="relative overflow-hidden bg-linear-to-b from-accent/50 to-background pt-16 pb-20 sm:pb-24 border-b border-border/40">
        <div className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-teal-300/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Verified Doctor Discovery in West Bengal</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground sm:leading-[1.15]"
            >
              Find and Book <span className="text-primary bg-linear-to-r from-primary to-teal-600 bg-clip-text text-transparent">Verified Doctors</span> Near You
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-muted-foreground"
            >
              Search Allopathy, Homoeopathy, and Ayurvedic doctors by specialty, city, and chamber with an easy appointment booking flow.
            </motion.p>
          </div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 max-w-4xl mx-auto"
          >
            <form
              onSubmit={handleSearch}
              className="bg-card border border-border rounded-2xl p-4 sm:p-5 shadow-xl shadow-primary/5 grid grid-cols-1 md:grid-cols-4 gap-3 items-center"
            >
              {/* Doctor Name Search */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Doctor name, keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-muted/30 hover:bg-muted/50 focus:bg-background border border-border/80 focus:border-primary rounded-xl pl-10 pr-4 py-3 text-sm font-medium transition-colors outline-hidden"
                />
              </div>

              {/* Specialty Select */}
              <div className="relative">
                <Stethoscope className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <select
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="w-full bg-muted/30 hover:bg-muted/50 focus:bg-background border border-border/80 focus:border-primary rounded-xl pl-10 pr-4 py-3 text-sm font-medium transition-colors outline-hidden appearance-none cursor-pointer"
                >
                  <option value="">Select Specialty</option>
                  {specialties.map((spec) => (
                    <option key={spec.id} value={spec.name}>
                      {spec.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* City Select */}
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-muted/30 hover:bg-muted/50 focus:bg-background border border-border/80 focus:border-primary rounded-xl pl-10 pr-4 py-3 text-sm font-medium transition-colors outline-hidden appearance-none cursor-pointer"
                >
                  <option value="">Select City</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 rounded-xl shadow-md shadow-primary/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Search className="h-4.5 w-4.5" />
                <span>Search Doctors</span>
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* 2. Treatment Type Quick Links */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-xl font-bold tracking-tight text-center text-foreground mb-8">
          Browse by Treatment System
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              title: "Allopathy",
              subtitle: "Modern Medical Sciences",
              desc: "Consult with verified specialists, cardiologists, gynecologists, and pediatricians using modern therapies.",
              color: "border-blue-500/30 bg-blue-500/[0.02] hover:bg-blue-500/[0.04]",
              badge: "text-blue-600 bg-blue-500/10",
              href: "/doctors?treatment=Allopathy",
            },
            {
              title: "Homoeopathy",
              subtitle: "Constitutional Healing",
              desc: "Holistic, side-effect-free treatments for chronic skin conditions, migraines, joint pain, and allergies.",
              color: "border-purple-500/30 bg-purple-500/[0.02] hover:bg-purple-500/[0.04]",
              badge: "text-purple-600 bg-purple-500/10",
              href: "/doctors?treatment=Homoeopathy",
            },
            {
              title: "Ayurvedic",
              subtitle: "Traditional Indian Herbs",
              desc: "Rejuvenating therapies, Panchakarma setup guidance, and lifestyle plans from qualified Ayurvedic doctors.",
              color: "border-emerald-500/30 bg-emerald-500/[0.02] hover:bg-emerald-500/[0.04]",
              badge: "text-emerald-600 bg-emerald-500/10",
              href: "/doctors?treatment=Ayurvedic",
            },
          ].map((sys, idx) => (
            <motion.div
              key={sys.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Link href={sys.href} className="block h-full">
                <div className={cn(
                  "border rounded-2xl p-6 h-full flex flex-col justify-between hover-card-effect subtle-shadow",
                  sys.color
                )}>
                  <div>
                    <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full", sys.badge)}>
                      {sys.title}
                    </span>
                    <h3 className="text-lg font-bold text-foreground mt-4">{sys.title} Doctors</h3>
                    <p className="text-xs text-muted-foreground mt-1.5 font-medium">{sys.subtitle}</p>
                    <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{sys.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-1 text-xs font-bold text-primary">
                    <span>Explore Listing</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Popular Specialties */}
      <section className="border-y border-border/40 bg-muted/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-wider">Top Categories</span>
              <h2 className="text-2xl font-bold tracking-tight text-foreground mt-1">
                Explore Popular Specialties
              </h2>
            </div>
            <Link href="/doctors" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
              <span>View All Specialties</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialties.slice(0, 8).map((spec) => (
              <SpecialtyCard
                key={spec.id}
                name={spec.name}
                iconName={spec.iconName}
                description={spec.description}
                doctorCount={spec.doctorCount}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Available Doctors */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Verified listings</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground mt-1">
              Featured Doctors in West Bengal
            </h2>
          </div>
          <Link href="/doctors" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
            <span>View All Doctors</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {doctors.slice(0, 4).map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </section>

      {/* 5. Trust & Verification Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-linear-to-br from-primary to-teal-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-4 text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Why Patients Trust ZoomDoc
            </h2>
            <p className="text-sm text-teal-100 leading-relaxed">
              We check qualifications, registration IDs, and chamber timings for every listed professional so you can schedule bookings with confidence.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-black">{totalDoctors}+</p>
                <p className="text-[10px] sm:text-xs text-teal-200 font-semibold uppercase tracking-wider mt-1">Verified Doctors</p>
              </div>
              <div className="text-center lg:text-left border-x border-teal-600/50 px-4">
                <p className="text-2xl sm:text-3xl font-black">{totalClinics}+</p>
                <p className="text-[10px] sm:text-xs text-teal-200 font-semibold uppercase tracking-wider mt-1">Active Clinics</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-black">{satisfactionRate}%</p>
                <p className="text-[10px] sm:text-xs text-teal-200 font-semibold uppercase tracking-wider mt-1">Patient Trust</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto shrink-0 max-w-md">
            {[
              {
                icon: ShieldCheck,
                title: "100% Verified Credentials",
                desc: "Medical registration license verified.",
              },
              {
                icon: CheckCircle2,
                title: "Real Chamber Timings",
                desc: "Updated consultation schedules.",
              },
              {
                icon: Building,
                title: "Local Clinic Mapping",
                desc: "Find exact chambers in your neighborhood.",
              },
              {
                icon: CalendarRange,
                title: "Quick Slots Booking",
                desc: "Zero booking fees for patients.",
              },
            ].map((feature) => (
              <div key={feature.title} className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10 space-y-1">
                <feature.icon className="h-6 w-6 text-teal-200" />
                <h4 className="text-xs font-bold">{feature.title}</h4>
                <p className="text-[10px] text-teal-100">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Discover Clinics */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Chamber Directory</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground mt-1">
              Search by Clinic Chambers
            </h2>
          </div>
          <Link href="/clinics" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
            <span>View All Clinics</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clinics.slice(0, 3).map((clinic) => (
            <ClinicCard key={clinic.id} clinic={clinic} />
          ))}
        </div>
      </section>

      {/* 7. How it Works (Tabs Journey) */}
      <section className="border-t border-border/40 bg-muted/10 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Easy Flow</span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground mt-1 mb-12">
            How ZoomDoc Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { step: "01", title: "Search and Filter", desc: "Search by specialty, treatment type, or city. Filter down by timing, fees, and location." },
              { step: "02", title: "Review Profile", desc: "Read doctor credentials, registration details, chamber address details, and fees." },
              { step: "03", title: "Confirm Slot", desc: "Select a date/time block and fill in patient details. It takes less than 60 seconds." },
            ].map((step, idx) => (
              <div key={step.step} className="relative bg-card border border-border p-6 rounded-2xl subtle-shadow">
                <span className="absolute -top-6 left-6 text-4xl font-black text-primary/10 tracking-tight">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-foreground mt-2">{step.title}</h3>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Doctor Chamber Call to Action */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-16">
        <div className="border border-border bg-card rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 subtle-shadow">
          <div className="space-y-3 max-w-lg text-center md:text-left">
            <span className="text-[10px] font-bold bg-primary/10 text-primary px-3 py-1 rounded-full uppercase tracking-wider">
              For Healthcare Providers
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-foreground">
              Are you a doctor or chamber owner?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              List your chamber on ZoomDoc to help patients in West Bengal discover your services. Give them accurate timings, consultation fees, and instant scheduling access.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto justify-center">
            <Link
              href="/apply"
              className="text-center text-xs font-semibold py-3 px-6 rounded-xl bg-primary text-white hover:bg-primary-hover shadow-md shadow-primary/20 transition-all"
            >
              Apply for Listing
            </Link>
            <Link
              href="/contact"
              className="text-center text-xs font-semibold py-3 px-6 rounded-xl border border-border bg-card hover:bg-muted/40 transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
