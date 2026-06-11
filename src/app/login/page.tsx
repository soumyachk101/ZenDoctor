"use client"

import * as React from "react"
import Link from "next/link"
import { Mail, Lock, ShieldCheck, Activity, Eye, EyeOff } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function LoginPage() {
  const [role, setRole] = React.useState<"Patient" | "Doctor">("Patient")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)
  const [error, setError] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email.trim() || !password.trim()) {
      setError("Provide both email and password")
      return
    }

    setIsSubmitting(true)
    
    // Simulate auth call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsLoggedIn(true)
    }, 1200)
  }

  if (isLoggedIn) {
    return (
      <div className="mx-auto max-w-md w-full px-4 py-20 text-center flex flex-col items-center justify-center space-y-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600 border border-green-500/20">
          <ShieldCheck className="h-9 w-9 animate-bounce" />
        </div>
        <h2 className="text-xl font-black text-foreground">Welcome Back!</h2>
        <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
          You have successfully logged in to your mock <span className="font-bold text-primary">{role}</span> profile account.
        </p>
        <Link
          href="/"
          className="text-xs font-semibold bg-primary text-white hover:bg-primary-hover px-6 py-2.5 rounded-lg shadow-sm"
        >
          Go to Homepage
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md w-full px-4 py-16 flex flex-col justify-center min-h-[500px]">
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 subtle-shadow space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white mx-auto shadow-md shadow-primary/20">
            <Activity className="h-5 w-5 animate-pulse" />
          </div>
          <h1 className="text-xl font-black text-foreground">Account Login</h1>
          <p className="text-xs text-muted-foreground">Welcome back to ZoomDoc directory</p>
        </div>

        {/* Role tabs */}
        <div className="flex bg-muted/40 p-1 rounded-lg border border-border/60">
          {(["Patient", "Doctor"] as const).map((r) => (
            <button
              key={r}
              onClick={() => { setRole(r); setError("") }}
              className={cn(
                "flex-1 text-center text-xs font-bold py-2 rounded-md transition-all cursor-pointer",
                role === r
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r === "Patient" ? "Patient Access" : "Doctor Portal"}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-xs text-red-500 font-bold bg-red-500/10 p-2.5 rounded-lg border border-red-500/25">{error}</p>}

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
              className="w-full bg-muted/20 border border-border focus:border-primary focus:bg-background rounded-lg px-3 py-2 text-xs font-semibold outline-hidden transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase flex items-center gap-1">
              <Lock className="h-3.5 w-3.5 text-primary" />
              <span>Password</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-muted/20 border border-border focus:border-primary focus:bg-background rounded-lg pl-3 pr-10 py-2 text-xs font-semibold outline-hidden transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={cn(
              "w-full text-center text-xs font-bold py-3 rounded-xl text-white shadow-md transition-all cursor-pointer",
              isSubmitting
                ? "bg-muted text-muted-foreground cursor-not-allowed shadow-none"
                : "bg-primary hover:bg-primary-hover shadow-primary/20"
            )}
          >
            {isSubmitting ? "Logging in..." : "Login to Profile"}
          </button>
        </form>

        {/* Footer info */}
        <div className="text-center pt-2 text-[11px] text-muted-foreground">
          <span>Don't have an account? </span>
          <Link href="/signup" className="text-primary font-bold hover:underline">
            Register now
          </Link>
        </div>

      </div>
    </div>
  )
}
