import { FAQAccordion } from "@/components/FAQAccordion";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export default function FAQ() {
  return (
    <>
      <SEO
        title="Bond Cleaning FAQ — Sunshine Coast | Tru Best Bond Cleaning"
        description="Answers to all your bond cleaning questions. How much does bond cleaning cost? What's included? How to choose a bond cleaner? All answered here."
        keywords="bond cleaning faq, bond clean cost sunshine coast, end of lease cleaning questions, how much bond cleaning"
      />
      <main>
        <section
          className="py-16 bg-primary text-white"
          data-ocid="faq.section"
        >
          <div className="container max-w-4xl mx-auto px-4 text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Bond Cleaning FAQs
            </h1>
            <p className="text-white/80 text-lg">
              Everything you need to know about bond cleaning on the Sunshine
              Coast — answered simply.
            </p>
          </div>
        </section>
        <section className="py-16">
          <div className="container max-w-4xl mx-auto px-4">
            <FAQAccordion />
            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-4">
                Still have questions? We're here to help!
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button asChild data-ocid="faq.primary_button">
                  <Link to="/contact">Get a Free Quote</Link>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  data-ocid="faq.secondary_button"
                >
                  <a href="tel:0488841883">Call 0488 841 883</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
