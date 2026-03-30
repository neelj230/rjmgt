"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const properties = [
  { name: "Hawthorne Villa", slug: "hawthorne-villa", city: "Tigard" },
  { name: "Pinewood Station", slug: "pinewood-station", city: "Portland" },
  { name: "Valley Oaks", slug: "valley-oaks", city: "Beaverton" },
  { name: "Burnside Firs", slug: "burnside-firs", city: "Portland" },
  { name: "Cedar Terrace", slug: "cedar-terrace", city: "Newberg" },
  { name: "Canby Townhomes", slug: "canby-townhomes", city: "Canby" },
  { name: "Trymax Apartments", slug: "trymax-apartments", city: "Portland" },
];

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/apply", label: "Apply" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm"
          : "bg-white"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5"
          >
            <Image
              src="/images/logo.png"
              alt="RJ Management"
              width={36}
              height={36}
              className="w-8 h-8 md:w-9 md:h-9"
            />
            <span className="font-heading text-2xl md:text-[1.7rem] text-text">
              RJ Management
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {/* Properties with hover dropdown */}
            <div className="relative group">
              <Link
                href="/properties"
                className="flex items-center gap-1 text-[15px] font-medium text-text-muted hover:text-text transition-colors"
              >
                Properties
                <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              {/* Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-xl shadow-xl border border-border/50 py-3 w-64">
                  {properties.map((property) => (
                    <Link
                      key={property.slug}
                      href={`/properties/${property.slug}`}
                      className="flex items-center justify-between px-5 py-2.5 hover:bg-cream-dark transition-colors"
                    >
                      <span className="text-sm text-text font-medium">
                        {property.name}
                      </span>
                      <span className="text-xs text-text-muted">
                        {property.city}
                      </span>
                    </Link>
                  ))}
                  <div className="border-t border-border mt-2 pt-2 px-5">
                    <Link
                      href="/properties"
                      className="block py-2 text-sm font-medium text-copper-400 hover:text-copper-600 transition-colors"
                    >
                      View All Properties
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Residents with hover dropdown */}
            <div className="relative group/res">
              <Link
                href="/residents"
                className="flex items-center gap-1 text-[15px] font-medium text-text-muted hover:text-text transition-colors"
              >
                Residents
                <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover/res:rotate-180" />
              </Link>
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover/res:opacity-100 group-hover/res:visible transition-all duration-200">
                <div className="bg-white rounded-xl shadow-xl border border-border/50 py-3 w-52">
                  <Link
                    href="/residents"
                    className="block px-5 py-2.5 text-sm text-text font-medium hover:bg-cream-dark transition-colors"
                  >
                    Resident Resources
                  </Link>
                  <a
                    href="https://pws.twa.rentmanager.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-5 py-2.5 text-sm text-text font-medium hover:bg-cream-dark transition-colors"
                  >
                    Pay Rent Online
                  </a>
                </div>
              </div>
            </div>

            {/* Other nav links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-text-muted hover:text-text transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Phone + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:503-253-3525"
              className="hidden sm:flex items-center gap-2 text-sm text-text-muted hover:text-text transition-colors"
            >
              <Phone className="w-4 h-4" />
              503-253-3525
            </a>
            <button
              className="md:hidden p-2 text-text"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-border">
          <Link
            href="/"
            className="font-heading text-xl text-text"
            onClick={() => setMobileMenuOpen(false)}
          >
            RJ Management
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 text-text-muted hover:text-text transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col px-6 pt-8 gap-1">
          <Link
            href="/properties"
            className="text-lg font-heading text-text py-3 border-b border-border hover:text-copper-400 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Properties
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-lg font-heading text-text py-3 border-b border-border hover:text-copper-400 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto absolute bottom-0 left-0 right-0 px-6 pb-8">
          <a
            href="tel:503-253-3525"
            className="flex items-center gap-3 text-text-muted hover:text-text transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="text-base font-medium">503-253-3525</span>
          </a>
        </div>
      </div>
    </header>
  );
}
