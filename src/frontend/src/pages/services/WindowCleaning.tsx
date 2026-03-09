import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

export default function WindowCleaning() {
  return (
    <>
      <SEO
        title="Window Cleaning Sunshine Coast | Streak-Free Inside & Out | Tru Best"
        description="Professional window cleaning on the Sunshine Coast. Streak-free results inside and out, including tracks and sills. Perfect for bond and end-of-lease inspections."
        keywords="window cleaning sunshine coast, streak free window cleaning, end of lease window cleaning, professional window cleaner, window tracks sills sunshine coast"
        ogImage="/assets/generated/service-window-cleaning.dim_800x500.jpg"
      />
      <main>
        <section
          className="relative py-20 bg-primary text-white"
          data-ocid="window-cleaning.section"
        >
          <div className="container max-w-7xl mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
                Window Cleaning Sunshine Coast
              </h1>
              <p className="text-white/80 text-lg">
                Crystal-clear, streak-free windows — inside and out — that make
                your property sparkle.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div>
                <img
                  src="/assets/generated/service-window-cleaning.dim_800x500.jpg"
                  alt="Professional streak-free window cleaning service by Tru Best Bond Cleaning on the Sunshine Coast"
                  className="rounded-2xl shadow-card w-full object-cover"
                />
              </div>
              <div className="space-y-5">
                <h2 className="font-display font-bold text-2xl">
                  Clean Windows Make a Big First Impression
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  On the Sunshine Coast, we're blessed with beautiful sunshine —
                  but that same bright sunlight makes dirty windows stand out
                  like a sore thumb during a property inspection. Dirty, streaky
                  windows are one of the most common reasons landlords flag
                  issues during bond inspections.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  At Tru Best Bond Cleaning, our window cleaning team uses
                  professional squeegees, eco-friendly glass cleaning solutions,
                  and microfibre cloths to achieve a streak-free, crystal-clear
                  finish on every window. We clean inside and outside, and we
                  don't forget the tracks and sills where dirt loves to hide.
                </p>

                <h3 className="font-display font-bold text-xl">
                  What Our Window Cleaning Includes
                </h3>
                <div className="space-y-2">
                  {[
                    "All interior window glass — streak-free professional clean",
                    "All exterior window glass — including any sea-salt build-up",
                    "Window tracks — vacuumed and wiped to remove grime and dead insects",
                    "Window sills — wiped down and dust-free",
                    "Fly screens — removed, washed, and replaced",
                    "Sliding door glass and tracks — thoroughly cleaned",
                    "Mirrors throughout the property — included at no extra charge",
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
                  The Sunshine Coast Window Challenge
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Living near the coast comes with amazing lifestyle benefits —
                  but salt spray from sea breezes can leave a white film on
                  windows that regular glass cleaner just smears around. Our
                  team uses specialised solutions designed to cut through salt
                  and mineral deposits for a perfectly clear result.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We also deal with the famous Sunshine Coast dust and pollen
                  that can coat windows and fly screens. Our thorough process
                  ensures every window in your property meets real estate
                  inspection standards.
                </p>

                <h3 className="font-display font-bold text-xl">
                  Fully Covered Under Our Bond-Back Guarantee
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our window cleaning service is included as part of our full
                  bond clean, or you can book it as a standalone service. Either
                  way, it's covered by our 100% bond-back guarantee — if your
                  property manager isn't satisfied, we come back and make it
                  right, no extra cost.
                </p>

                <Button
                  asChild
                  size="lg"
                  data-ocid="window-cleaning.primary_button"
                >
                  <Link to="/contact">Book Window Cleaning →</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
