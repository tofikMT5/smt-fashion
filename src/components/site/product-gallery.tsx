"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  image: string;
  images: string[];
  badge?: string | null;
  name: string;
}

export function ProductGallery({ image, images, badge, name }: ProductGalleryProps) {
  const allImages = Array.from(
    new Set([image, ...(images || [])].map((s) => s.trim()).filter(Boolean)),
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Sync scroll position with current index for snap scrolling
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const index = Math.round(el.scrollLeft / el.clientWidth);
      if (index !== currentIndex) {
        setCurrentIndex(index);
      }
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [currentIndex]);

  const scrollTo = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: el.clientWidth * index, behavior: "smooth" });
    setCurrentIndex(index);
  };

  if (allImages.length <= 1) {
    return (
      <div className="relative aspect-[3/4] overflow-hidden bg-parchment w-full">
        <Image
          src={allImages[0] || image}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {badge && (
          <span className="absolute left-4 top-4 bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ivory">
            {badge}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="group relative w-full">
      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        className="flex aspect-[3/4] w-full snap-x snap-mandatory overflow-x-auto scroll-smooth hide-scrollbar bg-parchment"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {allImages.map((src, i) => (
          <div key={src} className="relative h-full w-full flex-none snap-center">
            <Image
              src={src}
              alt={`${name} - Image ${i + 1}`}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {badge && (
        <span className="absolute left-4 top-4 bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ivory">
          {badge}
        </span>
      )}

      {/* Navigation Arrows */}
      <button
        onClick={() => scrollTo(Math.max(0, currentIndex - 1))}
        className={cn(
          "absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-ink opacity-0 shadow-sm backdrop-blur transition-opacity hover:bg-white group-hover:opacity-100",
          currentIndex === 0 && "hidden"
        )}
        aria-label="Previous image"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        onClick={() => scrollTo(Math.min(allImages.length - 1, currentIndex + 1))}
        className={cn(
          "absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-ink opacity-0 shadow-sm backdrop-blur transition-opacity hover:bg-white group-hover:opacity-100",
          currentIndex === allImages.length - 1 && "hidden"
        )}
        aria-label="Next image"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {allImages.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={cn(
              "h-1.5 transition-all duration-300",
              i === currentIndex ? "w-6 bg-ink" : "w-1.5 rounded-full bg-ink/30 hover:bg-ink/60"
            )}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
