import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { CheckCircle, MapPin, Phone, Star } from "lucide-react";

export interface SuburbData {
  name: string;
  slug: string;
  postcode: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  heroAlt: string;
  suburbAlt: string;
  intro: string;
  whyUs: string[];
  localInfo: string;
  propertyTypes: string;
  pricing: string;
  cta: string;
}

const services = [
  { label: "Bond Cleaning", href: "/services/bond-cleaning" },
  { label: "Carpet Cleaning", href: "/services/carpet-cleaning" },
  { label: "Oven Cleaning", href: "/services/oven-cleaning" },
  { label: "Window Cleaning", href: "/services/window-cleaning" },
  { label: "Bathroom Cleaning", href: "/services/bathroom-cleaning" },
  { label: "Wall Spot Cleaning", href: "/services/wall-spot-cleaning" },
];

export function SuburbPage({ suburb }: { suburb: SuburbData }) {
  return (
    <>
      <SEO
        title={suburb.seoTitle}
        description={suburb.seoDescription}
        keywords={suburb.seoKeywords}
        ogImage="/assets/generated/suburb-bond-cleaning-kitchen.dim_1200x500.jpg"
      />

      {/* Hero */}
      <section
        className="relative min-h-[420px] flex items-center"
        data-ocid="suburb.hero.section"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/generated/suburb-bond-cleaning-kitchen.dim_1200x500.jpg"
            alt={suburb.heroAlt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/75" />
        </div>
        <div className="relative container max-w-7xl mx-auto px-4 py-16 text-white">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-white/80 text-sm mb-3">
              <MapPin className="h-4 w-4" />
              <span>
                {suburb.name}, QLD {suburb.postcode}
              </span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl leading-tight mb-5">
              Bond Cleaning {suburb.name}
            </h1>
            <p className="text-lg text-white/90 mb-8 leading-relaxed">
              {suburb.intro}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
                data-ocid="suburb.primary_button"
              >
                <a href="/#quote">Get a Free Quote</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
                data-ocid="suburb.call_button"
              >
                <a href="tel:0488841883">
                  <Phone className="h-4 w-4 mr-2" />
                  0488 841 883
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 bg-secondary" data-ocid="suburb.why.section">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-8 text-center">
            Why {suburb.name} Renters Trust Tru Best Bond Cleaning
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {suburb.whyUs.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 bg-background rounded-xl p-4 shadow-sm"
              >
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Suburb Image + Local Info */}
      <section className="py-14" data-ocid="suburb.local.section">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <img
                src="/assets/generated/sunshine-coast-suburb-aerial.dim_1200x500.jpg"
                alt={suburb.suburbAlt}
                className="rounded-2xl w-full object-cover h-72"
              />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                Bond Cleaning in {suburb.name} — What You Need to Know
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                {suburb.localInfo}
              </p>
              <p className="text-foreground/80 leading-relaxed mb-4">
                {suburb.propertyTypes}
              </p>
              <p className="text-foreground/80 leading-relaxed">
                {suburb.pricing}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section
        className="py-10 bg-secondary"
        data-ocid="suburb.testimonial.section"
      >
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-0.5 mb-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className="h-5 w-5 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
          <blockquote className="text-lg text-foreground/80 italic mb-4 leading-relaxed">
            &ldquo;{suburb.cta}&rdquo;
          </blockquote>
          <p className="text-sm font-semibold text-foreground">
            Happy Customer — {suburb.name}
          </p>
        </div>
      </section>

      {/* Services Links */}
      <section className="py-14" data-ocid="suburb.services.section">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-8 text-center">
            All Cleaning Services in {suburb.name}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {services.map((svc, i) => (
              <Link
                key={svc.href}
                to={svc.href}
                data-ocid={`suburb.services.item.${i + 1}`}
                className="text-center bg-secondary border border-border rounded-xl py-4 px-3 hover:border-primary/40 hover:shadow-sm transition-all text-sm font-medium text-foreground hover:text-primary"
              >
                {svc.label}
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild size="lg" data-ocid="suburb.quote_button">
              <a href="/#quote">Get a Free Quote for {suburb.name}</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
