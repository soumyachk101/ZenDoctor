import * as React from "react"

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-16 space-y-6 text-left">
      <h1 className="text-2xl font-black text-foreground border-b border-border pb-4">
        Privacy Policy
      </h1>
      <p className="text-xs text-muted-foreground">Last updated: June 11, 2026</p>

      <section className="space-y-3 pt-4">
        <h2 className="text-base font-bold text-foreground">1. Information We Collect</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          ZoomDoc collects basic personal details (patient names, phone numbers, and booking slots) purely to facilitate scheduling appointments at doctor chambers. We also collect licensing records, degrees, and coordinates for medical chamber managers applying for database listings.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-foreground">2. How We Use Information</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Patient coordinates are shared only with the selected doctor chamber to manage bookings. We do not sell, rent, or lease patient registration information or health notes to third-party advertisers or insurance agencies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-foreground">3. Security Measures</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          We use industry standard secure transmission protocols (HTTPS) and encrypt client details stored inside our mock databases to prevent unauthorized leaks or data tampering.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-foreground">4. Contact Information</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          For queries concerning user access corrections, deletion requests, or profile modifications, email our privacy desk at <strong className="text-foreground">privacy@zoomdoc.in</strong>.
        </p>
      </section>
    </div>
  )
}
