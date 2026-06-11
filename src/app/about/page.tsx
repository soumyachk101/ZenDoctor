import * as React from "react"
import { ShieldAlert, Users, Award, Heart, CheckCircle2, Eye } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      {/* 1. Header Mission */}
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-primary uppercase tracking-wider">Our Mission</span>
        <h1 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
          Connecting Patients with Verified Healthcare
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          ZoomDoc was founded with a simple goal: to eliminate friction in finding doctor chambers and scheduling medical consultations in West Bengal.
        </p>
      </section>

      {/* 2. Impact Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-card border border-border p-6 rounded-2xl subtle-shadow text-center">
        <div>
          <p className="text-3xl font-black text-primary">50+</p>
          <h3 className="text-xs font-bold text-foreground mt-1.5 uppercase tracking-wide">Specialties Listed</h3>
          <p className="text-[10px] text-muted-foreground mt-1">Across Allopathy, Homeo & Ayurveda</p>
        </div>
        <div className="border-y sm:border-y-0 sm:border-x border-border py-4 sm:py-0">
          <p className="text-3xl font-black text-primary">10k+</p>
          <h3 className="text-xs font-bold text-foreground mt-1.5 uppercase tracking-wide">Appointments Made</h3>
          <p className="text-[10px] text-muted-foreground mt-1">Helping families stay healthy</p>
        </div>
        <div>
          <p className="text-3xl font-black text-primary">100%</p>
          <h3 className="text-xs font-bold text-foreground mt-1.5 uppercase tracking-wide">Verified Chambers</h3>
          <p className="text-[10px] text-muted-foreground mt-1">Timings and locations checked</p>
        </div>
      </section>

      {/* 3. Core Principles */}
      <section className="space-y-6">
        <h2 className="text-lg font-bold text-foreground text-center">Our Core Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: Award,
              title: "Verified by Experts",
              desc: "Every practitioner listing undergoes manual validation of medical registration licenses and active chamber coordinates."
            },
            {
              icon: Users,
              title: "Patients First",
              desc: "Booking appointments on ZoomDoc is completely free for patients. No convenience charges, no hidden fees."
            },
            {
              icon: Heart,
              title: "Local Chambers First",
              desc: "We focus on local individual clinics and small medical hubs rather than major corporate multi-chain hospitals."
            },
            {
              icon: Eye,
              title: "Timings Transparency",
              desc: "We display real consultation hours and days so you don't travel to a chamber only to find it closed."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-card border border-border p-5 rounded-xl flex gap-3 text-left">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/40 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-foreground">{item.title}</h3>
                <p className="text-[11px] text-muted-foreground mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quality verification explanation */}
      <section className="bg-muted/30 border border-border/60 p-6 sm:p-8 rounded-2xl space-y-4">
        <h2 className="text-base font-bold text-foreground">How We Verify Doctors</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Before any doctor profile goes live with a <span className="text-primary font-bold">Verified Check</span>, our operations team manually checks:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-foreground font-semibold">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4.5 w-4.5 text-primary shrink-0" />
            <span>State Medical Council Registration Card</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4.5 w-4.5 text-primary shrink-0" />
            <span>Academic degree certificate checks</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4.5 w-4.5 text-primary shrink-0" />
            <span>Active chamber timings validation</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4.5 w-4.5 text-primary shrink-0" />
            <span>Chamber physical address verification</span>
          </li>
        </ul>
      </section>

    </div>
  )
}
