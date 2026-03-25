"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Building2, ChevronLeft, ChevronRight } from "lucide-react";
import type { PropertyImage } from "@/types/property";

export function PropertyGallery({
  images,
  propertyName,
}: {
  images: PropertyImage[];
  propertyName: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (transitioning || index === currentIndex) return;
      setNextIndex(index);
      setTransitioning(true);
      // After the CSS transition completes, swap current to next
      timeoutRef.current = setTimeout(() => {
        setCurrentIndex(index);
        setNextIndex(null);
        setTransitioning(false);
      }, 600);
    },
    [transitioning, currentIndex]
  );

  const goNext = useCallback(() => {
    if (images.length <= 1) return;
    goTo((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, goTo]);

  const goPrev = useCallback(() => {
    if (images.length <= 1) return;
    goTo((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, goTo]);

  // Auto-rotation
  useEffect(() => {
    if (images.length <= 1 || hovered || lightboxOpen || transitioning) return;
    const interval = setInterval(() => {
      goNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length, hovered, lightboxOpen, transitioning, goNext]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (images.length === 0) {
    return (
      <div className="aspect-[16/9] max-h-[550px] bg-cream-dark rounded-none flex items-center justify-center">
        <div className="text-center">
          <Building2 className="w-20 h-20 text-forest-500/30 mx-auto" />
          <p className="mt-4 font-heading text-xl text-text-muted">
            Photos Coming Soon
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Carousel */}
      <div
        className="group relative aspect-[16/9] max-h-[550px] rounded-none overflow-hidden cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setLightboxOpen(true)}
      >
        {/* Current image (always visible as base layer) */}
        <Image
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />

        {/* Next image (fades in on top during transition) */}
        {nextIndex !== null && (
          <Image
            src={images[nextIndex].src}
            alt={images[nextIndex].alt}
            fill
            className={`object-cover transition-opacity duration-[600ms] ease-in-out ${
              transitioning ? "opacity-100" : "opacity-0"
            }`}
            sizes="100vw"
          />
        )}

        {/* Left arrow */}
        {images.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Right arrow */}
        {images.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Dot indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(index);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-white scale-110"
                    : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Image counter */}
        <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={currentIndex}
        slides={images.map((img) => ({ src: img.src, alt: img.alt }))}
      />
    </div>
  );
}
