import type { Metadata } from "next";
import Link from "next/link";
import { Phone, FileText } from "lucide-react";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply for an apartment or townhome with RJ Management. Learn about our application process and requirements.",
};

export default function ApplyPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-text tracking-tight">
            Apply for an Apartment
          </h1>
          <p className="mt-5 text-lg text-text-muted max-w-2xl mx-auto">
            Interested in one of our properties? Here&apos;s how to apply. The
            process is simple — just follow the steps below.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="font-heading text-3xl md:text-4xl text-text mb-10">
            How to Apply
          </h2>
          <div className="space-y-10">
            {[
              {
                num: "1",
                title: "Call to Schedule a Tour",
                desc: "Contact the property you're interested in to schedule a tour. We'll show you around and answer any questions.",
              },
              {
                num: "2",
                title: "Complete an Application",
                desc: "Fill out an application for each adult (18+) who will be living in the unit. Application fees range from $55–$60 per adult depending on the property.",
              },
              {
                num: "3",
                title: "Background & Income Check",
                desc: "We screen all applicants through a third-party background screening service. You'll need to provide proof of income (recent paystubs). Some properties have income limits.",
              },
              {
                num: "4",
                title: "Move In!",
                desc: "Once approved, you'll sign your lease, pay your deposit, and pick up your keys. Welcome home!",
                accent: true,
              },
            ].map((step) => (
              <div key={step.num} className="flex gap-6">
                <div
                  className={`w-14 h-14 ${step.accent ? "bg-copper-400" : "bg-forest-500"} text-white rounded-full flex items-center justify-center flex-shrink-0 font-heading text-2xl`}
                >
                  {step.num}
                </div>
                <div className="pt-1">
                  <h3 className="font-heading text-2xl text-text">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-text-muted leading-relaxed text-lg">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What You'll Need */}
        <div className="bg-cream-dark rounded-2xl p-8 md:p-10 mb-20 max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl text-text mb-8">
            What You&apos;ll Need
          </h2>
          <div className="space-y-5">
            {[
              "Valid government-issued photo ID",
              "Proof of income (recent paystubs)",
              "Application fee ($55–$60 per adult 18+)",
              "Security deposit (varies by property and screening)",
              "References from previous landlords",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-text-muted"
              >
                <FileText className="w-5 h-5 text-forest-500 flex-shrink-0" />
                <span className="text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Properties Contact List */}
        <div>
          <h2 className="font-heading text-3xl md:text-4xl text-text text-center mb-5">
            Call to Apply
          </h2>
          <p className="text-center text-lg text-text-muted mb-12 max-w-2xl mx-auto">
            Ready to apply? Call the property you&apos;re interested in to get
            started. Appointments are required for tours.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {properties.map((property) => (
              <div
                key={property.slug}
                className="bg-cream-dark rounded-2xl p-6 flex items-center justify-between"
              >
                <div>
                  <Link
                    href={`/properties/${property.slug}`}
                    className="font-medium text-text hover:text-forest-500 transition-colors hover-underline"
                  >
                    {property.name}
                  </Link>
                  <p className="text-sm text-text-muted mt-0.5">
                    {property.address.city}, {property.address.state} ·
                    ${property.applicationFee}/adult
                  </p>
                </div>
                <a
                  href={`tel:${property.contact.phone}`}
                  className="flex items-center justify-center w-12 h-12 bg-copper-400 hover:bg-copper-600 text-white rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex-shrink-0"
                  aria-label={`Call ${property.name}`}
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
