"use client";

import React from 'react';
import Image from 'next/image';
import { Star, ThumbsUp, ThumbsDown, CheckCircle, MessageSquare, Edit2, ChevronLeft, ChevronRight } from 'lucide-react';

const ratingDistribution = [
  { stars: 5, percentage: 79, count: 230 },
  { stars: 4, percentage: 7, count: 21 },
  { stars: 3, percentage: 4, count: 11 },
  { stars: 2, percentage: 4, count: 11 },
  { stars: 1, percentage: 6, count: 17 },
];

const customerPhotos = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_b91cb141_d353_4d5d_901b_8918b8c9e04c-19.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_7a039f09_cda6_41a3_8032_14f0664efbb4-20.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_017651b0_2b0d_4980_9c3d_cc9f2e55c6ed-21.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_b2f89549_53a6_4b53_8cef_3d86badc19c4-22.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_2221e5c8_6990_4ddd_a5c9_99b295fd95c2-23.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_46a40793_af09_4b32_82ec_0d2204c7a5ea-24.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_ff480358_e0b4_4e77_ab3e_2ba262be0b0d-25.jpeg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_bb8a1096_6e95_4144_9a5d_9915a80a2840-26.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_019ef4c7_4bce_4d0a_ac81_c2cc4642979f-27.jpeg",
].slice(0, 9);

const reviews = [
  {
    initials: 'MC',
    name: 'Miriam C.',
    verified: true,
    date: '11/05/2025',
    rating: 5,
    title: 'ADORO!!!',
    text: 'Semplice, veloce e risultato bellissimo!!! Sono molto soddisfatta grazieeeee',
    images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_b91cb141_d353_4d5d_901b_8918b8c9e04c-28.jpg"],
    helpful: 2,
    notHelpful: 0,
  },
  {
    initials: 'A',
    name: 'Annalisa',
    verified: true,
    date: '07/05/2025',
    rating: 5,
    title: 'Oltre ogni aspettativa',
    text: 'Ho comprato Nala arricciacapelli un po dubbiosa sulle effettive qualità del prodotto tanto decantate da tantissime donne .ma i video mo hanno incuriosito e spinto a fidarmi infine ecco il risultato sui miei capelli .è andata oltre ogni mia aspettativa per le tempistiche veloci ( addio ore in bagno ad arricciare i miei capelli lisci) e per la facilità di utilizzo e x i risultati ottimi raggiunti .da super consigliare !',
    images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_7a039f09_cda6_41a3_8032_14f0664efbb4-29.jpg"],
    helpful: 2,
    notHelpful: 0,
  },
  {
    initials: 'CL',
    name: 'Caterina L.',
    verified: true,
    date: '24/04/2025',
    rating: 5,
    title: 'Fantastico',
    text: 'Fantastico e facile da usare',
    images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_017651b0_2b0d_4980_9c3d_cc9f2e55c6ed-30.jpg"],
    helpful: 4,
    notHelpful: 1,
  },
  {
    initials: 'VD',
    name: 'Vincenza D.',
    verified: true,
    date: '24/04/2025',
    rating: 5,
    title: 'Perfetto',
    text: 'Facilissimo da utlizzare, ho i capelli a metà schiena e ci metto 15 minuti a fare tutta la testa!!! È la prima volta che mi rimane la piega!!! Lo adoro!!',
    images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_b2f89549_53a6_4b53_8cef_3d86badc19c4-22.jpg"],
    helpful: 3,
    notHelpful: 1,
  },
  {
    initials: 'CM',
    name: 'Claudia M.',
    verified: true,
    date: '24/03/2025',
    rating: 5,
    title: 'Arricciacapelli spettacolare!',
    text: 'Ho acquistato da poco Nala circle…è semplicemente spettacolare! Ho poca manualità ma con nala circle ora riesco a fare dei ricci bellissimi!!',
    images: [
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_2221e5c8_6990_4ddd_a5c9_99b295fd95c2-23.jpg",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/images/290737_8554523001161_46a40793_af09_4b32_82ec_0d2204c7a5ea-24.jpg"
    ],
    helpful: 1,
    notHelpful: 0,
  }
];

const StarRating = ({ rating, size = "w-4 h-4" }: { rating: number, size?: string }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`${size} ${i < Math.floor(rating) ? 'text-accent-gold fill-accent-gold' : 'text-gray-300 fill-current'}`} />
      ))}
    </div>
  );
};

const ReviewsSection = () => {
  return (
    <section className="bg-white py-12 md:py-20 font-body">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold font-display text-center mb-8 capitalize text-text-primary">
          recensioni dei clienti
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 border-b border-border-light pb-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-5xl font-bold font-display text-text-primary">4,5</p>
            <div className="flex my-2">
              <StarRating rating={4.5} size="w-6 h-6" />
            </div>
            <p className="text-sm text-text-secondary">Basato su 290 recensioni</p>
          </div>

          <div className="w-full">
            {ratingDistribution.map((item) => (
              <div key={item.stars} className="flex items-center gap-2 mb-1 text-sm">
                <span className="flex items-center gap-1 text-text-secondary">
                  {item.stars} <Star className="w-4 h-4 text-accent-gold" />
                </span>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-accent-gold h-2.5 rounded-full" style={{ width: `${item.percentage}%` }}></div>
                </div>
                <span className="text-text-secondary text-right w-12">({item.count})</span>
              </div>
            ))}
          </div>
          
          <div className="hidden md:block">
            <h3 className="font-semibold mb-2 text-text-primary">Customer Photos</h3>
            <div className="grid grid-cols-3 gap-2">
              {customerPhotos.map((photo, index) => (
                <div key={index} className="relative aspect-square">
                  <Image src={photo} alt={`Customer photo ${index + 1}`} layout="fill" objectFit="cover" className="rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <div className="flex border-b border-border-light">
            <button className="py-2 px-4 text-sm font-semibold border-b-2 border-black text-text-primary">Recensioni (290)</button>
            <button className="py-2 px-4 text-sm font-semibold text-text-secondary">Domande (4)</button>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <button className="flex items-center gap-2 px-4 py-2 border border-border-light rounded-md text-sm font-semibold hover:bg-gray-50 text-text-primary">
                <MessageSquare className="w-4 h-4" />
                Fai una domanda
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-button-primary text-button-text rounded-md text-sm font-semibold hover:bg-opacity-90">
                <Edit2 className="w-4 h-4" />
                Scrivi una recensione
            </button>
          </div>
        </div>

        <div>
          {reviews.map((review, index) => (
            <div key={index} className="py-6 border-b border-border-light">
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-text-primary">
                    {review.initials}
                  </div>
                  <div>
                    <p className="font-bold text-text-primary">{review.name}</p>
                    {review.verified && (
                      <div className="flex items-center text-xs text-success-green">
                        <CheckCircle className="w-4 h-4 fill-success-green text-white mr-1" />
                        <span>Acquirente verificato</span>
                      </div>
                    )}
                     <div className="flex items-center text-xs text-text-secondary mt-1">
                        <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/edf949c3-459e-4977-a1a2-b6c8afa6f898-nalagirl-com/assets/icons/pixel-1.png" alt="Italy flag" width={16} height={12} style={{ background: 'url(https://cdn.stamped.io/cdn/images/flags.png) no-repeat scroll -221px -79px transparent' }} />
                        <span className="ml-1">Italy</span>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-text-secondary">{review.date}</span>
              </div>
              <div className="mt-4 ml-14">
                <StarRating rating={review.rating} />
                <h4 className="font-bold mt-2 text-text-primary">{review.title}</h4>
                <p className="mt-1 text-sm text-text-primary">{review.text}</p>
                {review.images && (
                  <div className="flex gap-4 mt-4">
                    {review.images.map((img, i) =>(
                      <div key={i} className="relative w-24 h-24">
                        <Image src={img} alt={`Review image ${i + 1}`} layout="fill" objectFit="cover" className="rounded-md"/>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-end text-xs text-text-secondary mt-4">
                  <span>Questa recensione è stata utile?</span>
                  <button className="flex items-center ml-4">
                    <ThumbsUp className="w-4 h-4 mr-1" /> {review.helpful}
                  </button>
                  <button className="flex items-center ml-4">
                    <ThumbsDown className="w-4 h-4 mr-1" /> {review.notHelpful}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-2 mt-8 text-sm">
            <button className="p-2"><ChevronLeft className="w-5 h-5"/></button>
            <button className="p-2"><ChevronLeft className="w-5 h-5"/></button>
            <button className="w-8 h-8 rounded-full bg-black text-white">1</button>
            <button className="w-8 h-8 rounded-full hover:bg-gray-100">2</button>
            <button className="w-8 h-8 rounded-full hover:bg-gray-100">3</button>
            <button className="w-8 h-8 rounded-full hover:bg-gray-100">4</button>
            <button className="w-8 h-8 rounded-full hover:bg-gray-100">5</button>
            <span className="px-2">...</span>
            <button className="w-8 h-8 rounded-full hover:bg-gray-100">58</button>
            <button className="p-2"><ChevronRight className="w-5 h-5"/></button>
            <button className="p-2"><ChevronRight className="w-5 h-5"/></button>
        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;