"use client"

import * as React from "react"
import { Mail, Phone, MapPin, CheckCircle2, MessageSquare, Send } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export default function ContactPage() {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [subject, setSubject] = React.useState("")
  const [message, setMessage] = React.useState("")

  // Form states
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)
  const [errors, setErrors] = React.useState<{ [key: string]: string }>({})

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {}
    if (!name.trim()) tempErrors.name = "Your name is required"
    if (!email.trim() || !email.includes("@")) tempErrors.email = "Provide a valid email address"
    if (!subject.trim()) tempErrors.subject = "Subject description is required"
    if (!message.trim()) tempErrors.message = "Message text is required"

    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    
    // Simulate inquiry submit
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 1200)
  }

  const handleReset = () => {
    setIsSuccess(false)
    setName("")
    setEmail("")
    setSubject("")
    setMessage("")
    setErrors({})
  }

  return (
    <div className="mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <section className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-primary uppercase tracking-wider">Contact Us</span>
        <h1 className="text-3xl font-black text-foreground tracking-tight">
          We'd love to hear from you
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Need support regarding doctor booking, doctor registration profiles, or clinic listings? Send us a message and our support team will respond within 24 hours.
        </p>
      </section>

      {/* Grid: Details on Left, Message Form on Right */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left side: details cards */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-card border border-border p-5 rounded-2xl subtle-shadow space-y-4">
            <h2 className="text-sm font-bold text-foreground">Support Center</h2>
            
            <div className="space-y-4 pt-2">
              <div className="flex gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/40 text-primary">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-foreground">Support Helpline</h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5">+91 33 2455 7890</p>
                  <p className="text-[9px] text-primary/80 font-bold uppercase tracking-wider mt-1">10:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/40 text-primary">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-foreground">Inquiries Email</h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5">support@zoomdoc.in</p>
                </div>
              </div>

              <div className="flex gap-3 text-left">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/40 text-primary">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-foreground">Office Location</h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">
                    Salt Lake Sector V, Kolkata, West Bengal, 700091
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side form */}
        <div className="md:col-span-2">
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 subtle-shadow min-h-[400px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <h2 className="text-base font-bold text-foreground pb-2.5 border-b border-border">Send Message</h2>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Your Full Name</label>
                      <input
                        type="text"
                        placeholder="Amit Roy"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.name ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.name && <p className="text-[10px] text-red-500 font-bold">{errors.name}</p>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Email Address</label>
                      <input
                        type="email"
                        placeholder="amit@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={cn(
                          "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                          errors.email ? "border-red-500" : "border-border focus:border-primary"
                        )}
                      />
                      {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Message Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Profile details updating issue"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className={cn(
                        "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                        errors.subject ? "border-red-500" : "border-border focus:border-primary"
                      )}
                    />
                    {errors.subject && <p className="text-[10px] text-red-500 font-bold">{errors.subject}</p>}
                  </div>

                  {/* Message body */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-wide text-muted-foreground uppercase">Your Inquiry Message</label>
                    <textarea
                      rows={4}
                      placeholder="Type details of your request here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={cn(
                        "w-full bg-muted/20 border rounded-lg px-3 py-2 text-xs font-semibold focus:bg-background outline-hidden transition-colors",
                        errors.message ? "border-red-500" : "border-border focus:border-primary"
                      )}
                    />
                    {errors.message && <p className="text-[10px] text-red-500 font-bold">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "w-full text-center text-xs font-bold py-3.5 rounded-xl text-white shadow-md transition-all cursor-pointer flex items-center justify-center gap-2",
                      isSubmitting
                        ? "bg-muted text-muted-foreground cursor-not-allowed shadow-none"
                        : "bg-primary hover:bg-primary-hover shadow-primary/20"
                    )}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{isSubmitting ? "Sending inquiry..." : "Send Message"}</span>
                  </button>
                </motion.form>
              ) : (
                /* Success screen */
                <motion.div
                  key="contact-success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8 space-y-4 flex flex-col items-center justify-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 text-green-600 border border-green-500/20">
                    <CheckCircle2 className="h-8 w-8 animate-bounce" />
                  </div>
                  <h3 className="text-lg font-black text-foreground">Message Dispatched!</h3>
                  <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
                    Thank you, <span className="text-primary font-bold">{name}</span>. Your ticket has been registered. Our support executives will get back to you shortly at <span className="font-bold text-foreground">{email}</span>.
                  </p>
                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold bg-primary text-white hover:bg-primary-hover px-5 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                  >
                    Send Another Message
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
