"use client";

import React from "react";
import Image from "next/image";
import { Play } from "lucide-react";

const testimonials = [
  {
    id: 1,
    thumbnailUrl:
      "https://cdn.shopify.com/s/files/1/0606/4278/7577/files/Screenshot_2024-05-18_alle_13.28.25.png?v=1716031761",
    alt: "Video testimonial of a customer showing before and after hair styling.",
  },
  {
    id: 2,
    thumbnailUrl:
      "https://cdn.shopify.com/s/files/1/0606/4278/7577/files/Screenshot_2024-05-18_alle_13.29.08.png?v=1716031804",
    alt: "Video testimonial of a customer unboxing the product.",
  },
  {
    id: 3,
    thumbnailUrl:
      "https://cdn.shopify.com/s/files/1/0606/4278/7577/files/Screenshot_2024-05-18_alle_13.29.35.png?v=1716031835",
    alt: "Video testimonial of a customer using the hair styler.",
  },
  {
    id: 4,
    thumbnailUrl:
      "https://cdn.shopify.com/s/files/1/0606/4278/7577/files/Screenshot_2024-05-18_alle_13.30.01.png?v=1716031855",
    alt: "TikTok style video testimonial with a comment overlay.",
  },
  {
    id: 5,
    thumbnailUrl:
      "https://cdn.shopify.com/s/files/1/0606/4278/7577/files/Screenshot_2024-05-18_alle_13.31.25.png?v=1716031940",
    alt: "Video testimonial of a customer with the final styled hair.",
  },
];

const VideoTestimonials = () => {
  return (
    <section className="bg-background py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="font-display text-[28px] font-bold leading-tight text-text-primary md:text-[34px]">
          Come la piega del tuo parrucchiere ma semplice, veloce e fai da te!
        </h2>
      </div>
      <div className="mt-10 lg:mt-16">
        <div
          className="scrollbar-hide flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-4 pb-4 sm:gap-6 md:px-6 lg:justify-center lg:px-8"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative h-[480px] w-72 flex-shrink-0 cursor-pointer snap-start overflow-hidden rounded-lg"
            >
              <Image
                src={testimonial.thumbnailUrl}
                alt={testimonial.alt}
                fill
                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                sizes="(max-width: 768px) 72vw, 288px"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors duration-300 ease-in-out group-hover:bg-black/25">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/50 backdrop-blur-sm transition-transform duration-300 ease-in-out group-hover:scale-110">
                  <Play
                    className="h-8 w-8 translate-x-0.5 text-white"
                    fill="white"
                  />
                </div>
              </div>
            </div>
          ))}
          {/* 
            This is a trick to hide scrollbar on WebKit browsers. 
            It should be in a global css file.
            .scrollbar-hide::-webkit-scrollbar { display: none; }
          */}
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;