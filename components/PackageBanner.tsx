"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const ITINERARY = [
  {
    day: "Day 1",
    title: "Arrival and Transfer to Kolakham",
    details: [
      "Arrival at NJP, Bagdogra, or Siliguri: Begin your journey with a warm welcome at NJP Railway Station, Bagdogra Airport, or Siliguri.",
      "Transfer to Kolakham: Enjoy a scenic drive to Kolakham. Sightseeing on the way.",
      "Check-in at Kolakham Homestay: Settle into your cozy homestay and relax.",
      "Evening: Explore the surroundings and take a walk through the village."
    ]
  },
  {
    day: "Day 2",
    title: "Explore Kolakham and Neora Valley National Park",
    details: [
      "Morning: Start your day with a hearty breakfast.",
      "Neora Valley National Park: Embark on a guided trek through the dense forests of Neora Valley National Park, home to diverse flora and fauna.",
      "Waterfall Visit: Visit the mesmerizing Changey Waterfall and enjoy the refreshing ambiance.",
      "Back to Kolakham: Return to your homestay for lunch.",
      "Evening: Spend the evening at leisure. Enjoy the tranquility, take photographs, or interact with the locals."
    ]
  },
  {
    day: "Day 3",
    title: "Kolakham to Ramdhura (Sightseeing on the Way)",
    details: [
      "Check-out from Kolakham: After breakfast, check out from your homestay.",
      "Transfer to Ramdhura: En route to Ramdhura, visit:",
      "Rishop Pine Forest: Enjoy the panoramic views of the pine forest.",
      "Teesta Viewpoint: A popular viewpoint offering stunning vistas of the Himalayas.",
      "Lava Monastery: Explore the historic monastery and learn about the local culture.",
      "Arrival at Ramdhura: Check in at your homestay in Ramdhura.",
      "Evening: Relax and enjoy the beautiful sunset views from Ramdhura."
    ]
  },
  {
    day: "Day 4",
    title: "Ramdhura to Panbu (Sightseeing on the Way)",
    details: [
      "Check-out from Ramdhura: Have breakfast and check out from your homestay.",
      "Transfer to Panbu: On your way to Panbu, visit:",
      "Delo Park: Enjoy the landscaped gardens and panoramic views.",
      "Lamadara Viewpoint: A great place to visit.",
      "Nokdara Lake: It is a nice lake to visit.",
      "Arrival at Panbu: Check in at your homestay in Panbu.",
      "Evening: Explore the village, interact with locals, or relax amidst nature."
    ]
  },
  {
    day: "Day 5",
    title: "Departure",
    details: [
      "Morning: After breakfast, check out of your homestay.",
      "Transfer to NJP/Bagdogra/Siliguri: Enjoy the scenic drive back.",
      "Sightseeing: Panbu Dara Viewpoint."
    ]
  }
];

const INCLUSIONS = [
  "Accommodation on twin, triple and four sharing basis.",
  "Breakfast with Tea, Lunch (Egg Meal), Evening snacks with Tea, Dinner (Chicken Meal) at all Homestay",
  "Transfers and sightseeing by a private vehicle",
  "Pick up and drop off at NJP"
];

const EXCLUSIONS = [
  "Any personal expenses like laundry, telephone, tips, etc.",
  "Any meals not mentioned in the itinerary",
  "Entrance fees to monuments, museums, etc.",
  "Any cost arising due to natural calamities or political disturbances.",
  "Travel insurance"
];

const NOTES = [
  "This is a tentative plan and can be customized according to your preferences.",
  "All our lunches will be provided at the homestay. So lunch time depends on how much time you take for sightseeing and road conditions."
];

export default function PackageDetails() {
  const [activeTab, setActiveTab] = useState("itinerary");
  const [openDay, setOpenDay] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section id="packages" className="relative w-full bg-transparent pt-16 pb-20 sm:pt-24 sm:pb-32 px-4 sm:px-8 overflow-hidden">
      <div className="relative z-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

        <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8 lg:sticky lg:top-32">
          <div className={`flex flex-col gap-4 transition-all duration-1000 ease-out ${isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h2 className="text-white font-light tracking-tighter leading-[1.05] text-[clamp(40px,8vw,64px)]">
              The Best  <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Offbeat Packages. </span>
            </h2>

            <p className="font-barlow text-[14px] sm:text-[16px] text-white/70 leading-[1.6] font-light">
              Experience the extraordinary beauty of the Eastern Himalayas. Journey through Kolakham, Ramdhura, and Panbu in this carefully crafted 5-day escape.
            </p>
          </div>

          <div className={`relative w-full h-[260px] sm:h-[400px] rounded-2xl sm:rounded-[24px] overflow-hidden border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.4)] group transition-all duration-1000 delay-200 ease-out ${isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <Image
              src="/images/package.webp"
              alt="Tour package destination"
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f0c]/90 via-[#0c0f0c]/20 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-4 flex items-end justify-between">
                <div>
                  <p className="text-[#c9a84c] text-[10px] uppercase tracking-[0.2em] font-bold mb-1">Starting From</p>
                  <p className="text-white font-medium text-[24px] sm:text-[32px] leading-none">
                    ₹7,500 <span className="text-[12px] sm:text-[14px] text-white/60 font-light">/person</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-white/50 text-[10px] sm:text-[11px] font-barlow italic max-w-[100px]">
                    *Price varies as per group size
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={`flex w-full transition-all duration-1000 delay-300 ease-out ${isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <a
              href="tel:9733695089"
              className="group relative flex items-center justify-center gap-3 h-12 sm:h-14 w-full bg-[#c9a84c] rounded-full px-6 sm:px-8 transition-all duration-500 overflow-hidden shadow-[0_8px_32px_rgba(201,168,76,0.2)] hover:shadow-[0_8px_32px_rgba(201,168,76,0.4)]"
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
                className="relative z-10 w-4 h-4 sm:w-4 sm:h-4 text-black transition-colors duration-300"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span className="relative z-10 text-[13px] sm:text-[14px] font-semibold text-black tracking-[0.1em] uppercase transition-colors duration-300">
                Plan Tour Now
              </span>
            </a>
          </div>
        </div>

        <div className={`lg:col-span-7 flex flex-col gap-6 lg:pl-6 transition-all duration-1000 delay-500 ease-out ${isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>

          <div className="flex items-center p-1 bg-white/5 border border-white/10 rounded-full w-full sm:w-fit">
            <button
              onClick={() => setActiveTab("itinerary")}
              className={`flex-1 sm:flex-none px-4 sm:px-8 py-2.5 rounded-full text-[12px] sm:text-[13px] font-medium transition-all duration-300 ${activeTab === "itinerary"
                ? "bg-white text-black shadow-md"
                : "text-white/60 hover:text-white"
                }`}
            >
              Tour Itinerary
            </button>
            <button
              onClick={() => setActiveTab("details")}
              className={`flex-1 sm:flex-none px-4 sm:px-8 py-2.5 rounded-full text-[12px] sm:text-[13px] font-medium transition-all duration-300 ${activeTab === "details"
                ? "bg-white text-black shadow-md"
                : "text-white/60 hover:text-white"
                }`}
            >
              Inclusions & Details
            </button>
          </div>

          <div className="w-full relative mt-2 sm:mt-4">

            {activeTab === "itinerary" && (
              <div className="flex flex-col gap-3 sm:gap-4 animate-in fade-in duration-500">
                {ITINERARY.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setOpenDay(openDay === index ? -1 : index)}
                      className="w-full flex items-center justify-between p-4 sm:p-5 text-left group"
                    >
                      <div className="flex items-center gap-3 sm:gap-5">
                        <div className={`flex flex-col items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl transition-colors duration-300 flex-shrink-0 ${openDay === index ? "bg-[#c9a84c] text-black" : "bg-white/10 text-white group-hover:bg-white/20"}`}>
                          <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold opacity-80">Day</span>
                          <span className="text-[16px] sm:text-[18px] font-semibold leading-none">{index + 1}</span>
                        </div>
                        <h3 className="text-white text-[14px] sm:text-[16px] font-medium pr-2">
                          {item.title}
                        </h3>
                      </div>
                      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 transition-transform duration-300 flex-shrink-0 ${openDay === index ? "rotate-180 bg-white/10" : ""}`}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </div>
                    </button>

                    <div className={`grid transition-all duration-500 ease-in-out ${openDay === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="p-4 sm:p-5 pt-0 border-t border-white/5 mt-1 sm:mt-2">
                          <ul className="flex flex-col gap-3 mt-3 sm:mt-4">
                            {item.details.map((detail, dIdx) => {
                              const colonIndex = detail.indexOf(":");
                              if (colonIndex !== -1) {
                                const boldPart = detail.substring(0, colonIndex + 1);
                                const restPart = detail.substring(colonIndex + 1);
                                return (
                                  <li key={dIdx} className="text-white/70 text-[13px] sm:text-[15px] font-barlow leading-[1.6] flex items-start gap-2.5 sm:gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] mt-[6px] sm:mt-2 flex-shrink-0" />
                                    <span>
                                      <strong className="text-white font-medium">{boldPart}</strong>
                                      {restPart}
                                    </span>
                                  </li>
                                );
                              }
                              return (
                                <li key={dIdx} className="text-white/70 text-[13px] sm:text-[15px] font-barlow leading-[1.6] flex items-start gap-2.5 sm:gap-3">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] mt-[6px] sm:mt-2 flex-shrink-0" />
                                  <span>{detail}</span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "details" && (
              <div className="flex flex-col gap-4 sm:gap-6 animate-in fade-in duration-500">

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6">
                  <h3 className="text-white text-[16px] sm:text-[18px] font-medium mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-5 sm:h-5">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    What&apos;s Included
                  </h3>
                  <ul className="flex flex-col gap-3 sm:gap-4">
                    {INCLUSIONS.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 sm:gap-4 text-white/70 text-[13px] sm:text-[15px] font-barlow">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#c9a84c]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="sm:w-2.5 sm:h-2.5">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6">
                  <h3 className="text-white text-[16px] sm:text-[18px] font-medium mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-5 sm:h-5">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="15" y1="9" x2="9" y2="15"></line>
                      <line x1="9" y1="9" x2="15" y2="15"></line>
                    </svg>
                    What&apos;s Excluded
                  </h3>
                  <ul className="flex flex-col gap-3 sm:gap-4">
                    {EXCLUSIONS.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 sm:gap-4 text-white/70 text-[13px] sm:text-[15px] font-barlow">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="sm:w-2.5 sm:h-2.5">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg>
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#c9a84c]/5 border border-[#c9a84c]/20 rounded-2xl p-5 sm:p-6">
                  <h3 className="text-[#c9a84c] text-[16px] sm:text-[18px] font-medium mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                    Important Notes
                  </h3>
                  <ul className="flex flex-col gap-2.5 sm:gap-3">
                    {NOTES.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 sm:gap-3 text-white/70 text-[13px] sm:text-[15px] font-barlow italic">
                        <span className="text-[#c9a84c] mt-1 text-[8px] sm:text-[10px]">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}