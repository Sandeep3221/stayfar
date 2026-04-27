"use client";

import Link from "next/link";
import Image from "next/image";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M17 2h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Updated to perfectly match the Navbar links
const QUICK_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Homestays", href: "#homestays" },
  { label: "Packages", href: "#packages" },
  { label: "Gallery", href: "#gallery-why-us" },
  { label: "Contact", href: "#book" },
];

const SOCIALS = [
  { id: "instagram", Icon: InstagramIcon, href: "#", label: "StayFar on Instagram" },
  { id: "facebook", Icon: FacebookIcon, href: "#", label: "StayFar on Facebook" },
  // Updated to directly open WhatsApp chat with your number
  { id: "whatsapp", Icon: WhatsAppIcon, href: "https://wa.me/919733695089", label: "StayFar on WhatsApp" },
];

export default function Footer() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Only intercept hash links
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="bg-[#1a2e1a] px-3 sm:px-6 pb-3 sm:pb-6">
      <footer id="contact" className="relative w-full max-w-[1400px] mx-auto bg-[#f6f6f4] rounded-b-[24px] sm:rounded-b-[40px] overflow-hidden">

        <div className="relative z-10 px-6 sm:px-12 lg:px-16 pt-10 sm:pt-14 pb-6">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mb-8 sm:mb-12">

            <div className="lg:col-span-5 flex flex-col gap-4">
              <Link href="/" className="inline-flex items-center w-fit group mb-1">
                <Image
                  src="/images/logo.png"
                  alt="StayFar Logo"
                  width={140}
                  height={50}
                  className="h-[36px] sm:h-[40px] w-auto group-hover:opacity-80 transition-opacity duration-300"
                />
              </Link>
              <h2 className="font-serif italic text-[clamp(26px,3vw,32px)] text-[#1c1c1c] leading-[1.1] tracking-[-0.02em]">
                Plan Your <span className="text-[#c9a84c]">Journey.</span>
              </h2>
              <p className="font-barlow text-[14px] sm:text-[15px] text-[#1c1c1c]/60 leading-[1.6] max-w-[380px] mt-1">
                Plan your dream vacation with our handpicked selection of homestays.
              </p>
            </div>

            <div className="lg:col-span-3 lg:col-start-7 flex flex-col mt-2 sm:mt-0">
              <h3 className="font-barlow font-bold text-[11px] text-[#1c1c1c] mb-4 tracking-[0.12em] uppercase">
                Navigation
              </h3>
              <ul className="flex flex-col gap-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="group inline-flex items-center gap-2.5 font-barlow text-[14px] text-[#1c1c1c]/60 hover:text-[#c9a84c] transition-colors duration-300"
                    >
                      <span className="text-[#1c1c1c]/30 group-hover:text-[#c9a84c] transition-colors duration-300">—</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 flex flex-col mt-4 sm:mt-0">
              <h3 className="font-barlow font-bold text-[11px] text-[#1c1c1c] mb-4 tracking-[0.12em] uppercase">
                Reach Out
              </h3>
              <div className="flex flex-col gap-5">
                <div className="group flex flex-col gap-1 w-fit">
                  <p className="font-barlow text-[10px] text-[#c9a84c] uppercase tracking-[0.1em] font-bold">
                    Email Us
                  </p>
                  <a href="mailto:hello@stayfar.in" className="font-barlow text-[14px] text-[#1c1c1c]/70 group-hover:text-[#c9a84c] transition-colors duration-300">
                    hello@stayfar.in
                  </a>
                </div>
                <div className="group flex flex-col gap-1 w-fit">
                  <p className="font-barlow text-[10px] text-[#c9a84c] uppercase tracking-[0.1em] font-bold">
                    Call Experts
                  </p>
                  <a href="tel:+919733695089" className="font-barlow text-[14px] text-[#1c1c1c]/70 group-hover:text-[#c9a84c] transition-colors duration-300">
                    +91 97336 95089
                  </a>
                </div>
              </div>
            </div>

          </div>

          <div className="w-full h-[1px] bg-[#1c1c1c]/5 mb-5" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ id, Icon, href, label }) => (
                <a
                  key={id}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-[#1c1c1c]/10 flex items-center justify-center text-[#1c1c1c]/40 hover:text-white hover:border-[#c9a84c] hover:bg-[#c9a84c] transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon />
                </a>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4 text-center sm:text-left">
              <p className="font-barlow text-[13px] text-[#1c1c1c]/50">
                © {new Date().getFullYear()} StayFar. All rights reserved.
              </p>
              <span className="hidden sm:block text-[#1c1c1c]/20">•</span>
              <p className="font-barlow text-[13px] text-[#1c1c1c]/50">
                Crafted with ♥ in the Hills
              </p>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}