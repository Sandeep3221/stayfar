"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Homestays", href: "#homestays" },
  { label: "Packages", href: "#packages" },
  { label: "Gallery", href: "#gallery-why-us" },
  { label: "Contact", href: "#book" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    const sections = ["hero", "homestays", "packages", "gallery-why-us", "book"];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      // Cleans the URL hash
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <header className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1200px] z-[150]">
      {/* Background Overlay for mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 w-[100vw] h-[100vh] -left-[16px] sm:-left-[24px] -top-[16px] sm:-top-[24px] z-[-1] bg-black/20 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Navbar Container - Restored to White Glassmorphism */}
      <div className={`flex items-center justify-between bg-white/95 backdrop-blur-md rounded-full transition-all duration-300 px-4 sm:px-6 relative z-10 ${isScrolled ? 'py-2 shadow-lg' : 'py-3 shadow-md'}`}>

        <Link
          href="#hero"
          onClick={(e) => handleSmoothScroll(e, "#hero")}
          className="flex items-center gap-2 sm:gap-3 flex-shrink-0 group"
        >
          <Image
            src="/images/logo.png"
            alt="StayFar Logo"
            width={40}
            height={40}
            className="h-[32px] sm:h-[36px] w-auto transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-[#1c1c1c] font-serif italic text-[18px] sm:text-[22px] tracking-tight">StayFar.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-6 items-center">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className={`font-barlow font-medium text-[14px] transition-colors duration-200 ${activeSection === link.href
                ? "text-[#c9a84c]"
                : "text-[#1c1c1c]/70 hover:text-[#c9a84c]"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 flex-shrink-0">
          <Link
            href="#book"
            onClick={(e) => handleSmoothScroll(e, "#book")}
            className="hidden sm:flex items-center gap-2 bg-[#1c1c1c] text-white rounded-full px-6 py-2.5 hover:bg-[#c9a84c] hover:text-[#1c1c1c] transition-colors duration-300 font-barlow font-medium text-[14px] tracking-[0.02em]"
          >
            Book Now
            <span className="text-[16px] leading-none">→</span>
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full hover:bg-black/5 transition-colors duration-300 text-[#1c1c1c]"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <div className="relative w-5 h-[14px]">
              <span className={`absolute left-0 w-5 h-[1.5px] bg-current rounded-full transition-all duration-300 ${menuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1.5px] bg-current rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute left-0 w-5 h-[1.5px] bg-current rounded-full transition-all duration-300 ${menuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'top-[12.5px]'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown - Restored to White */}
      <div className={`absolute top-full left-0 w-full mt-2 bg-white/95 backdrop-blur-xl rounded-[24px] shadow-xl transition-all duration-300 grid origin-top ${menuOpen ? 'grid-rows-[1fr] opacity-100 scale-y-100' : 'grid-rows-[0fr] opacity-0 scale-y-95 pointer-events-none'}`}>
        <div className="overflow-hidden">
          <nav className="flex flex-col p-4 gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className={`flex items-center justify-between font-barlow font-medium text-[16px] px-4 py-3.5 rounded-xl transition-all duration-200 ${activeSection === link.href
                  ? "bg-[#c9a84c]/10 text-[#c9a84c]"
                  : "text-[#1c1c1c]/80 hover:bg-black/5 hover:text-[#c9a84c]"
                  }`}
              >
                {link.label}
                {activeSection === link.href && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]"></span>
                )}
              </Link>
            ))}
            <div className="h-[1px] bg-black/5 my-2 mx-2" />
            <Link
              href="#book"
              onClick={(e) => handleSmoothScroll(e, "#book")}
              className="flex items-center justify-center gap-2 w-full mt-2 bg-[#1c1c1c] text-white hover:bg-[#c9a84c] hover:text-[#1c1c1c] transition-colors duration-300 rounded-xl px-6 py-4 font-barlow font-medium text-[16px]"
            >
              Book Now
              <span className="text-[18px] leading-none">→</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}