import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

export default function CarpetCleaning() {
  return (
    <>
      <SEO
        title="Carpet Cleaning Sunshine Coast | Steam Cleaning & Stain Removal | Tru Best"
        description="Professional carpet steam cleaning on the Sunshine Coast. We remove stains, pet odours, and deep-set dirt so your carpets pass your end-of-lease inspection. Book today!"
        keywords="carpet cleaning sunshine coast, carpet steam cleaning, end of lease carpet cleaning, stain removal sunshine coast, pet odour carpet cleaning"
        ogImage="/assets/generated/service-carpet-cleaning.dim_800x500.jpg"
      />
      <main>
        <section
          className="relative py-20 bg-primary text-white"
          data-ocid="carpet-cleaning.section"
        >
          <div className="container max-w-7xl mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
                Carpet Cleaning Sunshine Coast
              </h1>
              <p className="text-white/80 text-lg">
                Professional steam cleaning that brings your carpets back to
                life — and passes your bond inspection.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div>
                <img
                  src="/assets/generated/service-carpet-cleaning.dim_800x500.jpg"
                  alt="Professional carpet steam cleaning in a Sunshine Coast home — Tru Best Bond Cleaning"
                  className="rounded-2xl shadow-card w-full object-cover"
                />
              </div>
              <div className="space-y-5">
                <h2 className="font-display font-bold text-2xl">
                  Why Your Carpets Need a Professional Clean
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Carpets collect years of dust, dirt, allergens, and stains.
                  When you move out of a rental property on the Sunshine Coast,
                  most landlords and property managers expect carpets to be
                  professionally steam cleaned as part of your end-of-lease
                  obligations. A standard vacuum just won't cut it.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  At Tru Best Bond Cleaning, we use hot water extraction (steam
                  cleaning) — the gold standard for carpet cleaning recommended
                  by most carpet manufacturers. Our powerful, truck-mounted
                  equipment reaches deep into carpet fibres to extract dirt,
                  bacteria, allergens, and odours that regular cleaning leaves
                  behind.
                </p>

                <h3 className="font-display font-bold text-xl">
                  Our Carpet Cleaning Process
                </h3>
                <div className="space-y-2">
                  {[
                    "Pre-inspection: We assess carpet condition and identify stains",
                    "Pre-treatment: Stain-specific pre-spray applied to problem areas",
                    "Hot water extraction: Deep steam clean removes embedded dirt",
                    "Stain treatment: Targeted removal of coffee, wine, pet stains",
                    "Pet odour neutralisation: Enzyme treatments for pet accidents",
                    "Fast drying: Carpets dry within 2–4 hours",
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
                  Stain & Odour Removal
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We tackle the toughest stains — red wine, coffee, mud, grease,
                  and pet accidents. Our professional-grade stain treatments and
                  enzyme-based odour neutralisers are far more effective than
                  anything you can buy at the supermarket. We treat each stain
                  individually for the best result.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If you have pets, their accidents can leave bacteria deep in
                  the carpet underlay. Our enzyme treatments break down these
                  organic compounds, eliminating odours at the source — not just
                  masking them with fragrance.
                </p>

                <h3 className="font-display font-bold text-xl">
                  Sunshine Coast's Carpet Care Experts
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  From beachside Noosa units to large family homes in Buderim,
                  we clean carpets across the entire Sunshine Coast. Our team
                  understands the local climate — Sunshine Coast's humidity can
                  encourage mould and mildew in carpets, so we use fast-drying
                  techniques to prevent these issues.
                </p>

                <Button
                  asChild
                  size="lg"
                  data-ocid="carpet-cleaning.primary_button"
                >
                  <Link to="/contact">Book Carpet Cleaning →</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
