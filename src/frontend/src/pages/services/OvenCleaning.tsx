import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

export default function OvenCleaning() {
  return (
    <>
      <SEO
        title="Oven Cleaning Sunshine Coast | Deep Clean & Degreasing | Tru Best"
        description="Professional oven cleaning on the Sunshine Coast. We degrease your oven, racks, glass door, and stovetop so your kitchen passes the landlord inspection. Book today!"
        keywords="oven cleaning sunshine coast, professional oven cleaning, deep clean oven, end of lease oven cleaning, oven degreasing sunshine coast"
        ogImage="/assets/generated/service-oven-cleaning.dim_800x500.jpg"
      />
      <main>
        <section
          className="relative py-20 bg-primary text-white"
          data-ocid="oven-cleaning.section"
        >
          <div className="container max-w-7xl mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
                Oven Cleaning Sunshine Coast
              </h1>
              <p className="text-white/80 text-lg">
                A spotlessly clean oven is one of the first things landlords
                check. We make it shine.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div>
                <img
                  src="/assets/generated/service-oven-cleaning.dim_800x500.jpg"
                  alt="Sparkling clean oven after professional deep cleaning by Tru Best Bond Cleaning Sunshine Coast"
                  className="rounded-2xl shadow-card w-full object-cover"
                />
              </div>
              <div className="space-y-5">
                <h2 className="font-display font-bold text-2xl">
                  Why Oven Cleaning Matters for Your Bond
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  The oven is one of the most closely inspected items during a
                  bond inspection. Landlords and property managers specifically
                  look at the oven because grease and food build-up is a common
                  reason bonds get held back. Even if the rest of your property
                  is spotless, a dirty oven can cost you hundreds of dollars
                  from your bond.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  At Tru Best Bond Cleaning, our oven cleaning service uses
                  professional-grade, fume-free degreasers that dissolve
                  baked-on grease and carbon deposits — the kind that normal
                  oven cleaners from the supermarket simply can't touch. We
                  treat the entire oven, not just the visible surfaces.
                </p>

                <h3 className="font-display font-bold text-xl">
                  What We Clean in Your Oven
                </h3>
                <div className="space-y-2">
                  {[
                    "Oven cavity: walls, ceiling, and floor — all grease and carbon removed",
                    "Oven racks: soaked and scrubbed to remove all baked-on residue",
                    "Oven door glass: inner and outer panels crystal clear",
                    "Seal and door frame: often overlooked, always included in our clean",
                    "Stovetop and burners: degreased and polished",
                    "Rangehood filters: soaked and cleaned to remove grease build-up",
                    "Grill and broiler pan: thoroughly cleaned and dried",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <h3 className="font-display font-bold text-xl">
                  Our Fume-Free Cleaning Method
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We use eco-friendly, non-caustic, fume-free degreasers that
                  are safe for your family and pets. Many supermarket oven
                  cleaners contain harsh chemicals like caustic soda that leave
                  strong fumes — our products deliver a superior result without
                  the dangerous chemicals.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The grease is broken down chemically and removed, leaving
                  every surface sparkling. We finish by wiping everything down
                  with food-safe products so your oven is clean and safe to use
                  immediately after our visit.
                </p>

                <h3 className="font-display font-bold text-xl">
                  Sunshine Coast Oven Cleaning Specialists
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you have a conventional oven, a pyrolytic
                  self-cleaning oven (that needs attention around its seals and
                  glass), a built-in wall oven, or a freestanding cooker, our
                  team has the experience and the right products to get it
                  spotless. We service all oven brands including Westinghouse,
                  Fisher & Paykel, Smeg, Bosch, and more.
                </p>

                <Button
                  asChild
                  size="lg"
                  data-ocid="oven-cleaning.primary_button"
                >
                  <Link to="/contact">Book Oven Cleaning →</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
