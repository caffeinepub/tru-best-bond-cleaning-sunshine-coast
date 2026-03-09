import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

export default function BathroomCleaning() {
  return (
    <>
      <SEO
        title="Bathroom Cleaning Sunshine Coast | Grout, Tiles & Disinfection | Tru Best"
        description="Professional bathroom and toilet cleaning on the Sunshine Coast. We clean grout, tiles, limescale, mirrors, and sanitary surfaces so your bathrooms pass inspection."
        keywords="bathroom cleaning sunshine coast, bathroom tile cleaning, grout cleaning, end of lease bathroom, toilet cleaning, limescale removal sunshine coast"
        ogImage="/assets/generated/service-bathroom-cleaning.dim_800x500.jpg"
      />
      <main>
        <section
          className="relative py-20 bg-primary text-white"
          data-ocid="bathroom-cleaning.section"
        >
          <div className="container max-w-7xl mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
                Bathroom &amp; Toilet Cleaning Sunshine Coast
              </h1>
              <p className="text-white/80 text-lg">
                Spotless, disinfected bathrooms that pass any landlord or real
                estate inspection.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div>
                <img
                  src="/assets/generated/service-bathroom-cleaning.dim_800x500.jpg"
                  alt="Sparkling clean bathroom professionally cleaned by Tru Best Bond Cleaning Sunshine Coast"
                  className="rounded-2xl shadow-card w-full object-cover"
                />
              </div>
              <div className="space-y-5">
                <h2 className="font-display font-bold text-2xl">
                  The Most Scrutinised Area in a Bond Inspection
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Bathrooms and toilets are the most closely inspected areas in
                  any end-of-lease inspection. Property managers check every
                  corner — tiles, grout, shower screens, vanity, mirrors, taps,
                  toilet bowl, and seat. Soap scum, mould, mildew, limescale,
                  and staining are among the most common reasons bonds are
                  withheld.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Tru Best Bond Cleaning's professional bathroom cleaning
                  service tackles all of these issues head-on. We use
                  professional-grade, eco-friendly disinfectants and specialised
                  tile and grout cleaners that cut through years of build-up in
                  a single visit.
                </p>

                <h3 className="font-display font-bold text-xl">
                  Our Bathroom Cleaning Checklist
                </h3>
                <div className="space-y-2">
                  {[
                    "Shower: tiles, walls, floor, screen, and door seals — all soap scum removed",
                    "Bathtub: scrubbed and polished, taps and overflow cleaned",
                    "Toilet: bowl, seat, lid, cistern, and base all disinfected",
                    "Vanity and sink: tap, drain, surfaces, and underside cleaned",
                    "Mirrors: streak-free clean from edge to edge",
                    "Tiles and grout: grout lines cleaned and brightened",
                    "Exhaust fan: cover removed and cleaned of dust build-up",
                    "Towel rails, toilet roll holders: wiped and polished",
                    "Floor tiles: mopped with disinfectant solution",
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
                  Limescale & Mould Removal
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  The Sunshine Coast's warm, humid climate creates ideal
                  conditions for mould and mildew growth in bathrooms. We use
                  professional antifungal treatments to kill mould at the root
                  and prevent it from coming back. For limescale on taps, shower
                  heads, and tiles, we apply professional descalers that
                  dissolve mineral deposits without scratching surfaces.
                </p>

                <h3 className="font-display font-bold text-xl">
                  Safe, Eco-Friendly Disinfection
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We use TGA-approved disinfectants that kill 99.9% of bacteria
                  and viruses on sanitary surfaces. Our products are
                  eco-friendly, biodegradable, and safe for children, pets, and
                  the environment — because we care about the Sunshine Coast
                  community we live and work in.
                </p>

                <Button
                  asChild
                  size="lg"
                  data-ocid="bathroom-cleaning.primary_button"
                >
                  <Link to="/contact">Book Bathroom Cleaning →</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
