"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, MapPin, IndianRupee, Clock, Calendar, Award, Phone, Globe, ChevronRight, User, NotepadText, MessageSquareCheck, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Doctor, doctors } from "@/data/doctors"
import { DoctorCard } from "@/components/shared/doctor-card"

interface ProfileClientProps {
  doctor: Doctor
  initialBookOpen?: boolean
}

export function ProfileClient({ doctor, initialBookOpen = false }: ProfileClientProps) {
  const [selectedDate, setSelectedDate] = React.useState<string>("")
  const [selectedTime, setSelectedTime] = React.useState<string>("")
  const [bookingModalOpen, setBookingModalOpen] = React.useState(initialBookOpen)
  const [bookingSuccess, setBookingSuccess] = React.useState(false)

  // Form states
  const [patientName, setPatientName] = React.useState("")
  const [patientPhone, setPatientPhone] = React.useState("")
  const [bookingNotes, setBookingNotes] = React.useState("")
  const [formErrors, setFormErrors] = React.useState({ name: "", phone: "" })

  // Generate next 4 available dates based on doctor's available days
  const availableDates = React.useMemo(() => {
    const dates: { label: string; value: string; isToday: boolean }[] = []
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    
    // Check next 10 days
    for (let i = 0; i < 10; i++) {
      const d = new Date()
      d.setDate(d.getDate() + i)
      const dayName = daysOfWeek[d.getDay()]
      
      if (doctor.availableDays.includes(dayName)) {
        const dateStr = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })
        const valStr = d.toISOString().split("T")[0]
        dates.push({
          label: dateStr,
          value: valStr,
          isToday: i === 0
        })
      }
      if (dates.length >= 4) break
    }
    return dates
  }, [doctor.availableDays])

  // Mock time slots
  const timeSlots = ["05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"]

  // Similar doctors logic
  const similarDoctors = React.useMemo(() => {
    return doctors
      .filter((d) => d.specialty === doctor.specialty && d.id !== doctor.id)
      .slice(0, 2)
  }, [doctor.specialty, doctor.id])

  // Set default date if available
  React.useEffect(() => {
    if (availableDates.length > 0 && !selectedDate) {
      setSelectedDate(availableDates[0].value)
    }
  }, [availableDates, selectedDate])

  // Open booking flow automatically if query param requests it
  React.useEffect(() => {
    if (initialBookOpen) {
      setBookingModalOpen(true)
    }
  }, [initialBookOpen])

  // Handle Form Submission
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    let hasError = false
    const errors = { name: "", phone: "" }

    if (!patientName.trim()) {
      errors.name = "Patient name is required"
      hasError = true
    }
    if (!patientPhone.trim() || patientPhone.length < 10) {
      errors.phone = "Provide a valid 10-digit mobile number"
      hasError = true
    }

    setFormErrors(errors)
    if (hasError) return

    // Show success state
    setBookingSuccess(true)
  }

  const handleCloseSuccess = () => {
    setBookingSuccess(false)
    setBookingModalOpen(false)
    setPatientName("")
    setPatientPhone("")
    setBookingNotes("")
    setSelectedTime("")
  }

  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Breadcrumbs */}
      <nav className="text-xs font-semibold text-muted-foreground mb-6 flex items-center gap-1.5">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/doctors" className="hover:text-primary transition-colors">Doctors</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground truncate">{doctor.name}</span>
      </nav>

      {/* Main Grid: Details on Left, Booking widget on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Span 2) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Doctor Info Card */}
          <div className="bg-card border border-border rounded-2xl p-6 subtle-shadow flex flex-col sm:flex-row gap-6">
            <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-border shrink-0 bg-muted self-center sm:self-start">
              <Image
                src={doctor.image}
                alt={doctor.name}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-black text-foreground">{doctor.name}</h1>
                  {doctor.verified && (
                    <CheckCircle2 className="h-5 w-5 text-teal-600 fill-teal-500/25 shrink-0" />
                  )}
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                    doctor.treatmentType === "Allopathy" && "bg-blue-500/10 text-blue-600 dark:text-blue-400",
                    doctor.treatmentType === "Homoeopathy" && "bg-purple-500/10 text-purple-600 dark:text-purple-400",
                    doctor.treatmentType === "Ayurvedic" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  )}>
                    {doctor.treatmentType}
                  </span>
                </div>
                <p className="text-sm font-semibold text-muted-foreground mt-1">{doctor.qualifications}</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <div className="flex items-center gap-1.5 text-xs text-primary font-bold bg-primary/5 px-3 py-1.5 rounded-lg">
                  <Award className="h-4 w-4" />
                  <span>{doctor.specialty}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/40 px-3 py-1.5 rounded-lg font-semibold">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{doctor.experienceYears} Years Experience</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 grid grid-cols-2 gap-4 text-xs font-semibold text-muted-foreground">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground/80 font-bold">Languages</p>
                  <p className="text-foreground mt-1">{doctor.languages.join(", ")}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground/80 font-bold">Consultation Fee</p>
                  <p className="text-foreground mt-1 flex items-center text-sm font-bold">
                    <IndianRupee className="h-3.5 w-3.5" />
                    <span>{doctor.consultationFee}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* About / Bio */}
          <div className="bg-card border border-border rounded-2xl p-6 subtle-shadow space-y-4">
            <h2 className="text-base font-bold text-foreground">About the Doctor</h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {doctor.bio}
            </p>
          </div>

          {/* Chamber Details & Map */}
          <div className="bg-card border border-border rounded-2xl p-6 subtle-shadow space-y-5">
            <h2 className="text-base font-bold text-foreground">Chamber & Location</h2>
            
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/40 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">{doctor.clinicName}</h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{doctor.clinicAddress}</p>
                <p className="text-xs text-primary font-semibold mt-2">{doctor.city}, West Bengal</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative h-64 rounded-xl border border-border bg-linear-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 overflow-hidden flex items-center justify-center">
              {/* Grid background to simulate map */}
              <div className="absolute inset-0 opacity-15 dark:opacity-10 pointer-events-none" 
                   style={{ backgroundImage: "radial-gradient(circle, #0f766e 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
              
              <div className="relative text-center p-6 space-y-2 z-10 flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white animate-bounce shadow-md">
                  <MapPin className="h-6 w-6" />
                </div>
                <h4 className="text-xs font-bold text-foreground">{doctor.clinicName} Location Pin</h4>
                <p className="text-[10px] text-muted-foreground max-w-xs leading-relaxed">
                  Interactive Google Maps route integrations are accessible via GPS on mobile devices.
                </p>
                <button className="text-[10px] font-bold text-primary border border-primary/20 hover:bg-primary hover:text-white transition-colors bg-card px-3 py-1.5 rounded-lg shadow-xs cursor-pointer">
                  Open Route Directions
                </button>
              </div>
            </div>
          </div>

          {/* Chamber Timings */}
          <div className="bg-card border border-border rounded-2xl p-6 subtle-shadow space-y-4">
            <h2 className="text-base font-bold text-foreground">Visiting Timings</h2>
            <div className="border border-border rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-muted/40 border-b border-border font-bold text-muted-foreground">
                    <th className="p-3.5">Days</th>
                    <th className="p-3.5">Timing</th>
                    <th className="p-3.5">Chamber Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="p-3.5 font-semibold text-foreground">
                      {doctor.availableDays.join(", ")}
                    </td>
                    <td className="p-3.5 font-medium text-muted-foreground">
                      {doctor.timings}
                    </td>
                    <td className="p-3.5 text-muted-foreground truncate max-w-xs">
                      {doctor.clinicName}
                    </td>
                  </tr>
                  <tr className="bg-muted/10">
                    <td className="p-3.5 font-semibold text-muted-foreground/50">
                      Other Days
                    </td>
                    <td className="p-3.5 text-red-500/80 font-bold">
                      Closed
                    </td>
                    <td className="p-3.5 text-muted-foreground/40 italic">
                      No chambers active
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column: Sticky Booking Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 bg-card border border-border rounded-2xl p-5 subtle-shadow space-y-6">
            <div>
              <h2 className="text-base font-bold text-foreground">Book Appointment</h2>
              <p className="text-[11px] text-muted-foreground mt-0.5">Select your preferred timings below</p>
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                <span>1. Select Visiting Date</span>
              </label>
              
              {availableDates.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {availableDates.map((date) => (
                    <button
                      key={date.value}
                      onClick={() => setSelectedDate(date.value)}
                      className={cn(
                        "text-left p-3 border rounded-xl flex flex-col justify-between h-16 transition-all cursor-pointer",
                        selectedDate === date.value
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border bg-card hover:bg-muted/20"
                      )}
                    >
                      <span className="text-xs font-bold text-foreground">{date.label}</span>
                      <span className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider">
                        {date.isToday ? "Today" : "Chamber Day"}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-red-500 font-semibold italic">Doctor is not active for visits this week</p>
              )}
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-2 pt-2 border-t border-border/60">
              <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span>2. Select Time Block</span>
              </label>
              
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "text-center py-2 px-1 border rounded-lg text-[10px] font-bold transition-all cursor-pointer",
                      selectedTime === time
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-card hover:bg-muted/20 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Action booking button */}
            <button
              onClick={() => setBookingModalOpen(true)}
              disabled={!selectedDate || !selectedTime}
              className={cn(
                "w-full text-center text-xs font-bold py-3.5 rounded-xl text-white shadow-md transition-all cursor-pointer",
                selectedDate && selectedTime
                  ? "bg-primary hover:bg-primary-hover shadow-primary/20"
                  : "bg-muted text-muted-foreground cursor-not-allowed shadow-none"
              )}
            >
              {selectedDate && selectedTime
                ? "Book Chamber Slot Now"
                : "Select Date & Time first"}
            </button>

            <div className="p-3 bg-muted/40 rounded-xl flex items-center gap-3 text-left">
              <IndianRupee className="h-7 w-7 text-primary shrink-0 p-1.5 bg-accent/40 rounded-lg" />
              <div>
                <p className="text-[10px] font-bold text-muted-foreground">Consultation Fee</p>
                <p className="text-xs font-bold text-foreground">₹{doctor.consultationFee} (Pay at Clinic)</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Similar Doctors Section */}
      {similarDoctors.length > 0 && (
        <section className="mt-16 pt-12 border-t border-border/60">
          <h2 className="text-lg font-black text-foreground mb-6">Similar Doctors</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {similarDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        </section>
      )}

      {/* Booking Dialogue Modal Overlay */}
      <AnimatePresence>
        {bookingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { if (!bookingSuccess) setBookingModalOpen(false) }}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl z-10 flex flex-col justify-between overflow-hidden"
            >
              {!bookingSuccess ? (
                /* Form layout */
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <div>
                      <h3 className="text-base font-bold text-foreground">Patient Information</h3>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Please provide patient details below</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingModalOpen(false)}
                      className="p-1 rounded-lg border border-border hover:bg-muted/40 text-foreground cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Summary grid */}
                  <div className="p-3 bg-muted/40 rounded-xl space-y-1.5 text-xs">
                    <p className="text-foreground font-semibold">Doctor: <span className="text-primary font-bold">{doctor.name}</span></p>
                    <p className="text-muted-foreground">Chamber: <span className="text-foreground font-semibold">{doctor.clinicName}</span></p>
                    <p className="text-muted-foreground">Date: <span className="text-foreground font-semibold">{selectedDate}</span></p>
                    <p className="text-muted-foreground">Time: <span className="text-foreground font-semibold">{selectedTime}</span></p>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-primary" />
                        <span>Patient Full Name</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rahul Das"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          formErrors.name ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {formErrors.name && <p className="text-[10px] text-red-500 font-bold">{formErrors.name}</p>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-primary" />
                        <span>Contact Number</span>
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          formErrors.phone ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {formErrors.phone && <p className="text-[10px] text-red-500 font-bold">{formErrors.phone}</p>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <NotepadText className="h-3.5 w-3.5 text-primary" />
                        <span>Symptoms / Notes (Optional)</span>
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Describe health conditions briefly..."
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        className="w-full bg-muted/20 border border-border focus:border-primary focus:bg-background rounded-lg px-3 py-2 text-xs font-semibold outline-hidden transition-colors"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-border flex gap-3">
                    <button
                      type="button"
                      onClick={() => setBookingModalOpen(false)}
                      className="flex-1 text-center py-2.5 text-xs font-semibold rounded-lg border border-border bg-card hover:bg-muted/40 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 text-center py-2.5 text-xs font-bold rounded-lg bg-primary text-white hover:bg-primary-hover shadow-md shadow-primary/10 cursor-pointer"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              ) : (
                /* Success Layout */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-6 space-y-4 flex flex-col items-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600 dark:text-green-400 mb-2 border border-green-500/20">
                    <MessageSquareCheck className="h-9 w-9 animate-bounce" />
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-black text-foreground">Appointment Registered!</h3>
                    <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
                      Your mock appointment request at <span className="text-primary font-bold">{doctor.clinicName}</span> was successfully recorded.
                    </p>
                  </div>

                  <div className="w-full p-4 bg-muted/40 rounded-xl text-left text-xs space-y-1 border border-border/40">
                    <p className="text-foreground font-semibold">Patient: <span className="text-muted-foreground font-medium">{patientName}</span></p>
                    <p className="text-foreground font-semibold">Contact: <span className="text-muted-foreground font-medium">{patientPhone}</span></p>
                    <p className="text-foreground font-semibold">Schedule: <span className="text-primary font-bold">{selectedDate} at {selectedTime}</span></p>
                    <p className="text-foreground font-semibold">Consultation Fee: <span className="text-foreground font-medium">₹{doctor.consultationFee} (To be paid at chamber)</span></p>
                  </div>

                  <button
                    onClick={handleCloseSuccess}
                    className="w-full text-center py-2.5 text-xs font-bold rounded-lg bg-primary text-white hover:bg-primary-hover shadow-md cursor-pointer"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  )
}
