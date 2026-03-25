import type { Metadata } from "next";
import { Shield, Wrench, Home } from "lucide-react";
import { ServiceAreaMap } from "@/components/about/ServiceAreaMap";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "RJ Management LLC — professionally managed apartments and townhomes across the Portland, Oregon metro area.",
};

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-text tracking-tight">
            About RJ Management
          </h1>
          <p className="mt-6 text-lg text-text-muted leading-relaxed">
            RJ Management LLC is a property management and investment company based
            in the Portland, Oregon metro area. We own and professionally manage
            apartments and townhomes across the region, providing quality housing
            for individuals and families.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-cream-dark rounded-2xl p-8 md:p-12 mb-20">
          <h2 className="font-heading text-3xl md:text-4xl text-text mb-5">
            Our Mission
          </h2>
          <p className="text-lg text-text-muted leading-relaxed max-w-3xl">
            We believe everyone deserves a clean, well-maintained place to call
            home. Our goal is to provide quality rental housing at fair prices,
            backed by responsive management and a genuine commitment to our
            residents&apos; comfort and satisfaction.
          </p>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="font-heading text-3xl md:text-4xl text-text text-center mb-14">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            <div className="bg-cream-dark rounded-2xl p-10 text-center">
              <div className="w-16 h-16 bg-forest-50 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-forest-500" />
              </div>
              <h3 className="font-heading text-2xl mt-6 text-text">
                Honest Management
              </h3>
              <p className="mt-4 text-text-muted leading-relaxed">
                We treat our residents with respect and communicate openly. No
                hidden fees, no surprises — just straightforward, honest
                management.
              </p>
            </div>
            <div className="bg-cream-dark rounded-2xl p-10 text-center">
              <div className="w-16 h-16 bg-forest-50 rounded-full flex items-center justify-center mx-auto">
                <Wrench className="w-8 h-8 text-forest-500" />
              </div>
              <h3 className="font-heading text-2xl mt-6 text-text">
                Quality Maintenance
              </h3>
              <p className="mt-4 text-text-muted leading-relaxed">
                We respond quickly to maintenance requests and keep our properties
                in excellent condition. Your comfort is our priority.
              </p>
            </div>
            <div className="bg-cream-dark rounded-2xl p-10 text-center">
              <div className="w-16 h-16 bg-forest-50 rounded-full flex items-center justify-center mx-auto">
                <Home className="w-8 h-8 text-forest-500" />
              </div>
              <h3 className="font-heading text-2xl mt-6 text-text">
                Community Focus
              </h3>
              <p className="mt-4 text-text-muted leading-relaxed">
                We invest in the Portland metro community by providing quality
                housing options across a range of neighborhoods and price points.
              </p>
            </div>
          </div>
        </div>

        {/* Service Area */}
        <ServiceAreaMap />
      </div>
    </div>
  );
}
