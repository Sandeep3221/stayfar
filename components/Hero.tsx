"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const LOCATIONS = ["Kalimpong.", "Darjeeling.", "Sikkim.", "Kurseong."];

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [locIndex, setLocIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const timer = setTimeout(() => {
      const currentLoc = LOCATIONS[locIndex];

      if (!isDeleting) {
        setDisplayText(currentLoc.substring(0, displayText.length + 1));
        if (displayText === currentLoc) {
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        setDisplayText(currentLoc.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setLocIndex((prev) => (prev + 1) % LOCATIONS.length);
        }
      }
    }, isDeleting ? 40 : 120);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, locIndex, isMounted]);

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100dvh] bg-[#0c0f0c] overflow-hidden flex items-center pt-32 pb-16 lg:pt-28 lg:pb-12"
    >
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
        <Image
          src="/images/Offbeat-Kalimpong-1.webp"
          alt="Ambient glow"
          fill
          priority
          className="object-cover blur-[80px] sm:blur-[120px] scale-125"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-center">
        <div
          className={`lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left transition-all duration-1000 ease-out ${isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
        >
          {/* Badge - Centered on mobile */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 sm:mb-8 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3.5 h-3.5 text-[#c9a84c]"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span className="text-[#c9a84c] tracking-[0.2em] text-[10px] sm:text-[11px] uppercase font-bold mt-[1px]">
              North Bengal Offbeat
            </span>
          </div>

          {/* Heading - Centered on mobile */}
          <h1 className="text-white font-light tracking-tighter leading-[1.05] mb-5 sm:mb-6 w-full">
            <span className="block text-[clamp(48px,12vw,110px)] mb-2">Explore the</span>
            <span className="block text-[clamp(48px,12vw,110px)] font-medium text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
              Unseen.
            </span>
          </h1>

          {/* Subtext - Centered on mobile */}
          <div className="w-full text-white/80 text-[20px] sm:text-[24px] lg:text-[28px] mb-10 sm:mb-12 font-light h-[80px] sm:h-auto">
            Find your perfect escape in <br className="sm:hidden" />
            <span className="text-[#c9a84c] font-medium inline-block min-w-[120px] sm:min-w-[150px]">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </div>

          {/* Buttons Section - Horizontal row forced, centered on mobile */}
          <div className="flex flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4 w-full">
            <Link
              href="#packages"
              className="group relative inline-flex items-center gap-2 sm:gap-3 lg:gap-4 h-12 sm:h-14 lg:h-16 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-[#c9a84c]/30 rounded-full pl-4 sm:pl-6 lg:pl-8 pr-1.5 sm:pr-2 transition-all duration-500 overflow-hidden flex-shrink-0 shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#c9a84c]/0 via-[#c9a84c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <span className="relative z-10 text-[12px] sm:text-[15px] lg:text-[16px] font-medium text-white group-hover:text-[#c9a84c] transition-colors duration-300 whitespace-nowrap">
                View Packages
              </span>
              <div className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-[#c9a84c] group-hover:text-white transition-colors duration-300 flex-shrink-0">
                <span className="text-[14px] sm:text-[18px] lg:text-[20px] leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </Link>

            <a
              href="tel:+919733695089"
              className="group relative inline-flex items-center gap-2 sm:gap-3 lg:gap-4 h-12 sm:h-14 lg:h-16 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-[#c9a84c]/50 rounded-full pl-4 sm:pl-6 lg:pl-8 pr-1.5 sm:pr-2 transition-all duration-500 overflow-hidden flex-shrink-0 shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#c9a84c]/0 via-[#c9a84c]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <span className="relative z-10 text-[12px] sm:text-[15px] lg:text-[16px] font-medium text-[#c9a84c] group-hover:text-white transition-colors duration-300 whitespace-nowrap">
                Contact Us
              </span>
              <div className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-[#c9a84c] text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#c9a84c] transition-colors duration-300 flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5 sm:w-4 lg:w-5 lg:h-5 group-hover:scale-110 transition-transform duration-300"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
            </a>
          </div>
        </div>

        <div
          className={`lg:col-span-6 relative w-full h-[55vh] sm:h-[60vh] lg:h-[75vh] mt-10 lg:mt-0 transition-all duration-1000 delay-300 ease-out ${isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
        >
          <div className="relative w-full h-full rounded-[24px] sm:rounded-[32px] lg:rounded-l-[40px] lg:rounded-r-none overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.6)] group">
            <Image
              src="/images/Offbeat-Kalimpong-1.webp"
              alt="Luxury Homestay View"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-[3000ms] ease-out"
              quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f0c]/80 via-black/20 to-transparent"></div>
          </div>

          <div className="absolute left-4 right-4 bottom-4 sm:left-8 sm:bottom-8 sm:right-auto lg:-left-16 lg:bottom-16 bg-black/30 backdrop-blur-xl border border-white/10 p-4 sm:p-5 rounded-2xl flex items-center gap-4 shadow-2xl w-[calc(100%-32px)] sm:w-auto">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/20 overflow-hidden relative flex-shrink-0">
              <Image
                src="/images/Offbeat-Kalimpong-1.webp"
                fill
                className="object-cover"
                alt="Featured Property"
              />
            </div>
            <div className="overflow-hidden text-left">
              <p className="text-[#c9a84c] text-[10px] font-bold tracking-[0.15em] uppercase mb-1">
                Featured Location
              </p>
              <p className="text-white text-[14px] sm:text-[15px] font-medium truncate">
                Kalimpong, LoleyGaon
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}