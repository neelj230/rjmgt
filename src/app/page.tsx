import Link from "next/link";
import { Phone, Shield, Wrench, Home } from "lucide-react";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeFadeIn } from "@/components/home/HomeFadeIn";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Properties Grid */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <HomeFadeIn>
            <h2 className="font-heading text-4xl md:text-5xl text-text">
              Our Properties
            </h2>
            <p className="text-text-muted text-lg mt-4 mb-16 max-w-2xl">
              Apartments and townhomes in Tigard, Beaverton, Portland, Newberg, and Canby.
              Something for everyone.
            </p>
          </HomeFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {properties.map((property, i) => (
              <HomeFadeIn key={property.slug} delay={i * 0.1}>
                <PropertyCard property={property} />
              </HomeFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-cream-dark py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <HomeFadeIn>
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl md:text-5xl text-text">
                Why Choose RJ Management
              </h2>
            </div>
          </HomeFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {[
              {
                icon: Shield,
                title: "Professional Management",
                desc: "Our properties are professionally managed with attentive, friendly on-site staff who care about your living experience.",
              },
              {
                icon: Wrench,
                title: "Well Maintained",
                desc: "We keep our properties in great condition with responsive maintenance and beautifully landscaped grounds.",
              },
              {
                icon: Home,
                title: "Great Locations",
                desc: "Conveniently located near MAX lines, shopping, restaurants, schools, and everything you need for daily life.",
              },
            ].map((item, i) => (
              <HomeFadeIn key={item.title} delay={i * 0.15}>
                <div className="bg-cream rounded-2xl p-10 text-center">
                  <div className="w-20 h-20 bg-forest-50 rounded-full flex items-center justify-center mx-auto">
                    <item.icon className="w-10 h-10 text-forest-500" />
                  </div>
                  <h3 className="font-heading text-2xl mt-6 text-text">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </HomeFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-forest-700 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-white">
            Ready to Find Your New Home?
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-xl mx-auto">
            Browse our properties or give us a call. We&apos;d love to help you find the
            perfect place.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center h-14 px-8 bg-copper-400 hover:bg-copper-600 text-white font-semibold text-lg rounded-full hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
            >
              Browse Properties
            </Link>
            <a
              href="tel:503-253-3525"
              className="inline-flex items-center justify-center h-14 px-8 border-2 border-white/30 hover:border-white/60 text-white font-semibold text-lg rounded-full transition-all duration-300"
            >
              <Phone className="mr-2 w-5 h-5" />
              503-253-3525
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
