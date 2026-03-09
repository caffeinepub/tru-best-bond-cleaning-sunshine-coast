import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/bond-cleaning" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-xs">
      <nav className="container max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" data-ocid="nav.link" className="flex items-center gap-2">
          <img
            src="/assets/generated/tru-best-logo-transparent.dim_300x100.png"
            alt="Tru Best Bond Cleaning Sunshine Coast logo"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                data-ocid="nav.link"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.href
                    ? "text-primary font-semibold"
                    : "text-foreground/70"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:0488841883"
            className="text-sm font-medium text-primary hover:underline"
          >
            📞 0488 841 883
          </a>
          <Button asChild size="sm" data-ocid="nav.primary_button">
            <Link to="/contact">Get a Free Quote</Link>
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden border-t border-border bg-white px-4 pb-4">
          <ul className="flex flex-col gap-3 pt-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  data-ocid="nav.link"
                  className="block text-sm font-medium py-2 text-foreground hover:text-primary"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Button asChild className="w-full" data-ocid="nav.primary_button">
                <Link to="/contact" onClick={() => setOpen(false)}>
                  Get a Free Quote
                </Link>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
