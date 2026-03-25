import Link from "next/link";
import Image from "next/image";
import { MapPin, Building2 } from "lucide-react";
import type { Property } from "@/types/property";

export function PropertyCard({ property }: { property: Property }) {
  const heroImage = property.images[0];

  return (
    <Link href={`/properties/${property.slug}`} className="group block">
      <article className="bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          {heroImage ? (
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-cream-dark flex items-center justify-center">
              <Building2 className="w-16 h-16 text-forest-500/30" />
            </div>
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
          {/* Property name on image */}
          <h3
            className="absolute bottom-4 left-5 right-5 font-heading text-2xl text-white"
            style={{ textShadow: "0 1px 3px rgba(0,0,0,0.4)" }}
          >
            {property.name}
          </h3>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-1.5 text-text-muted text-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {property.address.city}, {property.address.state}
            </span>
          </div>
          <p className="text-text font-semibold text-lg mt-1">
            {property.pricing.displayText}
          </p>
          {property.units.length > 0 && (
            <p className="text-text-muted text-sm mt-1">
              {property.units.map((u) => u.label).join(" / ")}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}
