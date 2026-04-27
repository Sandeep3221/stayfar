"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function PlanCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="book"
      ref={sectionRef}
      className="relative w-full bg-[#1a2e1a] py-24 sm:py-32 px-4 sm:px-8 overflow-hidden flex items-center justify-center min-h-[80vh]"
    >
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-screen pointer-events-none">
        <Image
          src="/images/view.webp"
          alt="Ambient glow"
          fill
          className="object-cover blur-[80px] sm:blur-[120px] scale-125"
          sizes="100vw"
        />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a84c] rounded-full blur-[150px] opacity-10 pointer-events-none" />

      <div className={`relative z-10 w-full max-w-[1200px] mx-auto transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}>

        <div className="relative w-full bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[32px] sm:rounded-[48px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]">

          <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#c9a84c] rounded-full blur-[100px] opacity-20 pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-white rounded-full blur-[100px] opacity-10 pointer-events-none" />

          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/50 to-transparent" />

          <div className="relative z-10 px-6 py-16 sm:p-20 lg:p-24 flex flex-col items-center text-center">



            <h2 className="text-white font-light tracking-tighter leading-[1.05] mb-6 w-full text-[clamp(44px,7vw,85px)]">
              Ready to <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] to-[#e0bc68]">Disappear?</span>
            </h2>

            <p className="font-barlow text-[15px] sm:text-[18px] text-white/70 leading-[1.7] max-w-[540px] mx-auto font-light mb-12">
              Skip the generic tourist trails. Let our local experts craft a highly personalized, offbeat Himalayan escape just for you. No commitments, just a conversation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-[600px]">

              <Link
                href="https://wa.me/919733695089"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center gap-3 h-14 sm:h-16 w-full sm:w-1/2 bg-[#c9a84c] rounded-full px-8 transition-all duration-500 overflow-hidden shadow-[0_8px_32px_rgba(201,168,76,0.2)] hover:shadow-[0_8px_32px_rgba(201,168,76,0.4)] hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="relative z-10 w-5 h-5 text-[#1a2e1a] transition-colors duration-300"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
                <span className="relative z-10 text-[14px] sm:text-[15px] font-semibold text-[#1a2e1a] tracking-[0.05em] uppercase transition-colors duration-300">
                  WhatsApp Us
                </span>
              </Link>

              <Link
                href="tel:9733695089"
                className="group relative flex items-center justify-center gap-3 h-14 sm:h-16 w-full sm:w-1/2 bg-transparent rounded-full px-8 border border-white/20 hover:border-[#c9a84c] transition-all duration-500 overflow-hidden hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-[#c9a84c] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="relative z-10 w-5 h-5 text-white transition-colors duration-300 group-hover:text-[#1a2e1a]"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span className="relative z-10 text-[14px] sm:text-[15px] font-semibold text-white group-hover:text-[#1a2e1a] tracking-[0.05em] uppercase transition-colors duration-300">
                  Call Experts
                </span>
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-white/40 text-[13px] font-barlow font-light">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                No Hidden Fees
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Free Itinerary
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}