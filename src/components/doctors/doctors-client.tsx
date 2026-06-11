"use client"

import * as React from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Search, MapPin, Stethoscope, Award, SlidersHorizontal, ArrowUpDown, RefreshCw, X, Calendar, UserCheck } from "lucide-react"
import { doctors } from "@/data/doctors"
import { specialties } from "@/data/specialties"
import { clinics } from "@/data/clinics"
import { DoctorCard } from "@/components/shared/doctor-card"
import { motion, AnimatePresence } from "framer-motion"

export function DoctorsClient() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Grab URL parameters
  const urlQuery = searchParams.get("query") || ""
  const urlSpecialty = searchParams.get("specialty") || ""
  const urlCity = searchParams.get("city") || ""
  const urlTreatment = searchParams.get("treatment") || ""
  const urlClinic = searchParams.get("clinic") || ""

  // Local state
  const [searchQuery, setSearchQuery] = React.useState(urlQuery)
  const [selectedSpecialty, setSelectedSpecialty] = React.useState(urlSpecialty)
  const [selectedCity, setSelectedCity] = React.useState(urlCity)
  const [selectedTreatment, setSelectedTreatment] = React.useState(urlTreatment)
  const [selectedClinic, setSelectedClinic] = React.useState(urlClinic)
  const [availableTodayOnly, setAvailableTodayOnly] = React.useState(false)
  const [sortBy, setSortBy] = React.useState("experience-desc")
  
  // Mobile filter overlay state
  const [showMobileFilters, setShowMobileFilters] = React.useState(false)

  // Sync state if URL changes
  React.useEffect(() => {
    setSearchQuery(urlQuery)
    setSelectedSpecialty(urlSpecialty)
    setSelectedCity(urlCity)
    setSelectedTreatment(urlTreatment)
    setSelectedClinic(urlClinic)
  }, [urlQuery, urlSpecialty, urlCity, urlTreatment, urlClinic])

  // Get unique lists for filters
  const cities = Array.from(new Set(doctors.map((d) => d.city)))
  const clinicNames = clinics.map((c) => c.name)

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery("")
    setSelectedSpecialty("")
    setSelectedCity("")
    setSelectedTreatment("")
    setSelectedClinic("")
    setAvailableTodayOnly(false)
    setSortBy("experience-desc")
    router.push("/doctors")
  }

  // Filtered and Sorted list
  const filteredDoctors = React.useMemo(() => {
    let result = [...doctors]

    // Search query check
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (doc) =>
          doc.name.toLowerCase().includes(q) ||
          doc.specialty.toLowerCase().includes(q) ||
          doc.qualifications.toLowerCase().includes(q)
      )
    }

    // Specialty filter
    if (selectedSpecialty) {
      result = result.filter((doc) => doc.specialty === selectedSpecialty)
    }

    // City filter
    if (selectedCity) {
      result = result.filter((doc) => doc.city === selectedCity)
    }

    // Treatment Type filter
    if (selectedTreatment) {
      result = result.filter((doc) => doc.treatmentType === selectedTreatment)
    }

    // Clinic filter
    if (selectedClinic) {
      result = result.filter((doc) => doc.clinicName === selectedClinic)
    }

    // Available Today filter
    if (availableTodayOnly) {
      result = result.filter((doc) => doc.availableToday)
    }

    // Sorting logic
    result.sort((a, b) => {
      if (sortBy === "experience-desc") {
        return b.experienceYears - a.experienceYears
      }
      if (sortBy === "fee-asc") {
        return a.consultationFee - b.consultationFee
      }
      if (sortBy === "fee-desc") {
        return b.consultationFee - a.consultationFee
      }
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name)
      }
      return 0
    })

    return result
  }, [searchQuery, selectedSpecialty, selectedCity, selectedTreatment, selectedClinic, availableTodayOnly, sortBy])

  // Update URL search parameters
  const updateUrl = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.set("query", searchQuery)
    if (selectedSpecialty) params.set("specialty", selectedSpecialty)
    if (selectedCity) params.set("city", selectedCity)
    if (selectedTreatment) params.set("treatment", selectedTreatment)
    if (selectedClinic) params.set("clinic", selectedClinic)
    router.push(`/doctors?${params.toString()}`, { scroll: false })
  }

  // Sync to URL on filter changes (debounced search query)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      updateUrl()
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery, selectedSpecialty, selectedCity, selectedTreatment, selectedClinic])

  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header and Counters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-foreground">
            Search Doctors
          </h1>
          <p className="text-xs text-muted-foreground mt-1 font-medium">
            Found {filteredDoctors.length} {filteredDoctors.length === 1 ? "doctor" : "doctors"} in West Bengal
          </p>
        </div>

        {/* Sort and Mobile Toggle */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Mobile Filter Toggle Button */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className="md:hidden flex items-center justify-center gap-2 border border-border bg-card hover:bg-muted/40 text-foreground font-semibold px-4 py-2.5 rounded-lg text-xs w-full cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            <span>Filters</span>
          </button>

          {/* Sort selector */}
          <div className="relative flex items-center w-full sm:w-60 gap-2">
            <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-card hover:bg-muted/40 border border-border rounded-lg pl-10 pr-4 py-2.5 text-xs font-semibold transition-colors outline-hidden appearance-none cursor-pointer"
            >
              <option value="experience-desc">Most Experienced First</option>
              <option value="fee-asc">Fee: Low to High</option>
              <option value="fee-desc">Fee: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Search layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Desktop Filter Sidebar */}
        <aside className="hidden md:block space-y-6">
          <div className="bg-card border border-border rounded-xl p-5 subtle-shadow space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                <span>Filters</span>
              </h2>
              <button
                onClick={handleResetFilters}
                className="text-[10px] font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Reset All</span>
              </button>
            </div>

            {/* Keyword Search */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">Doctor Name</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="e.g. Banerjee"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg pl-9 pr-3 py-2 text-xs font-medium outline-hidden"
                />
              </div>
            </div>

            {/* Treatment Type Filter */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">Treatment System</label>
              <select
                value={selectedTreatment}
                onChange={(e) => setSelectedTreatment(e.target.value)}
                className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2 text-xs font-medium outline-hidden cursor-pointer"
              >
                <option value="">All Treatment Systems</option>
                <option value="Allopathy">Allopathy</option>
                <option value="Homoeopathy">Homoeopathy</option>
                <option value="Ayurvedic">Ayurvedic</option>
              </select>
            </div>

            {/* Specialty Filter */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">Specialty</label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2 text-xs font-medium outline-hidden cursor-pointer"
              >
                <option value="">All Specialties</option>
                {specialties.map((spec) => (
                  <option key={spec.id} value={spec.name}>
                    {spec.name}
                  </option>
                ))}
              </select>
            </div>

            {/* City Filter */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">City / Town</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2 text-xs font-medium outline-hidden cursor-pointer"
              >
                <option value="">All Cities</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Clinic Filter */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">Clinic Chamber</label>
              <select
                value={selectedClinic}
                onChange={(e) => setSelectedClinic(e.target.value)}
                className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2 text-xs font-medium outline-hidden cursor-pointer"
              >
                <option value="">All Clinics</option>
                {clinicNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            {/* Toggle availability */}
            <div className="pt-2 border-t border-border/60">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={availableTodayOnly}
                  onChange={(e) => setAvailableTodayOnly(e.target.checked)}
                  className="rounded-sm border-border text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                />
                <span className="text-xs font-semibold text-foreground">Available Today Only</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Doctor Grid (Right side) */}
        <section className="md:col-span-3 space-y-6">
          {filteredDoctors.length > 0 ? (
            <div className="flex flex-col gap-5">
              {filteredDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-12 bg-card border border-border rounded-xl subtle-shadow min-h-[350px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-foreground">No Doctors Found</h3>
              <p className="text-xs text-muted-foreground mt-1.5 max-w-sm leading-relaxed">
                We couldn't find any doctor matching your current filter selections. Try resetting the filters or modifying your keywords.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-5 text-xs font-semibold bg-primary text-white hover:bg-primary-hover px-5 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 top-0 z-50 bg-black/40 backdrop-blur-xs md:hidden"
            />
            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-50 w-80 max-w-[85vw] bg-background p-6 shadow-xl md:hidden flex flex-col justify-between"
            >
              <div className="space-y-6 overflow-y-auto max-h-[85vh]">
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <SlidersHorizontal className="h-4 w-4 text-primary" />
                    <span>Filter Directory</span>
                  </h2>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-1 rounded-lg border border-border hover:bg-muted/40 cursor-pointer"
                    aria-label="Close filters"
                  >
                    <X className="h-4 w-4 text-foreground" />
                  </button>
                </div>

                {/* Keyword Search */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Doctor Name</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="e.g. Banerjee"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg pl-9 pr-3 py-2.5 text-xs font-medium outline-hidden"
                    />
                  </div>
                </div>

                {/* Treatment Type Filter */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Treatment System</label>
                  <select
                    value={selectedTreatment}
                    onChange={(e) => setSelectedTreatment(e.target.value)}
                    className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2.5 text-xs font-medium outline-hidden cursor-pointer"
                  >
                    <option value="">All Treatment Systems</option>
                    <option value="Allopathy">Allopathy</option>
                    <option value="Homoeopathy">Homoeopathy</option>
                    <option value="Ayurvedic">Ayurvedic</option>
                  </select>
                </div>

                {/* Specialty Filter */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Specialty</label>
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2.5 text-xs font-medium outline-hidden cursor-pointer"
                  >
                    <option value="">All Specialties</option>
                    {specialties.map((spec) => (
                      <option key={spec.id} value={spec.name}>
                        {spec.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* City Filter */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">City / Town</label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2.5 text-xs font-medium outline-hidden cursor-pointer"
                  >
                    <option value="">All Cities</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Clinic Filter */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Clinic Chamber</label>
                  <select
                    value={selectedClinic}
                    onChange={(e) => setSelectedClinic(e.target.value)}
                    className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2.5 text-xs font-medium outline-hidden cursor-pointer"
                  >
                    <option value="">All Clinics</option>
                    {clinicNames.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Toggle availability */}
                <div className="pt-3 border-t border-border">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={availableTodayOnly}
                      onChange={(e) => setAvailableTodayOnly(e.target.checked)}
                      className="rounded-sm border-border text-primary focus:ring-primary h-4.5 w-4.5 cursor-pointer"
                    />
                    <span className="text-xs font-semibold text-foreground">Available Today Only</span>
                  </label>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 border-t border-border flex gap-3">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 text-center py-2.5 text-xs font-semibold rounded-lg border border-border bg-card hover:bg-muted/40 cursor-pointer"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="flex-1 text-center py-2.5 text-xs font-semibold rounded-lg bg-primary text-white hover:bg-primary-hover cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  )
}
