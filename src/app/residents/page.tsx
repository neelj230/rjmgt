import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, Wrench, Phone, HelpCircle, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Residents",
  description:
    "Current resident resources — pay rent, submit maintenance requests, and find important information.",
};

export default function ResidentsPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-text tracking-tight">
            Resident Resources
          </h1>
          <p className="mt-5 text-lg text-text-muted max-w-2xl mx-auto">
            Everything you need as a current resident. Pay rent, request
            maintenance, or get in touch with our team.
          </p>
        </div>

        {/* Main Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-cream-dark rounded-2xl p-10 text-center">
            <div className="w-16 h-16 bg-forest-50 rounded-full flex items-center justify-center mx-auto">
              <CreditCard className="w-8 h-8 text-forest-500" />
            </div>
            <h2 className="font-heading text-2xl mt-6 text-text">Pay Rent</h2>
            <p className="mt-4 text-text-muted max-w-sm mx-auto leading-relaxed">
              Pay your rent online quickly and securely through our online
              payment portal.
            </p>
            <a
              href="https://pws.twa.rentmanager.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full max-w-xs h-14 mt-8 bg-copper-400 hover:bg-copper-600 text-white font-semibold rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <ExternalLink className="w-5 h-5" />
              Pay Rent Online
            </a>
            <p className="mt-3 text-sm text-text-muted">
              Need help setting up?{" "}
              <a href="tel:503-253-3525" className="text-copper-400 hover:text-copper-600 transition-colors">
                Call us
              </a>
            </p>
          </div>

          <div className="bg-cream-dark rounded-2xl p-10 text-center">
            <div className="w-16 h-16 bg-forest-50 rounded-full flex items-center justify-center mx-auto">
              <Wrench className="w-8 h-8 text-forest-500" />
            </div>
            <h2 className="font-heading text-2xl mt-6 text-text">
              Maintenance Request
            </h2>
            <p className="mt-4 text-text-muted max-w-sm mx-auto leading-relaxed">
              Need something fixed? Contact your property manager to submit a
              maintenance request.
            </p>
            <a
              href="tel:503-253-3525"
              className="inline-flex items-center justify-center gap-2 w-full max-w-xs h-14 mt-8 bg-forest-500 hover:bg-forest-700 text-white font-semibold rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call Maintenance
            </a>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 border border-red-200/60 rounded-2xl p-8 mb-16">
          <div className="flex items-start gap-4">
            <Phone className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-heading text-xl text-red-900">
                Emergency Maintenance
              </h3>
              <p className="mt-2 text-red-800/80 leading-relaxed">
                For after-hours emergencies (flooding, fire, gas leak, no heat in
                winter), please call your property&apos;s emergency line or call
                911 for immediate danger.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-heading text-3xl md:text-4xl text-text text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-5">
            {[
              {
                q: "How do I pay my rent?",
                a: "Pay online through our payment portal at pws.twa.rentmanager.com. You can also pay by check or money order at your property office during business hours.",
              },
              {
                q: "How do I submit a maintenance request?",
                a: "Call your property manager during office hours. For after-hours emergencies, use the emergency contact number provided in your lease agreement.",
              },
              {
                q: "What is the guest policy?",
                a: "Guests are welcome but must comply with your lease terms. Please refer to your lease agreement for specific guest policies.",
              },
              {
                q: "Can I get a pet?",
                a: "Pet policies vary by property. Valley Oaks allows up to 2 pets with additional deposits. Most other properties do not allow pets, but service animals with proper documentation are always welcome.",
              },
              {
                q: "How do I give my move-out notice?",
                a: "Written notice is typically required 30 days before your lease end date. Contact your property manager to confirm the specific requirements and schedule a move-out inspection.",
              },
              {
                q: "What utilities are included in my rent?",
                a: "Water, sewer, and garbage are included at all of our properties. You are responsible for electricity. Some properties may have additional details — check with your property manager.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="bg-cream-dark rounded-2xl p-7"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-forest-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-text">{faq.q}</h3>
                    <p className="mt-2 text-text-muted leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
