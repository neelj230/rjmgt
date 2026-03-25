import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

const properties = [
  { name: "Hawthorne Villa", slug: "hawthorne-villa" },
  { name: "Pinewood Station", slug: "pinewood-station" },
  { name: "Valley Oaks", slug: "valley-oaks" },
  { name: "Burnside Firs", slug: "burnside-firs" },
  { name: "Cedar Terrace", slug: "cedar-terrace" },
  { name: "Canby Townhomes", slug: "canby-townhomes" },
  { name: "Trymax Apartments", slug: "trymax-apartments" },
];

const quickLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/residents", label: "Residents" },
  { href: "/apply", label: "Apply" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-cream-dark border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-16 md:py-20">
        {/* Top: Logo + Tagline */}
        <div className="mb-12 md:mb-16">
          <Link href="/" className="font-heading text-2xl text-text">
            RJ Management
          </Link>
          <p className="mt-3 text-text-muted max-w-md leading-relaxed">
            Quality rental homes across the Portland metro area. Simple,
            affordable, and well-maintained living for our residents.
          </p>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Properties */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-5">
              Properties
            </h4>
            <ul className="flex flex-col gap-3">
              {properties.map((property) => (
                <li key={property.slug}>
                  <Link
                    href={`/properties/${property.slug}`}
                    className="text-text-muted hover:text-text transition-colors text-[15px]"
                  >
                    {property.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-muted hover:text-text transition-colors text-[15px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://pws.twa.rentmanager.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-text transition-colors text-[15px]"
                >
                  Pay Rent
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-5">
              Contact
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href="tel:503-253-3525"
                className="flex items-center gap-3 text-text-muted hover:text-text transition-colors text-[15px]"
              >
                <Phone className="w-4 h-4 shrink-0 text-copper-400" />
                503-253-3525
              </a>
              <div className="flex items-start gap-3 text-text-muted text-[15px]">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-copper-400" />
                <span>Portland, Oregon</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar — slightly darker for contrast */}
      <div className="border-t border-border bg-[#EBE6DC]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-6">
          <p className="text-text-muted text-center text-sm">
            &copy; {new Date().getFullYear()} RJ Management LLC. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
