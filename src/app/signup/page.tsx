"use client"

import * as React from "react"
import Link from "next/link"
import { Mail, Lock, User, Phone, ShieldCheck, Activity } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function SignupPage() {
  const [role, setRole] = React.useState<"Patient" | "Doctor">("Patient")
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [agreeTerms, setAgreeTerms] = React.useState(false)

  // Statuses
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)
  const [errors, setErrors] = React.useState<{ [key: string]: string }>({})

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {}
    if (!name.trim()) tempErrors.name = "Full name is required"
    if (!email.trim() || !email.includes("@")) tempErrors.email = "Provide a valid email"
    if (!phone.trim() || phone.length < 10) tempErrors.phone = "Provide a valid 10-digit number"
    if (!password.trim() || password.length < 6) tempErrors.password = "Password must be at least 6 characters"
    if (!agreeTerms) tempErrors.terms = "You must agree to the Terms of Service"

    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    
    // Simulate signup
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 1200)
  }

  if (isSuccess) {
    return (
      <div className="mx-auto max-w-md w-full px-4 py-20 text-center flex flex-col items-center justify-center space-y-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600 border border-green-500/20">
          <ShieldCheck className="h-9 w-9 animate-bounce" />
        </div>
        <h2 className="text-xl font-black text-foreground">Registration Complete!</h2>
        <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
          Your mock <span className="font-bold text-primary">{role}</span> profile has been successfully registered. You can now log in.
        </p>
        <Link
          href="/login"
          className="text-xs font-semibold bg-primary text-white hover:bg-primary-hover px-6 py-2.5 rounded-lg shadow-sm"
        >
          Proceed to Login
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md w-full px-4 py-12 flex flex-col justify-center min-h-[500px]">
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 subtle-shadow space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white mx-auto shadow-md shadow-primary/20">
            <Activity className="h-5 w-5 animate-pulse" />
          </div>
          <h1 className="text-xl font-black text-foreground">Create Account</h1>
          <p className="text-xs text-muted-foreground">Register your profile on ZoomDoc today</p>
        </div>

        {/* Role switcher */}
        <div className="flex bg-muted/40 p-1 rounded-lg border border-border/60">
          {(["Patient", "Doctor"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => { setRole(r); setErrors({}) }}
              className={cn(
                "flex-1 text-center text-xs font-bold py-2 rounded-md transition-all cursor-pointer",
                role === r
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r === "Patient" ? "Join as Patient" : "Join as Doctor"}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-primary" />
              <span>Full Name</span>
            </label>
            <input
              type="text"
              placeholder="Rahul Das"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={cn(
                "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                errors.name ? "border-red-500" : "border-border focus:border-primary"
              )}
            />
            {errors.name && <p className="text-[10px] text-red-500 font-bold">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
              <Mail className="h-3.5 w-3.5 text-primary" />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={cn(
                "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                errors.email ? "border-red-500" : "border-border focus:border-primary"
              )}
            />
            {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span>Phone number</span>
            </label>
            <input
              type="tel"
              maxLength={10}
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={cn(
                "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                errors.phone ? "border-red-500" : "border-border focus:border-primary"
              )}
            />
            {errors.phone && <p className="text-[10px] text-red-500 font-bold">{errors.phone}</p>}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
              <Lock className="h-3.5 w-3.5 text-primary" />
              <span>Create Password</span>
            </label>
            <input
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={cn(
                "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                errors.password ? "border-red-500" : "border-border focus:border-primary"
              )}
            />
            {errors.password && <p className="text-[10px] text-red-500 font-bold">{errors.password}</p>}
          </div>

          {/* Terms checkbox */}
          <div className="space-y-1.5 pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="rounded-sm border-border text-primary focus:ring-primary h-4.5 w-4.5 cursor-pointer mt-0.5 shrink-0"
              />
              <span className="text-[11px] text-muted-foreground leading-relaxed">
                I agree to ZoomDoc's terms, privacy rules, and consent to receive booking updates on phone.
              </span>
            </label>
            {errors.terms && <p className="text-[10px] text-red-500 font-bold">{errors.terms}</p>}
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
            {isSubmitting ? "Creating Profile..." : "Create Free Account"}
          </button>
        </form>

        {/* Footer info */}
        <div className="text-center pt-2 text-[11px] text-muted-foreground">
          <span>Already registered? </span>
          <Link href="/login" className="text-primary font-bold hover:underline">
            Login here
          </Link>
        </div>

      </div>
    </div>
  )
}
