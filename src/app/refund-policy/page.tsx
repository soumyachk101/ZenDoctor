import * as React from "react"

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-16 space-y-6 text-left">
      <h1 className="text-2xl font-black text-foreground border-b border-border pb-4">
        Refund & Cancellation Policy
      </h1>
      <p className="text-xs text-muted-foreground">Last updated: June 11, 2026</p>

      <section className="space-y-3 pt-4">
        <h2 className="text-base font-bold text-foreground">1. Patient Appointments</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Finding doctors and booking chamber slots on ZoomDoc is completely free for patients. There are no convenience fees charged online. Patients pay consultation fees directly to the doctor chamber desk upon arrival. Therefore, no appointment refunds are handled by this platform.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-foreground">2. Appointment Cancellations</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          If a patient needs to reschedule or cancel a booking, we request doing so at least 4 hours before the visiting time. This allows other waiting patients to utilize the clinic slot. Cancellations can be triggered via email links or telephone support.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-foreground">3. Doctor Listing Subscriptions</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          For practitioners who upgrade to premium visibility features, subscription cancellations can be made at any point. Upgraded listings remain active until the billing cycle ends. We do not provide prorated refunds for partial month cycles.
        </p>
      </section>
    </div>
  )
}
