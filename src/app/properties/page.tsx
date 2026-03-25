import type { Metadata } from "next";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/properties/PropertyCard";

export const metadata: Metadata = {
  title: "Our Properties",
  description:
    "Browse apartments and townhomes across the Portland, Oregon metro area. Properties in Tigard, Beaverton, Portland, Newberg, and Canby.",
};

export default function PropertiesPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-text tracking-tight">
            Our Properties
          </h1>
          <p className="mt-5 text-lg text-text-muted max-w-2xl mx-auto">
            Find your next home. We have apartments and townhomes across the
            Portland metro area, from studios to 3-bedroom units.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {properties.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
