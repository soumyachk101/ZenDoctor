"use client"

import * as React from "react"
import { clinics } from "@/data/clinics"
import { ClinicCard } from "@/components/shared/clinic-card"
import { MapPin, Building, Search, RefreshCw } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function ClinicsPage() {
  const [selectedCity, setSelectedCity] = React.useState("")
  const [searchQuery, setSearchQuery] = React.useState("")

  // Unique list of cities
  const cities = Array.from(new Set(clinics.map((c) => c.city)))

  // Filtered clinics
  const filteredClinics = React.useMemo(() => {
    return clinics.filter((c) => {
      const matchesCity = !selectedCity || c.city === selectedCity
      const matchesSearch = !searchQuery.trim() || 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
      
      return matchesCity && matchesSearch
    })
  }, [selectedCity, searchQuery])

  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-primary uppercase tracking-wider">Chamber Directory</span>
        <h1 className="text-2xl font-black text-foreground mt-1">
          Explore Clinics & Chambers
        </h1>
        <p className="text-xs text-muted-foreground mt-1 font-medium">
          Browse verified chambers, medical centers, and Ayurvedic panchakarma facilities in West Bengal.
        </p>
      </div>

      {/* Filters Area */}
      <div className="bg-card border border-border rounded-xl p-4 subtle-shadow flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search clinic name, address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg pl-9 pr-3 py-2 text-xs font-medium outline-hidden"
          />
        </div>

        {/* City Filter Chips */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto items-center">
          <button
            onClick={() => setSelectedCity("")}
            className={cn(
              "text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer",
              selectedCity === ""
                ? "bg-primary text-white border-primary"
                : "border-border bg-card hover:bg-muted/20 text-muted-foreground"
            )}
          >
            All Cities
          </button>
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={cn(
                "text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer",
                selectedCity === city
                  ? "bg-primary text-white border-primary"
                  : "border-border bg-card hover:bg-muted/20 text-muted-foreground"
              )}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Layout */}
      {filteredClinics.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClinics.map((clinic) => (
            <ClinicCard key={clinic.id} clinic={clinic} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center p-12 bg-card border border-border rounded-xl subtle-shadow min-h-[300px]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
            <Building className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold text-foreground">No Clinics Found</h3>
          <p className="text-xs text-muted-foreground mt-1.5 max-w-sm leading-relaxed">
            We couldn't find any clinic matching your selection. Try clearing search query or selecting a different city.
          </p>
          <button
            onClick={() => { setSelectedCity(""); setSearchQuery("") }}
            className="mt-5 text-xs font-semibold bg-primary text-white hover:bg-primary-hover px-5 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

    </div>
  )
}
