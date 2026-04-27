"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const GALLERY_IMAGES = [
  "/images/Kolakham-1.webp",
  "/images/darjeeling.webp",
  "/images/Offbeat-Risheehat.webp",
  "/images/view.webp",
  "/images/Kolakham-offbeat.webp",
  "/images/Charkhole-Homestay.webp"
];

const WHY_CHOOSE_US = [
  {
    title: "Untouched Beauty",
    description: "Visit offbeat locations around Darjeeling that many have not covered, meticulously planned for you.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    )
  },
  {
    title: "Experienced Guides",
    description: "12 years of experience in North Bengal. We help you cover the most ground with deep local knowledge.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="10"></circle>
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
      </svg>
    )
  },
  {
    title: "Customization",
    description: "We provide personalized packages tailored perfectly to your specific needs, interests, and budget.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <line x1="4" y1="21" x2="4" y2="14"></line>
        <line x1="4" y1="10" x2="4" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12" y2="3"></line>
        <line x1="20" y1="21" x2="20" y2="16"></line>
        <line x1="20" y1="12" x2="20" y2="3"></line>
        <line x1="1" y1="14" x2="7" y2="14"></line>
        <line x1="9" y1="8" x2="15" y2="8"></line>
        <line x1="17" y1="16" x2="23" y2="16"></line>
      </svg>
    )
  },
  {
    title: "Safety and Comfort",
    description: "Designed to make your trip safe and comfortable. We assist in solving any problem immediately.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <path d="m9 12 2 2 4-4"></path>
      </svg>
    )
  }
];

export default function GalleryAndWhyChooseUs() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isMounted, activeIndex]);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedImage]);

  return (
    <section id="gallery-why-us" className="relative w-full bg-[#1a2e1a] pt-20 pb-24 sm:pt-28 sm:pb-32 px-4 overflow-hidden">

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

      <div className="relative z-10 w-full flex flex-col items-center">

        <div className={`flex flex-col items-center text-center mb-10 sm:mb-16 transition-all duration-1000 ease-out ${isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h1 className="text-white font-light tracking-tighter leading-[1.05] text-[clamp(40px,7vw,70px)]">
            Our <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] to-[#e0bc68]">Gallery.</span>
          </h1>
        </div>

        <div className={`relative w-full max-w-[1400px] h-[300px] sm:h-[450px] lg:h-[550px] flex items-center justify-center mb-20 sm:mb-32 transition-all duration-1000 delay-200 ease-out ${isMounted ? "opacity-100" : "opacity-0"}`}>
          {GALLERY_IMAGES.map((src, idx) => {
            let position = idx - activeIndex;
            if (position < -2) position += GALLERY_IMAGES.length;
            if (position > 2) position -= GALLERY_IMAGES.length;

            let zIndex = 10;
            let scale = "scale-50";
            let translateX = "translate-x-0";
            let opacity = "opacity-0";
            let filter = "blur(8px) brightness-50";

            if (position === 0) {
              zIndex = 30;
              scale = "scale-100";
              opacity = "opacity-100";
              filter = "blur(0px) brightness-100";
            } else if (position === 1) {
              zIndex = 20;
              scale = "scale-[0.80] sm:scale-[0.85]";
              translateX = "translate-x-[35%] sm:translate-x-[45%]";
              opacity = "opacity-90";
              filter = "blur(0px) brightness-75";
            } else if (position === -1) {
              zIndex = 20;
              scale = "scale-[0.80] sm:scale-[0.85]";
              translateX = "-translate-x-[35%] sm:-translate-x-[45%]";
              opacity = "opacity-90";
              filter = "blur(0px) brightness-75";
            } else if (position === 2) {
              zIndex = 10;
              scale = "scale-[0.60] sm:scale-[0.65]";
              translateX = "translate-x-[70%] sm:translate-x-[90%]";
              opacity = "opacity-40 sm:opacity-60";
              filter = "blur(2px) brightness-50";
            } else if (position === -2) {
              zIndex = 10;
              scale = "scale-[0.60] sm:scale-[0.65]";
              translateX = "-translate-x-[70%] sm:-translate-x-[90%]";
              opacity = "opacity-40 sm:opacity-60";
              filter = "blur(2px) brightness-50";
            }

            return (
              <div
                key={idx}
                onClick={() => {
                  if (position === 0) {
                    setSelectedImage(src);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                className={`absolute top-1/2 left-1/2 h-full w-[70vw] sm:w-[450px] lg:w-[650px] -mt-[150px] sm:-mt-[225px] lg:-mt-[275px] -ml-[35vw] sm:-ml-[225px] lg:-ml-[325px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-[800ms] cubic-bezier(0.25, 1, 0.5, 1) ${scale} ${translateX} ${opacity}`}
                style={{ zIndex, filter, transformOrigin: 'center center' }}
              >
                <Image
                  src={src}
                  alt={`Gallery Image ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 600px) 70vw, 650px"
                />
                {position === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 bg-black/20">
                    <div className="w-14 h-14 rounded-full bg-black/50 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <polyline points="9 21 3 21 3 15"></polyline>
                        <line x1="21" y1="3" x2="14" y2="10"></line>
                        <line x1="3" y1="21" x2="10" y2="14"></line>
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className={`w-full max-w-[1200px] flex flex-col items-center transition-all duration-1000 delay-500 ease-out ${isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <h2 className="text-white font-light tracking-tighter leading-[1.05] text-[clamp(32px,5vw,48px)] mb-8 text-center">
            Why Choose <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] to-[#e0bc68]">StayFar?</span>
          </h2>

          <div className="columns-1 lg:columns-2 gap-4 sm:gap-6 w-full px-2 sm:px-0 space-y-4 sm:space-y-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={idx}
                className="group relative p-[1px] rounded-[16px] sm:rounded-[24px] overflow-hidden bg-gradient-to-b from-white/10 to-transparent hover:from-[#c9a84c]/60 transition-all duration-500 shadow-xl hover:shadow-[0_0_40px_-10px_rgba(201,168,76,0.3)] sm:hover:-translate-y-1 break-inside-avoid inline-block w-full"
              >
                <div className="absolute inset-0 bg-[#1a2e1a] m-[1px] rounded-[15px] sm:rounded-[23px] z-0" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent z-0 group-hover:from-[#c9a84c]/10 transition-colors duration-500" />

                <div className="relative z-10 p-4 sm:p-6 lg:p-7 flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-5 h-full">
                  <div className="relative w-10 h-10 sm:w-14 sm:h-14 flex items-center justify-center shrink-0">
                    <div className="absolute inset-0 bg-[#c9a84c] blur-[20px] opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-full" />
                    <div className="relative z-10 text-white/50 group-hover:text-[#c9a84c] transition-colors duration-500 group-hover:scale-110 transform [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-6 sm:[&>svg]:h-6">
                      {item.icon}
                    </div>
                  </div>

                  <div className="flex flex-col gap-0.5 sm:gap-2 mt-0 sm:mt-auto flex-1">
                    <h3 className="text-white font-medium text-[15px] sm:text-[18px] lg:text-[20px] tracking-wide group-hover:text-white transition-colors duration-300 leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-barlow text-[13px] sm:text-[14px] lg:text-[15px] text-white/50 leading-[1.3] sm:leading-[1.6] font-light group-hover:text-white/70 transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-[#1a2e1a]/95 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white hover:text-[#c9a84c] transition-colors duration-300 z-[101]"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <Image
            src={selectedImage}
            alt="Fullscreen Gallery View"
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>
      )}

    </section>
  );
}