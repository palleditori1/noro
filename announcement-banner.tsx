"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ANNOUNCEMENTS = [
  "FREE SHIPPING",
  "PAYMENT ON DELIVERY AVAILABLE",
  "30 DAYS SATISFIED OR REFUNDED",
];

export default function AnnouncementBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 3000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  return (
    <div className="bg-[#2D2D2D] text-white">
      <div className="relative mx-auto flex h-[42px] items-center justify-center overflow-hidden font-body">
        <button
          onClick={prevSlide}
          aria-label="Previous announcement"
          className="absolute left-0 top-0 z-10 flex h-full w-11 items-center justify-center"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="h-full w-full">
          <div
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {ANNOUNCEMENTS.map((text, index) => (
              <div
                key={index}
                className="flex h-full w-full flex-shrink-0 items-center justify-center"
              >
                <p className="px-12 text-center text-[11px] font-semibold uppercase tracking-[1.1px] truncate">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={nextSlide}
          aria-label="Next announcement"
          className="absolute right-0 top-0 z-10 flex h-full w-11 items-center justify-center"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}