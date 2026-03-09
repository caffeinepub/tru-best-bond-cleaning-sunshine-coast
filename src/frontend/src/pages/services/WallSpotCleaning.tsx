import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

export default function WallSpotCleaning() {
  return (
    <>
      <SEO
        title="Wall Spot Cleaning Sunshine Coast | Scuffs & Marks Removed | Tru Best"
        description="Professional wall spot cleaning on the Sunshine Coast. We remove scuffs, crayon, handprints, and general marks so your walls pass the end-of-lease inspection."
        keywords="wall spot cleaning sunshine coast, remove scuffs walls, wall cleaning end of lease, crayon removal walls, mark removal rental property sunshine coast"
      />
      <main>
        <section
          className="relative py-20 bg-primary text-white"
          data-ocid="wall-cleaning.section"
        >
          <div className="container max-w-7xl mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
                Wall Spot Cleaning Sunshine Coast
              </h1>
              <p className="text-white/80 text-lg">
                Scuffs, marks, and crayon — gone. Save thousands on repainting
                with our professional wall spot clean.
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
                  alt="Professional wall spot cleaning service by Tru Best Bond Cleaning Sunshine Coast — clean white walls in rental property"
                  className="rounded-2xl shadow-card w-full object-cover"
                />
              </div>
              <div className="space-y-5">
                <h2 className="font-display font-bold text-2xl">
                  Why Wall Spot Cleaning Can Save Your Bond
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Walls in rental properties cop a lot of wear and tear over the
                  years. Scuffs from furniture, handprints around light switches
                  and doors, crayon from the kids, and general marks from
                  everyday life all leave their mark. During a bond inspection,
                  these marks are noticed — and if significant, your landlord
                  can request a repaint at your expense.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Here's the good news: most wall marks don't require
                  repainting. Professional spot cleaning can remove the majority
                  of scuffs and marks, saving you the cost of a full repaint —
                  which can run into thousands of dollars for an entire home.
                </p>

                <h3 className="font-display font-bold text-xl">
                  What Our Wall Spot Clean Covers
                </h3>
                <div className="space-y-2">
                  {[
                    "Scuffs and scrapes from furniture movement",
                    "Handprints and fingerprints around light switches and doors",
                    "Crayon and pencil marks from children's artwork",
                    "Marker pen and pen marks on walls",
                    "General smudges and dirty marks from daily life",
                    "Grease marks in hallways and kitchen areas",
                    "Sticky residue from stickers and tape",
                    "Mould and mildew spots on walls and ceilings",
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
                  Cleaning vs Repainting: The Smart Choice
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  A full interior repaint of a 3-bedroom home on the Sunshine
                  Coast can cost $3,000 – $8,000. Professional wall spot
                  cleaning typically costs a fraction of that — and in most
                  cases, we achieve a result that satisfies your property
                  manager without a repaint being needed.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We use professional-grade Magic Erasers, specialist wall
                  cleaning solutions, and microfibre techniques to lift marks
                  without damaging paint. Our team knows exactly how much
                  pressure to use and which solutions are safe for different
                  paint types — flat, satin, semi-gloss, and more.
                </p>

                <h3 className="font-display font-bold text-xl">
                  When Painting IS Required
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We'll always be honest with you. If we inspect your walls and
                  believe the damage exceeds what spot cleaning can fix — for
                  example, deep scratches, large holes, or extensive crayon
                  damage — we'll let you know upfront and recommend a painter.
                  Our goal is to save you money and help you pass your
                  inspection, not charge for work that won't deliver results.
                </p>

                <Button
                  asChild
                  size="lg"
                  data-ocid="wall-cleaning.primary_button"
                >
                  <Link to="/contact">Book Wall Spot Cleaning →</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
