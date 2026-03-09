import { Link } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img
              src="/assets/generated/tru-best-logo-transparent.dim_300x100.png"
              alt="Tru Best Bond Cleaning Sunshine Coast"
              className="h-12 w-auto object-contain mb-4 brightness-0 invert"
            />
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Sunshine Coast's most trusted bond cleaning service. We help you
              get your full bond back — guaranteed.
            </p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link
                  to="/services/bond-cleaning"
                  data-ocid="footer.link"
                  className="hover:text-primary-foreground transition-colors"
                >
                  Bond Cleaning
                </Link>
              </li>
              <li>
                <Link
                  to="/services/carpet-cleaning"
                  data-ocid="footer.link"
                  className="hover:text-primary-foreground transition-colors"
                >
                  Carpet Cleaning
                </Link>
              </li>
              <li>
                <Link
                  to="/services/oven-cleaning"
                  data-ocid="footer.link"
                  className="hover:text-primary-foreground transition-colors"
                >
                  Oven Cleaning
                </Link>
              </li>
              <li>
                <Link
                  to="/services/window-cleaning"
                  data-ocid="footer.link"
                  className="hover:text-primary-foreground transition-colors"
                >
                  Window Cleaning
                </Link>
              </li>
              <li>
                <Link
                  to="/services/bathroom-cleaning"
                  data-ocid="footer.link"
                  className="hover:text-primary-foreground transition-colors"
                >
                  Bathroom Cleaning
                </Link>
              </li>
              <li>
                <Link
                  to="/services/wall-spot-cleaning"
                  data-ocid="footer.link"
                  className="hover:text-primary-foreground transition-colors"
                >
                  Wall Spot Cleaning
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a
                  href="tel:0488841883"
                  className="hover:text-primary-foreground transition-colors"
                >
                  0488 841 883
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 flex-shrink-0" />
                <a
                  href="https://wa.me/61488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.link"
                  className="hover:text-primary-foreground transition-colors"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>Sunshine Coast, QLD, Australia</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-primary-foreground/60">
          <p>
            © {year} Tru Best Bond Cleaning Sunshine Coast. All rights reserved.
          </p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
