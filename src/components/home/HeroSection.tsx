"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const heroImages = [
  {
    src: "/images/properties/hawthorne-villa/exterior-1.jpg",
    alt: "Hawthorne Villa exterior",
  },
  {
    src: "/images/properties/pinewood-station/exterior-sign-1.jpg",
    alt: "Pinewood Station exterior",
  },
  {
    src: "/images/properties/valley-oaks/exterior-1.jpg",
    alt: "Valley Oaks exterior",
  },
  {
    src: "/images/properties/burnside-firs/exterior-1.jpg",
    alt: "Burnside Firs exterior",
  },
  {
    src: "/images/properties/canby-townhomes/exterior-1.jpg",
    alt: "Canby Townhomes exterior",
  },
  {
    src: "/images/properties/trymax-apartments/exterior-1.jpg",
    alt: "Trymax Apartments exterior",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center -mt-16 md:-mt-20 pt-16 md:pt-20">
      {/* Background images with cross-fade */}
      {heroImages.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          className={`object-cover transition-opacity duration-[1500ms] ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
          priority={index === 0}
        />
      ))}

      {/* Heavy dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Content — centered */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-8 lg:px-12 w-full">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1]">
            Quality Living in
            <br />
            Portland Metro
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/70 font-body max-w-xl mx-auto leading-relaxed">
            Professionally managed apartments and townhomes across the Portland,
            Oregon metro area.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center h-14 px-8 bg-copper-400 hover:bg-copper-600 text-white font-semibold text-lg rounded-full hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
            >
              Browse Properties
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <a
              href="tel:503-253-3525"
              className="inline-flex items-center justify-center h-14 px-8 border-2 border-white/30 hover:border-white/60 text-white font-semibold text-lg rounded-full transition-all duration-300"
            >
              <Phone className="mr-2 w-5 h-5" />
              503-253-3525
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
