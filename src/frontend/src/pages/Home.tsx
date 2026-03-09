import { ContactForm } from "@/components/ContactForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bath,
  CheckCircle,
  Flame,
  Home as HomeIcon,
  Layers,
  Leaf,
  MapPin,
  Shield,
  Sparkles,
  Star,
  Users,
  Wind,
} from "lucide-react";

const services = [
  {
    icon: HomeIcon,
    title: "Bond Cleaning",
    desc: "Full end-of-lease clean to get your bond back, guaranteed.",
    href: "/services/bond-cleaning",
  },
  {
    icon: Layers,
    title: "Carpet Cleaning",
    desc: "Hot water extraction and stain removal for fresh, clean carpets.",
    href: "/services/carpet-cleaning",
  },
  {
    icon: Flame,
    title: "Oven Cleaning",
    desc: "Deep degrease of your oven, racks, and glass — sparkling clean.",
    href: "/services/oven-cleaning",
  },
  {
    icon: Wind,
    title: "Window Cleaning",
    desc: "Streak-free windows inside and out, tracks and sills included.",
    href: "/services/window-cleaning",
  },
  {
    icon: Bath,
    title: "Bathroom Cleaning",
    desc: "Grout, tiles, mirrors, and sanitary surfaces — thoroughly disinfected.",
    href: "/services/bathroom-cleaning",
  },
  {
    icon: Sparkles,
    title: "Wall Spot Cleaning",
    desc: "Scuffs, crayon, and marks removed to keep your walls spotless.",
    href: "/services/wall-spot-cleaning",
  },
];

const suburbs = [
  { name: "Noosa Heads", href: "/suburbs/noosa-heads" },
  { name: "Maroochydore", href: "/suburbs/maroochydore" },
  { name: "Caloundra", href: "/suburbs/caloundra" },
  { name: "Mooloolaba", href: "/suburbs/mooloolaba" },
  { name: "Kawana Waters", href: "/suburbs/kawana-waters" },
  { name: "Buderim", href: "/suburbs/buderim" },
  { name: "Nambour", href: "/suburbs/nambour" },
  { name: "Coolum Beach", href: "/suburbs/coolum-beach" },
  { name: "Sippy Downs", href: "/suburbs/sippy-downs" },
  { name: "Palmview", href: "/suburbs/palmview" },
  { name: "Peregian Beach", href: "/suburbs/peregian-beach" },
  { name: "Twin Waters", href: "/suburbs/twin-waters" },
] as const;

const testimonials = [
  {
    name: "Sarah M.",
    suburb: "Noosa Heads",
    text: "Tru Best Bond Cleaning did an absolutely amazing job on our 3-bed unit in Noosa. The oven looked brand new and we got every cent of our $2,200 bond back. Could not be happier!",
    rating: 5,
  },
  {
    name: "Jason & Priya K.",
    suburb: "Maroochydore",
    text: "We were stressed about our end-of-lease inspection, but these guys made it so easy. They cleaned every nook and cranny. The property manager was seriously impressed. 100% recommend!",
    rating: 5,
  },
  {
    name: "Michelle T.",
    suburb: "Caloundra",
    text: "Professional, punctual, and thorough. They even re-cleaned the bathroom tiles after I mentioned the agent wanted more attention there. No extra charge! Best bond cleaners on the Sunshine Coast.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      <SEO
        title="Tru Best Bond Cleaning Sunshine Coast | 100% Bond Back Guarantee"
        description="Sunshine Coast's most trusted bond cleaning service. Professional end-of-lease cleaning with 100% bond back guarantee. Serving Noosa, Maroochydore, Caloundra & all Sunshine Coast suburbs. Call 0488 841 883."
        keywords="bond cleaning sunshine coast, end of lease cleaning sunshine coast, bond clean noosa, bond clean maroochydore, carpet cleaning sunshine coast"
        ogImage="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
      />

      {/* Hero */}
      <section
        className="relative min-h-[600px] flex items-center"
        data-ocid="hero.section"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
            alt="Professional bond cleaning team in a spotlessly clean Sunshine Coast home — Tru Best Bond Cleaning"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="relative container max-w-7xl mx-auto px-4 py-20 text-white">
          <div className="max-w-2xl">
            <span className="inline-block bg-accent/90 text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
              🌟 Sunshine Coast's #1 Bond Cleaning Service
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              Sunshine Coast's Most Trusted Bond Cleaning Service
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              We clean your rental property from top to bottom so you get your
              full bond back — guaranteed. Professional, insured, eco-friendly
              cleaners ready to help you move out stress-free.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
                data-ocid="hero.primary_button"
              >
                <a href="#quote">Get a Free Quote</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
                data-ocid="hero.secondary_button"
              >
                <a href="tel:0488841883">📞 Call 0488 841 883</a>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/80">
              <span>✅ 100% Bond Back Guarantee</span>
              <span>✅ Fully Insured</span>
              <span>✅ Eco-Friendly Products</span>
              <span>✅ Same-Day Booking Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-16 bg-secondary" data-ocid="trust.section">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="font-display font-bold text-3xl text-center text-foreground mb-12">
            Why Sunshine Coast Renters Choose Tru Best
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "100% Bond Back Guarantee",
                desc: "If your agent isn't happy, we re-clean for free — no questions asked.",
              },
              {
                icon: CheckCircle,
                title: "Fully Insured",
                desc: "We're fully insured for your peace of mind. Your property is in safe hands.",
              },
              {
                icon: Users,
                title: "Experienced Local Team",
                desc: "Our cleaners know exactly what Sunshine Coast real estate agents expect.",
              },
              {
                icon: Leaf,
                title: "Eco-Friendly Products",
                desc: "We use safe, green cleaning products — great for kids, pets, and the planet.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="text-center border-0 shadow-card">
                <CardContent className="pt-8 pb-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">
                    {title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16" data-ocid="services.section">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-foreground mb-3">
              Our Cleaning Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              We offer a complete range of bond cleaning services to cover every
              corner of your rental property.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <Link
                key={svc.href}
                to={svc.href}
                data-ocid={`services.item.${i + 1}`}
                className="group"
              >
                <Card className="h-full border border-border hover:border-primary/40 hover:shadow-card transition-all duration-200">
                  <CardContent className="pt-6 pb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                      <svc.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                      {svc.desc}
                    </p>
                    <span className="text-primary text-sm font-medium inline-flex items-center gap-1">
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Suburbs We Serve */}
      <section className="py-16 bg-secondary" data-ocid="suburbs.section">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-foreground mb-3">
              Bond Cleaning Across the Sunshine Coast
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              We cover every major suburb on the Sunshine Coast. Click your
              suburb to find out more.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {suburbs.map((suburb, i) => (
              <Link
                key={suburb.href}
                to={suburb.href}
                data-ocid={`suburbs.item.${i + 1}`}
                className="group"
              >
                <div className="flex items-center gap-2 bg-background border border-border rounded-xl px-4 py-3 hover:border-primary/40 hover:shadow-sm transition-all duration-200">
                  <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {suburb.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-center text-muted-foreground text-sm mt-6">
            Not sure if we cover your area?{" "}
            <a
              href="tel:0488841883"
              className="text-primary font-medium hover:underline"
            >
              Call us on 0488 841 883
            </a>{" "}
            and we'll let you know.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section
        className="py-16 bg-primary text-white"
        data-ocid="how-it-works.section"
      >
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl mb-3">
              How It Works
            </h2>
            <p className="text-white/80 text-lg">
              Getting your bond back is simple with Tru Best Bond Cleaning
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Book Online",
                desc: "Fill in our quick quote form or give us a call. We'll confirm your booking and price within 2 hours.",
              },
              {
                step: "02",
                title: "We Clean",
                desc: "Our professional team arrives on time and cleans every inch of your property to real estate inspection standards.",
              },
              {
                step: "03",
                title: "Get Your Bond Back",
                desc: "Hand over the keys with confidence. If anything needs attention, we come back and re-clean — for free!",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="text-5xl font-display font-black text-white/20 mb-2">
                  {step}
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{title}</h3>
                <p className="text-white/80 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-secondary" data-ocid="testimonials.section">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-foreground mb-3">
              What Our Customers Say
            </h2>
            <p className="text-muted-foreground">
              Real reviews from real Sunshine Coast renters
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-0 shadow-card">
                <CardContent className="pt-6">
                  <div className="flex gap-0.5 mb-3">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  </div>
                  <p className="text-foreground/80 leading-relaxed mb-4 text-sm">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-muted-foreground text-xs">
                      {t.suburb}, Sunshine Coast
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16" data-ocid="faq.section">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-foreground mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Everything you need to know about bond cleaning on the Sunshine
              Coast
            </p>
          </div>
          <FAQAccordion />
        </div>
      </section>

      {/* Contact Form */}
      <section
        id="quote"
        className="py-16 bg-secondary"
        data-ocid="quote.section"
      >
        <div className="container max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl text-foreground mb-3">
              Get Your Free Quote
            </h2>
            <p className="text-muted-foreground">
              Tell us about your property and we'll send you a fast,
              no-obligation quote.
            </p>
          </div>
          <Card className="border-0 shadow-card">
            <CardContent className="pt-8">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
