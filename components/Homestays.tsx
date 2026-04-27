"use client";

import Image from "next/image";
import Link from "next/link";

const HOMESTAYS = [
  {
    id: "charkhole",
    name: "Charkhole Homestay",
    location: "Kalimpong",
    description: "A secluded retreat hidden deep within the Kalimpong hills.",
    image: "/images/Charkhole-Homestay.webp",
  },
  {
    id: "kolakham",
    name: "Kolakham Homestay",
    location: "Kalimpong",
    description: "Experience the untouched beauty of the Neora Valley.",
    image: "/images/Kolakham-1.webp",
  },
  {
    id: "ramdhura",
    name: "Ramdhura Homestay",
    location: "Kalimpong",
    description: "Panoramic views of Mt. Kanchenjunga from your window.",
    image: "/images/Ramdhura-homestay.webp",
  },
  {
    id: "chota-mangwa",
    name: "Chota Mangwa",
    location: "Darjeeling",
    description: "An eco-village escape surrounded by lush orange orchards.",
    image: "/images/Homestay-at-Chota-Mangwa.webp",
  },
  {
    id: "dawaipani",
    name: "Dawaipani Homestay",
    location: "Darjeeling",
    description: "A serene hamlet offering absolute tranquility and mountain views.",
    image: "/images/darjeeling.webp",
  },
  {
    id: "risheehat",
    name: "Risheehat Homestay",
    location: "Darjeeling",
    description: "Stay amidst a historic tea estate with colonial charm.",
    image: "/images/Offbeat-Risheehat.webp",
  },
];

function HomestayCard({ name, location, description, id, image }: (typeof HOMESTAYS)[0]) {
  return (
    <div
      id={`homestay-card-${id}`}
      className="group relative rounded-[20px] bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-colors duration-500 flex flex-col h-full shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
    >
      <div className="relative h-[240px] sm:h-[280px] xl:h-[320px] w-full p-3 sm:p-4 shrink-0">
        <div className="relative w-full h-full rounded-[16px] overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover object-center group-hover:scale-110 transition-transform duration-[2000ms] ease-out"
            sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f0c]/90 via-[#0c0f0c]/20 to-transparent opacity-80" />

          <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            <span className="text-white tracking-[0.2em] text-[9px] sm:text-[10px] uppercase font-bold mt-[1px]">
              {location}
            </span>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-6 sm:pb-8 pt-2 flex flex-col flex-1">
        <h3 className="text-[20px] sm:text-[24px] text-white font-medium tracking-tight mb-3 group-hover:text-[#c9a84c] transition-colors duration-300">
          {name}
        </h3>
        <p className="font-barlow text-[14px] sm:text-[16px] text-white/60 leading-[1.6] flex-1 mb-8 font-light">
          {description}
        </p>

        <Link
          href="#packages"
          className="group/btn relative inline-flex items-center gap-4 w-fit cursor-pointer"
        >
          <span className="uppercase tracking-[0.2em] text-[11px] sm:text-[12px] font-semibold text-white group-hover/btn:text-[#c9a84c] transition-colors duration-300">
            View Details
          </span>
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:border-[#c9a84c] group-hover/btn:bg-[#c9a84c] group-hover/btn:text-white text-white transition-all duration-300">
            <span className="text-sm leading-none group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default function Homestays() {
  return (
    <section id="homestays" className="relative w-full bg-transparent pt-16 pb-24 sm:pt-20 sm:pb-32 px-5 sm:px-8 overflow-hidden">
      <div className="relative z-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <span className="text-[#c9a84c] tracking-[0.2em] text-[11px] sm:text-[13px] uppercase font-bold mb-4">
            Homestays
          </span>

          <h2 className="text-white font-light tracking-tighter leading-[1.05] mb-5 sm:mb-6 w-full text-[clamp(40px,8vw,70px)]">
            Our Featured <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Property.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-8 lg:gap-10">
          {HOMESTAYS.map((stay) => (
            <HomestayCard key={stay.id} {...stay} />
          ))}
        </div>
      </div>
    </section>
  );
}