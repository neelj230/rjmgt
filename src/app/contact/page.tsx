import type { Metadata } from "next";
import { Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with RJ Management. Call us or send us a message about our Portland metro area apartments and townhomes.",
};

export default function ContactPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-text tracking-tight">
            Contact Us
          </h1>
          <p className="mt-5 text-lg text-text-muted max-w-2xl mx-auto">
            Have a question about one of our properties? We&apos;re here to help.
            Give us a call or send us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h2 className="font-heading text-3xl text-text mb-8">
                Get in Touch
              </h2>
              <div className="space-y-8">
                <a
                  href="tel:503-253-3525"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-cream-dark rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-forest-500" />
                  </div>
                  <div>
                    <p className="font-medium text-text group-hover:text-forest-500 transition-colors">
                      Main Office
                    </p>
                    <p className="text-lg text-copper-400 font-medium mt-0.5">
                      503-253-3525
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cream-dark rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-forest-500" />
                  </div>
                  <div>
                    <p className="font-medium text-text">Office Location</p>
                    <p className="text-text-muted mt-0.5">
                      16300 E Burnside Street
                      <br />
                      Portland, OR 97233
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cream-dark rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-forest-500" />
                  </div>
                  <div>
                    <p className="font-medium text-text">Office Hours</p>
                    <p className="text-text-muted mt-0.5">
                      Monday – Friday, 9 AM – 5 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Property-specific contacts */}
            <div className="bg-cream-dark rounded-2xl p-8">
              <h3 className="font-heading text-xl text-text mb-5">
                Property Phone Numbers
              </h3>
              <div className="space-y-4">
                {[
                  {
                    name: "Pinewood Station / Burnside Firs",
                    phone: "503-253-3525",
                  },
                  { name: "Valley Oaks", phone: "503-848-7749" },
                  { name: "Canby Townhomes", phone: "503-266-9207" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex justify-between items-center"
                  >
                    <span className="text-text-muted">{item.name}</span>
                    <a
                      href={`tel:${item.phone}`}
                      className="text-copper-400 font-medium hover:text-copper-600 transition-colors"
                    >
                      {item.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="font-heading text-3xl text-text mb-8">
              Send a Message
            </h2>
            <form
              action="https://formspree.io/f/placeholder"
              method="POST"
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-text mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full h-12 px-4 bg-cream border border-border rounded-xl text-text placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-copper-400/50 focus:border-copper-400 transition-colors"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full h-12 px-4 bg-cream border border-border rounded-xl text-text placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-copper-400/50 focus:border-copper-400 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-text mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full h-12 px-4 bg-cream border border-border rounded-xl text-text placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-copper-400/50 focus:border-copper-400 transition-colors"
                  placeholder="503-555-0123"
                />
              </div>
              <div>
                <label
                  htmlFor="property"
                  className="block text-sm font-medium text-text mb-2"
                >
                  Property of Interest
                </label>
                <select
                  id="property"
                  name="property"
                  className="w-full h-12 px-4 bg-cream border border-border rounded-xl text-text focus:outline-none focus:ring-2 focus:ring-copper-400/50 focus:border-copper-400 transition-colors"
                >
                  <option value="">Select a property (optional)</option>
                  <option value="Hawthorne Villa">Hawthorne Villa</option>
                  <option value="Pinewood Station">Pinewood Station</option>
                  <option value="Valley Oaks">Valley Oaks</option>
                  <option value="Burnside Firs">Burnside Firs</option>
                  <option value="Cedar Terrace">Cedar Terrace</option>
                  <option value="Canby Townhomes">Canby Townhomes</option>
                  <option value="Trymax Apartments">Trymax Apartments</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-cream border border-border rounded-xl text-text placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-copper-400/50 focus:border-copper-400 transition-colors resize-vertical"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <button
                type="submit"
                className="w-full h-14 bg-copper-400 hover:bg-copper-600 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
