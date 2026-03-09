import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

export default function BondCleaning() {
  return (
    <>
      <SEO
        title="Bond Cleaning Sunshine Coast | 100% Bond Back Guarantee | Tru Best"
        description="Professional bond cleaning on the Sunshine Coast. We cover every room in your rental so you pass your end-of-lease inspection and get your full bond back. Book today!"
        keywords="bond cleaning sunshine coast, end of lease cleaning, exit cleaning, bond back guarantee, bond clean noosa maroochydore caloundra"
        ogImage="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
      />
      <main>
        <section
          className="relative py-20 bg-primary text-white"
          data-ocid="bond-cleaning.section"
        >
          <div className="container max-w-7xl mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
                Bond Cleaning Sunshine Coast
              </h1>
              <p className="text-white/80 text-lg leading-relaxed">
                Professional end-of-lease cleaning that gets you your bond back
                — 100% guaranteed.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div>
                <img
                  src="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
                  alt="Professional bond cleaning team cleaning a Sunshine Coast rental property — Tru Best Bond Cleaning"
                  className="rounded-2xl shadow-card w-full object-cover"
                />
              </div>
              <div className="space-y-5">
                <h2 className="font-display font-bold text-2xl">
                  What Is Bond Cleaning?
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Bond cleaning — also called end-of-lease cleaning or exit
                  cleaning — is a thorough clean of your entire rental property
                  when you move out. Your property manager will inspect the home
                  before they release your bond (security deposit), and if it's
                  not clean enough, they can legally deduct cleaning costs from
                  your bond money.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  At Tru Best Bond Cleaning Sunshine Coast, we take the stress
                  out of moving. Our experienced team cleans every area of your
                  property to real estate inspection standards — so you get your
                  full bond back, every time.
                </p>

                <h3 className="font-display font-bold text-xl pt-2">
                  What's Included in Our Bond Clean?
                </h3>
                <div className="space-y-2">
                  {[
                    "Kitchen: oven, stovetop, rangehood, cupboards inside & out, benchtops, sink",
                    "Bathrooms & toilets: tiles, grout, mirrors, shower screens, vanity",
                    "Bedrooms: wardrobes inside & out, skirting boards, windowsills",
                    "Living areas: fans, light fittings, power points, light switches",
                    "Windows: inside glass, tracks, and sills cleaned",
                    "Walls: spot cleaned for scuffs and marks",
                    "Floors: vacuumed and mopped throughout",
                    "Garage: swept and wiped down",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <h3 className="font-display font-bold text-xl pt-2">
                  Why Choose Professional Bond Cleaners?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  DIY cleaning rarely meets the standard your property manager
                  expects. Professional cleaners know exactly what inspectors
                  look for — and we use commercial-grade, eco-friendly products
                  to tackle stubborn grime, grease, and limescale that regular
                  products can't handle.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our bond-back guarantee means that if your agent identifies
                  any areas that need attention, we come back and re-clean —
                  completely free of charge. We don't just clean your property;
                  we give you peace of mind.
                </p>

                <h3 className="font-display font-bold text-xl pt-2">
                  Serving All Sunshine Coast Suburbs
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We service all suburbs across the Sunshine Coast including
                  Noosa, Maroochydore, Mooloolaba, Caloundra, Buderim, Kawana
                  Waters, Alexandra Headland, and more. We're local, we're
                  reliable, and we're ready to help you move out with
                  confidence.
                </p>

                <Button
                  asChild
                  size="lg"
                  className="mt-2"
                  data-ocid="bond-cleaning.primary_button"
                >
                  <Link to="/contact">Book Your Bond Clean Now →</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
