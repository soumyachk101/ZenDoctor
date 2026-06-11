import * as React from "react"

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-16 space-y-6 text-left">
      <h1 className="text-2xl font-black text-foreground border-b border-border pb-4">
        Terms & Conditions
      </h1>
      <p className="text-xs text-muted-foreground">Last updated: June 11, 2026</p>

      <section className="space-y-3 pt-4">
        <h2 className="text-base font-bold text-foreground">1. User Agreement</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          By browsing ZoomDoc, patients agree to attend scheduled appointments at the designated doctor chambers on time. Repeated booking failures or "no-shows" may result in temporary suspension of patient profiles.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-foreground">2. Practitioner Listings</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Healthcare providers listing their chambers must provide accurate visiting hours, consultation fees, and qualification certificates. ZoomDoc reserves the right to delete listing profiles containing falsified registration details.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-foreground">3. Liability Disclaimer</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          ZoomDoc operates purely as a discovery listing portal. We do not provide clinical advice, nor are we liable for medical treatments, prescription outcomes, or disputes between practitioners and patients at physical chambers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-foreground">4. Code of Conduct</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          All users must interact with doctors and support staff professionally. Using profane languages or submitting spam details on booking forms is strictly prohibited.
        </p>
      </section>
    </div>
  )
}
