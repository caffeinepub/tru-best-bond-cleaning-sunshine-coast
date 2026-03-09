import { ContactForm } from "@/components/ContactForm";
import { SEO } from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Tru Best Bond Cleaning Sunshine Coast | Free Quote"
        description="Get a free bond cleaning quote for your Sunshine Coast property. Call 0488 841 883 or fill in our online form. Fast response guaranteed."
        keywords="contact bond cleaning sunshine coast, book bond clean, bond cleaning quote, 0488841883"
      />
      <main>
        <section
          className="py-16 bg-primary text-white"
          data-ocid="contact.section"
        >
          <div className="container max-w-4xl mx-auto px-4 text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Get Your Free Quote
            </h1>
            <p className="text-white/80 text-lg">
              Tell us about your property and we'll send you a fast,
              no-obligation quote — usually within 2 hours!
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h2 className="font-display font-bold text-xl">Get In Touch</h2>
                {[
                  {
                    icon: Phone,
                    title: "Call Us",
                    value: "0488 841 883",
                    href: "tel:0488841883",
                    ocid: "contact.link",
                  },
                  {
                    icon: MessageCircle,
                    title: "WhatsApp",
                    value: "Chat with us instantly",
                    href: "https://wa.me/61488841883",
                    ocid: "contact.link",
                  },
                  {
                    icon: MapPin,
                    title: "Service Area",
                    value: "All Sunshine Coast Suburbs",
                    href: null,
                    ocid: "",
                  },
                  {
                    icon: Clock,
                    title: "Hours",
                    value: "7 days a week, 7am – 7pm",
                    href: null,
                    ocid: "",
                  },
                ].map(({ icon: Icon, title, value, href, ocid }) => (
                  <Card key={title} className="border border-border">
                    <CardContent className="pt-4 pb-4 flex items-center gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{title}</p>
                        {href ? (
                          <a
                            href={href}
                            target={
                              href.startsWith("http") ? "_blank" : undefined
                            }
                            rel={
                              href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="font-medium text-sm hover:text-primary transition-colors"
                            data-ocid={ocid}
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="font-medium text-sm">{value}</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="lg:col-span-2">
                <Card className="border-0 shadow-card">
                  <CardContent className="pt-8">
                    <ContactForm />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
