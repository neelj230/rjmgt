"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

const properties = [
  {
    name: "Hawthorne Villa",
    city: "Tigard",
    slug: "hawthorne-villa",
    lat: 45.4237,
    lng: -122.7714,
  },
  {
    name: "Pinewood Station",
    address: "16300 E Burnside Street",
    city: "Portland",
    slug: "pinewood-station",
    lat: 45.5225,
    lng: -122.4858,
  },
  {
    name: "Valley Oaks",
    address: "3425 SW 170th Ave",
    city: "Beaverton",
    slug: "valley-oaks",
    lat: 45.4878,
    lng: -122.8356,
  },
  {
    name: "Burnside Firs",
    address: "17440 E. Burnside St.",
    city: "Portland",
    slug: "burnside-firs",
    lat: 45.5231,
    lng: -122.4739,
  },
  {
    name: "Cedar Terrace",
    address: "704 North Elliott Road",
    city: "Newberg",
    slug: "cedar-terrace",
    lat: 45.3071,
    lng: -122.959,
  },
  {
    name: "Canby Townhomes",
    address: "164 NE 4th Avenue",
    city: "Canby",
    slug: "canby-townhomes",
    lat: 45.2668,
    lng: -122.6918,
  },
  {
    name: "Trymax Apartments",
    city: "Portland",
    slug: "trymax-apartments",
    lat: 45.512,
    lng: -122.51,
  },
];

// Dynamically import the map to avoid SSR issues with Leaflet
const PropertyMap = dynamic(() => import("./PropertyMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] md:h-[450px] bg-cream-dark rounded-2xl flex items-center justify-center">
      <p className="text-text-muted">Loading map...</p>
    </div>
  ),
});

export function ServiceAreaMap() {
  return (
    <div className="bg-cream rounded-2xl border border-border p-6 md:p-12">
      <h2 className="font-heading text-3xl md:text-4xl text-text mb-4">
        Our Properties Across Portland Metro
      </h2>
      <p className="text-lg text-text-muted mb-8">
        We manage properties throughout the Portland, Oregon metropolitan area,
        from Beaverton and Tigard to East Portland, Newberg, and Canby.
      </p>

      {/* Interactive map with pins */}
      <div className="rounded-2xl overflow-hidden mb-10 border border-border">
        <PropertyMap properties={properties} />
      </div>

      {/* Property cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {properties.map((property) => (
          <Link
            key={property.slug}
            href={`/properties/${property.slug}`}
            className="flex items-start gap-3 p-4 rounded-xl bg-cream-dark hover:bg-forest-50 border border-transparent hover:border-forest-100 transition-all duration-200 group"
          >
            <MapPin className="w-5 h-5 text-copper-400 flex-shrink-0 mt-0.5" />
            <div className="min-w-0">
              <span className="font-heading text-base md:text-lg text-text group-hover:text-forest-700 transition-colors">
                {property.name}
              </span>
              <p className="text-sm text-text-muted mt-0.5 truncate">
                {property.address ? `${property.address}, ` : ""}
                {property.city}, OR
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
