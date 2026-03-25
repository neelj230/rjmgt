import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MapPin,
  DollarSign,
  Bed,
  Bath,
  Ruler,
  ArrowLeft,
  FileText,
  CheckCircle2,
  School,
  Info,
} from "lucide-react";
import { properties } from "@/data/properties";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { AmenityList } from "@/components/properties/AmenityList";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: property.name,
    description: property.tagline,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);
  if (!property) notFound();

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Breadcrumb */}
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-text-muted hover:text-text text-sm hover:underline mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Properties
        </Link>

        {/* Gallery */}
        <PropertyGallery
          images={property.images}
          propertyName={property.name}
        />

        {/* Title Area */}
        <div className="mt-8">
          <h1 className="font-heading text-4xl md:text-5xl text-text">
            {property.name}
          </h1>
          <div className="flex items-center gap-2 mt-3 text-text-muted text-lg">
            <MapPin className="w-5 h-5 text-text-muted" />
            {property.address.street && `${property.address.street}, `}
            {property.address.city}, {property.address.state}{" "}
            {property.address.zip}
          </div>
          <p className="mt-3 text-2xl font-heading text-forest-500">
            {property.pricing.displayText}
          </p>
        </div>

        {/* Content Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Quick Facts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {property.units.map((unit) => (
                <div
                  key={unit.label}
                  className="bg-cream-dark rounded-2xl p-5 text-center"
                >
                  <Bed className="w-6 h-6 text-forest-500 mx-auto" />
                  <p className="mt-2 font-semibold text-text">
                    {unit.label}
                  </p>
                  {unit.sqft && (
                    <p className="text-sm text-text-muted">{unit.sqft} sq ft</p>
                  )}
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="font-heading text-2xl md:text-3xl text-text mb-6">
                About This Property
              </h2>
              <p className="text-text-muted leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Highlights */}
            {property.highlights.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl md:text-3xl text-text mb-6">
                  Highlights
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {property.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-center gap-3 text-text"
                    >
                      <CheckCircle2 className="w-5 h-5 text-forest-500 flex-shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl md:text-3xl text-text mb-6">
                  Amenities
                </h2>
                <AmenityList amenities={property.amenities} />
              </div>
            )}

            {/* Income Restriction Info */}
            {property.incomeRestricted && property.incomeDetails && (
              <div className="bg-cream-dark border border-border rounded-2xl p-8">
                <div className="flex items-start gap-3">
                  <Info className="w-6 h-6 text-copper-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading text-lg text-text">
                      Income-Restricted Property
                    </h3>
                    <p className="mt-2 text-text-muted whitespace-pre-line">
                      {property.incomeDetails}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Schools */}
            {property.schoolDistrict && property.schoolDistrict.length > 0 && (
              <div>
                <h2 className="font-heading text-2xl md:text-3xl text-text mb-6">
                  Nearby Schools
                </h2>
                <div className="space-y-2">
                  {property.schoolDistrict.map((school) => (
                    <div
                      key={school}
                      className="flex items-center gap-3 text-text"
                    >
                      <School className="w-5 h-5 text-forest-500 flex-shrink-0" />
                      <span>{school}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Contact Card */}
              <div className="bg-cream rounded-2xl border border-border p-8">
                <h3 className="font-heading text-2xl text-text mb-4">
                  Interested?
                </h3>
                <a
                  href={`tel:${property.contact.phone}`}
                  className="flex items-center justify-center gap-2 w-full h-14 bg-copper-400 hover:bg-copper-600 text-white font-semibold text-lg rounded-full hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
                >
                  <Phone className="w-5 h-5" />
                  Call {property.contact.phone}
                </a>
                <Link
                  href="/apply"
                  className="flex items-center justify-center gap-2 w-full h-14 mt-3 bg-forest-500 hover:bg-forest-700 text-white font-semibold text-lg rounded-full hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
                >
                  <FileText className="w-5 h-5" />
                  Apply Now
                </Link>
                {property.zillowUrl && (
                  <a
                    href={property.zillowUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full h-12 mt-3 border border-border text-text-muted hover:text-text hover:border-text font-medium text-sm rounded-lg transition-all"
                  >
                    View on Zillow
                  </a>
                )}
              </div>

              {/* Details Card */}
              <div className="bg-cream rounded-2xl border border-border p-8">
                <h3 className="font-heading text-lg text-text mb-4">
                  Details
                </h3>
                <div className="text-text-muted">
                  {[
                    { label: "Rent", value: property.pricing.displayText },
                    { label: "Application Fee", value: `$${property.applicationFee}/adult` },
                    { label: "Deposit", value: property.depositInfo },
                    { label: "Lease", value: property.leaseTerms },
                    { label: "Pets", value: property.petPolicy.details },
                    ...(property.transitInfo
                      ? [{ label: "Transit", value: property.transitInfo }]
                      : []),
                  ].map((item, index, arr) => (
                    <div key={item.label}>
                      <div className="flex justify-between gap-4 py-3">
                        <span className="text-text-muted whitespace-nowrap text-sm">
                          {item.label}
                        </span>
                        <span className="font-medium text-text text-right text-sm">
                          {item.value}
                        </span>
                      </div>
                      {index < arr.length - 1 && (
                        <div className="border-t border-border" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Office Hours */}
              {property.officeHours && (
                <div className="bg-cream-dark rounded-2xl p-8">
                  <h3 className="font-heading text-lg text-text mb-2">
                    Office Hours
                  </h3>
                  <p className="text-text-muted">{property.officeHours}</p>
                  {property.address.street && (
                    <p className="mt-2 text-text-muted text-sm">
                      {property.address.street}, {property.address.city},{" "}
                      {property.address.state} {property.address.zip}
                    </p>
                  )}
                </div>
              )}

              {/* Walk/Bike Score */}
              {(property.walkScore || property.bikeScore) && (
                <div className="bg-cream rounded-2xl border border-border p-8">
                  <h3 className="font-heading text-lg text-text mb-4">
                    Walkability
                  </h3>
                  <div className="space-y-3">
                    {property.walkScore && (
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-text-muted">Walk Score</span>
                          <span className="font-bold text-text">
                            {property.walkScore}/100
                          </span>
                        </div>
                        <div className="w-full bg-cream-dark rounded-full h-2">
                          <div
                            className="bg-forest-500 h-2 rounded-full"
                            style={{ width: `${property.walkScore}%` }}
                          />
                        </div>
                      </div>
                    )}
                    {property.bikeScore && (
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-text-muted">Bike Score</span>
                          <span className="font-bold text-text">
                            {property.bikeScore}/100
                          </span>
                        </div>
                        <div className="w-full bg-cream-dark rounded-full h-2">
                          <div
                            className="bg-copper-400 h-2 rounded-full"
                            style={{ width: `${property.bikeScore}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
