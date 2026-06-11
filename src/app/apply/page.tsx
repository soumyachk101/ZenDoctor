"use client"

import * as React from "react"
import { Building, ShieldCheck, Mail, Phone, MapPin, User, Award, CheckCircle2, ChevronRight, Stethoscope } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export default function ApplyPage() {
  const [applicantType, setApplicantType] = React.useState<"Doctor" | "Chamber Owner">("Doctor")
  const [fullName, setFullName] = React.useState("")
  const [qualification, setQualification] = React.useState("")
  const [specialty, setSpecialty] = React.useState("")
  const [treatmentType, setTreatmentType] = React.useState("Allopathy")
  const [phone, setPhone] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [clinicName, setClinicName] = React.useState("")
  const [clinicAddress, setClinicAddress] = React.useState("")
  const [city, setCity] = React.useState("")
  const [timings, setTimings] = React.useState("")
  const [message, setMessage] = React.useState("")

  // Statuses
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)
  const [errors, setErrors] = React.useState<{ [key: string]: string }>({})

  // Form Validation
  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {}
    if (!fullName.trim()) tempErrors.fullName = "Full name is required"
    if (!qualification.trim()) tempErrors.qualification = "Qualification details are required"
    if (!specialty.trim()) tempErrors.specialty = "Specialty area is required"
    if (!phone.trim() || phone.length < 10) tempErrors.phone = "Provide a valid 10-digit number"
    if (!email.trim() || !email.includes("@")) tempErrors.email = "Provide a valid email address"
    if (!clinicName.trim()) tempErrors.clinicName = "Clinic chamber name is required"
    if (!clinicAddress.trim()) tempErrors.clinicAddress = "Chamber address is required"
    if (!city.trim()) tempErrors.city = "City location is required"
    if (!timings.trim()) tempErrors.timings = "Visiting timings are required"

    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 1500)
  }

  const handleReset = () => {
    setIsSuccess(false)
    setFullName("")
    setQualification("")
    setSpecialty("")
    setPhone("")
    setEmail("")
    setClinicName("")
    setClinicAddress("")
    setCity("")
    setTimings("")
    setMessage("")
    setErrors({})
  }

  return (
    <div className="mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left side details: Trust info (Span 1) */}
        <div className="space-y-6 lg:mt-6">
          <div className="space-y-3">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Chamber Onboarding</span>
            <h1 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
              Bring Your Chamber Online
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Join West Bengal's fastest growing directory. Help patients discover your medical practice, check chamber coordinates, and book appointments easily.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            {[
              {
                icon: ShieldCheck,
                title: "Verified Practitioner Badge",
                desc: "Gain visibility with a verified trust mark on search listings.",
              },
              {
                icon: Building,
                title: "Dedicated Chamber Portal",
                desc: "List address coordinates, consultation fees, and visiting timings.",
              },
              {
                icon: CheckCircle2,
                title: "Zero Setup Cost",
                desc: "No platform onboarding fees for basic listings.",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/40 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-foreground">{item.title}</h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side form: interactive card (Span 2) */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 subtle-shadow min-h-[500px] flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="apply-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Form Title */}
                  <div className="pb-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-base font-bold text-foreground">Application Form</h2>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Please fill in details accurately. Verification takes 24-48 hours.</p>
                    </div>
                    
                    {/* Switcher applicant type */}
                    <div className="flex bg-muted/40 p-1 rounded-lg border border-border/60 self-start sm:self-auto">
                      {(["Doctor", "Chamber Owner"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setApplicantType(type)}
                          className={cn(
                            "text-[10px] font-bold px-3 py-1.5 rounded-md transition-all cursor-pointer",
                            applicantType === type
                              ? "bg-primary text-white shadow-xs"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inputs Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Full name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-primary" />
                        <span>Full Name (Dr / Owner)</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Dr. Sayan Das"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.fullName ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.fullName && <p className="text-[10px] text-red-500 font-bold">{errors.fullName}</p>}
                    </div>

                    {/* Qualifications */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <Award className="h-3.5 w-3.5 text-primary" />
                        <span>Practitioner Qualifications</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. MBBS, MD (Medicine)"
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.qualification ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.qualification && <p className="text-[10px] text-red-500 font-bold">{errors.qualification}</p>}
                    </div>

                    {/* Specialty */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <Stethoscope className="h-3.5 w-3.5 text-primary" />
                        <span>Specialty Area</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. General Physician"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.specialty ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.specialty && <p className="text-[10px] text-red-500 font-bold">{errors.specialty}</p>}
                    </div>

                    {/* Treatment Type */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Treatment System</label>
                      <select
                        value={treatmentType}
                        onChange={(e) => setTreatmentType(e.target.value)}
                        className="w-full bg-muted/20 border border-border focus:border-primary rounded-lg px-3 py-2 text-xs font-medium outline-hidden cursor-pointer focus:bg-background"
                      >
                        <option value="Allopathy">Allopathy</option>
                        <option value="Homoeopathy">Homoeopathy</option>
                        <option value="Ayurvedic">Ayurvedic</option>
                      </select>
                    </div>

                    {/* Contact Number */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-primary" />
                        <span>Contact phone</span>
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="10 digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.phone ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.phone && <p className="text-[10px] text-red-500 font-bold">{errors.phone}</p>}
                    </div>

                    {/* Contact Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5 text-primary" />
                        <span>Email address</span>
                      </label>
                      <input
                        type="email"
                        placeholder="practitioner@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.email ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email}</p>}
                    </div>

                    {/* Chamber Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <Building className="h-3.5 w-3.5 text-primary" />
                        <span>Clinic Chamber Name</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Healing Chamber"
                        value={clinicName}
                        onChange={(e) => setClinicName(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.clinicName ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.clinicName && <p className="text-[10px] text-red-500 font-bold">{errors.clinicName}</p>}
                    </div>

                    {/* City location */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        <span>City / District</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Kolkata"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.city ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.city && <p className="text-[10px] text-red-500 font-bold">{errors.city}</p>}
                    </div>

                    {/* Full Address */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        <span>Full Chamber Address</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Road, Landmark, PIN Code"
                        value={clinicAddress}
                        onChange={(e) => setClinicAddress(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.clinicAddress ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.clinicAddress && <p className="text-[10px] text-red-500 font-bold">{errors.clinicAddress}</p>}
                    </div>

                    {/* Timings */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
                        <span>Visiting Timings & Available Days</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Mon, Wed, Fri (5:00 PM - 8:00 PM)"
                        value={timings}
                        onChange={(e) => setTimings(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.timings ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.timings && <p className="text-[10px] text-red-500 font-bold">{errors.timings}</p>}
                    </div>

                    {/* Messages */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Cover Message / Medical Registration ID</label>
                      <textarea
                        rows={2}
                        placeholder="Mention any custom details or state registration licence details..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-muted/20 border border-border focus:border-primary focus:bg-background rounded-lg px-3 py-2 text-xs font-semibold outline-hidden transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "w-full text-center text-xs font-bold py-3.5 rounded-xl text-white shadow-md transition-all cursor-pointer",
                      isSubmitting
                        ? "bg-muted text-muted-foreground cursor-not-allowed shadow-none"
                        : "bg-primary hover:bg-primary-hover shadow-primary/20"
                    )}
                  >
                    {isSubmitting ? "Submitting Application..." : "Submit Listing Application"}
                  </button>
                </motion.form>
              ) : (
                /* Success Layout */
                <motion.div
                  key="apply-success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12 space-y-5 flex flex-col items-center justify-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600 dark:text-green-400 mb-2 border border-green-500/20">
                    <CheckCircle2 className="h-9 w-9 animate-bounce" />
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-black text-foreground">Application Received</h3>
                    <p className="text-xs text-muted-foreground max-w-sm leading-relaxed mx-auto">
                      Thank you, <span className="text-primary font-bold">{fullName}</span>. Your application for listing <span className="text-foreground font-semibold">{clinicName}</span> in <span className="text-foreground font-semibold">{city}</span> has been successfully registered.
                    </p>
                  </div>

                  <p className="text-[11px] text-muted-foreground bg-muted/50 p-4 rounded-xl max-w-md border border-border/40">
                    A representative from ZoomDoc's verification team will contact you at <strong className="text-foreground">{phone}</strong> or <strong className="text-foreground">{email}</strong> within the next 24 to 48 hours to complete credential checking.
                  </p>

                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold bg-primary text-white hover:bg-primary-hover px-6 py-3 rounded-xl shadow-md cursor-pointer"
                  >
                    Submit Another Chamber
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </div>
  )
}
