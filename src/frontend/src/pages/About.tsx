import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <>
      <SEO
        title="About Tru Best Bond Cleaning Sunshine Coast | Local Experts"
        description="Learn about Tru Best Bond Cleaning — Sunshine Coast's trusted local bond cleaning team. Fully insured, experienced, and passionate about helping renters get their bond back."
        keywords="about tru best bond cleaning, sunshine coast bond cleaners, local cleaning company"
      />
      <main>
        {/* Hero */}
        <section
          className="relative py-20 bg-primary text-white"
          data-ocid="about.section"
        >
          <div className="container max-w-7xl mx-auto px-4 text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              About Tru Best Bond Cleaning
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              We're your local Sunshine Coast bond cleaning specialists —
              passionate, professional, and committed to getting your full bond
              back.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
                  alt="Tru Best Bond Cleaning team cleaning a Sunshine Coast rental property"
                  className="rounded-2xl shadow-card w-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl mb-4">
                  Who We Are
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Tru Best Bond Cleaning is a locally owned and operated
                  cleaning company right here on the beautiful Sunshine Coast,
                  Queensland. We started because we saw how many renters were
                  losing their bonds due to poor cleaning — and we knew we could
                  do better.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our team of experienced, background-checked cleaners knows
                  exactly what Sunshine Coast property managers and landlords
                  look for during end-of-lease inspections. We work to REIQ and
                  real estate cleaning checklists, so nothing gets missed.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We're proud to have helped hundreds of Sunshine Coast renters
                  — from Noosa to Caloundra, Maroochydore to Buderim — walk away
                  from their rental with their full bond in hand.
                </p>
                <div className="space-y-2">
                  {[
                    "100% Bond Back Guarantee on every job",
                    "Fully insured (Public Liability)",
                    "Police-checked, trained cleaning professionals",
                    "Eco-friendly, pet-safe cleaning products",
                    "Available 7 days a week including weekends",
                    "Same-day and emergency bookings welcome",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <Button
                  asChild
                  className="mt-6"
                  data-ocid="about.primary_button"
                >
                  <Link to="/contact">Book Your Bond Clean Today</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container max-w-5xl mx-auto px-4">
            <h2 className="font-display font-bold text-2xl text-center mb-8">
              Our Service Areas
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {[
                "Noosa Heads",
                "Noosaville",
                "Tewantin",
                "Cooroy",
                "Maroochydore",
                "Mooloolaba",
                "Alexandra Headland",
                "Buderim",
                "Kawana Waters",
                "Bokarina",
                "Wurtulla",
                "Birtinya",
                "Caloundra",
                "Golden Beach",
                "Pelican Waters",
                "Landsborough",
              ].map((suburb) => (
                <Card key={suburb} className="border border-border">
                  <CardContent className="py-3 px-4 text-center text-sm font-medium">
                    {suburb}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
