"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { cn } from "@/lib/utils";

interface MediaItem {
  type: 'image' | 'video';
  src?: string;
  thumbnail: string;
  videoSrc?: string;
  alt: string;
}

const mediaItems: MediaItem[] = [
  { type: 'image', src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/1-2.png", thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/1-2.png", alt: "Nala Circle - Arricciacapelli automatico" },
  { type: 'image', src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/2_ee4fab5c-321e-43ee-8acc-e3323b6dd0aa-3.png", thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/2_ee4fab5c-321e-43ee-8acc-e3323b6dd0aa-3.png", alt: "Nala Circle - Arricciacapelli automatico" },
  { type: 'video', thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/85fce7b3ca414209a6488425d93b4282.thumbnail.0000000000_1024x-4.jpg", videoSrc: "https://nalagirl.com/cdn/shop/videos/c/vp/85fce7b3ca414209a6488425d93b4282/85fce7b3ca414209a6488425d93b4282.HD-1080p-7.2Mbps-19194699.mp4?v=0", alt: "Product video thumbnail" },
  { type: 'image', src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/4-5.png", thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/4-5.png", alt: "Nala Circle - Arricciacapelli automatico" },
  { type: 'image', src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/NalaCircle-6.png", thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/NalaCircle-6.png", alt: "Nala Circle - Arricciacapelli automatico" },
  { type: 'image', src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/5-7.png", thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/5-7.png", alt: "Nala Circle - Arricciacapelli automatico" },
  { type: 'image', src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/6_5725962b-be80-4634-b8bc-a8982eb196fc-8.png", thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/6_5725962b-be80-4634-b8bc-a8982eb196fc-8.png", alt: "Nala Circle - Arricciacapelli automatico" },
  { type: 'image', src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/4_d24bbe34-abda-454e-87eb-ce1fab87cd6f-9.png", thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/4_d24bbe34-abda-454e-87eb-ce1fab87cd6f-9.png", alt: "Nala Circle - Arricciacapelli automatico" },
  { type: 'image', src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/3_29b04366-d1fc-42c0-9ea0-65d0033ed83d-10.png", thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/3_29b04366-d1fc-42c0-9ea0-65d0033ed83d-10.png", alt: "Nala Circle - Arricciacapelli automatico" },
];

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showScrollLeft, setShowScrollLeft] = useState(false);
  const [showScrollRight, setShowScrollRight] = useState(false);

  const activeMedia = mediaItems[activeIndex];

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -96 : 96;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const checkScrollButtons = useCallback(() => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowScrollLeft(scrollLeft > 0);
      setShowScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScrollButtons();
      container.addEventListener('scroll', checkScrollButtons);
      window.addEventListener('resize', checkScrollButtons);
      
      return () => {
        container.removeEventListener('scroll', checkScrollButtons);
        window.removeEventListener('resize', checkScrollButtons);
      };
    }
  }, [checkScrollButtons]);

  useEffect(() => {
    const timer = setTimeout(() => {
      checkScrollButtons();
    }, 100);
    return () => clearTimeout(timer);
  }, [checkScrollButtons]);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative w-full h-full min-h-[500px] lg:min-h-[640px]">
        {activeMedia.type === 'image' && activeMedia.src && (
          <Image
            src={activeMedia.src}
            alt={activeMedia.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
            className="object-contain w-full h-full"
            priority={activeIndex === 0}
          />
        )}
        {activeMedia.type === 'video' && activeMedia.videoSrc && (
          <div className="w-full h-full flex items-center justify-center bg-white">
            <video
              key={activeMedia.videoSrc}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="max-w-full max-h-full"
            >
              <source src={activeMedia.videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>

      {/* Thumbnail Gallery - Below Main Image */}
      <div className="flex items-center gap-2 w-full">
        <button
          onClick={() => handleScroll('left')}
          className={cn(
            "flex-shrink-0 text-gray-400 hover:text-black transition-colors",
            !showScrollLeft && "invisible"
          )}
          aria-label="Scroll thumbnails left"
        >
          <ChevronLeft size={24} />
        </button>
        
        <div
          ref={scrollContainerRef}
          className="flex gap-2 overflow-x-auto no-scrollbar flex-1"
        >
          {mediaItems.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "relative flex-shrink-0 w-[72px] h-[72px] rounded-lg overflow-hidden border-2 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-all",
                activeIndex === index ? "border-black" : "border-gray-200 hover:border-gray-400"
              )}
            >
              <Image
                src={item.thumbnail}
                alt={item.alt}
                width={72}
                height={72}
                className="object-cover w-full h-full"
              />
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                  <Play size={20} className="text-white" fill="white" />
                </div>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => handleScroll('right')}
          className={cn(
            "flex-shrink-0 text-gray-400 hover:text-black transition-colors",
            !showScrollRight && "invisible"
          )}
          aria-label="Scroll thumbnails right"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}