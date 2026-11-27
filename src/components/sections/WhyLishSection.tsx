"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import BackgroundAnimation from "@/components/BackgroundAnimation";

const reasons = [
  {
    num: "01",
    title: "Complete Business Solutions",
    desc: "From initial startup registration and business consulting to full branding, custom IT development, and event execution — everything you need is under one roof.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
  },
  {
    num: "02",
    title: "Experienced Professionals",
    desc: "Our cross-disciplinary team brings senior expertise across brand strategy, software engineering, digital performance advertising, and executive consulting.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
  },
  {
    num: "03",
    title: "Creative & Innovative Team",
    desc: "We stay ahead of market trends, deploying cutting-edge AI automation, modern design languages, and compelling storytelling that makes your brand stand out.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"
  },
  {
    num: "04",
    title: "Affordable & Scalable Packages",
    desc: "Transparent, flexible pricing structured to fit ambitious startups, growing regional enterprises, and established corporate organizations without hidden costs.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80"
  },
  {
    num: "05",
    title: "Result-Oriented Strategy",
    desc: "Every initiative is anchored by clear KPIs, conversion metrics, customer acquisition pipelines, and demonstrable business growth.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  },
  {
    num: "06",
    title: "Dedicated Support",
    desc: "Continuous technical maintenance, campaign optimization, account management, and strategic guidance to keep your operations running seamlessly.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
  }
];

export default function WhyLishSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-white relative overflow-hidden" id="why-us">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-20 max-w-2xl"
        >
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
            The Ignitio Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#07171C] leading-tight">
            Why Choose <br />
            <span className="text-[#008D9B]">IGNITIO?</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
            Built on trust, creativity, and execution. Here is why ambitious businesses partner with us for their growth journey.
          </p>
        </motion.div>

        {/* 3-Column Table Row List */}
        <div className="flex flex-col border-t border-gray-200">
          {reasons.map((reason, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative py-6 sm:py-8 md:py-12 border-b transition-colors duration-300 cursor-pointer ${
                  isHovered 
                    ? "bg-[#FFF9F2] border-[#FDB813]" 
                    : "border-gray-200 hover:bg-[#F8FBFB]"
                }`}
              >
                {/* Highlighted bottom border accent when hovered */}
                {isHovered && (
                  <motion.div 
                    layoutId="activeRowBorder"
                    className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-[#008D9B]"
                  />
                )}

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 md:gap-8 items-start md:items-center px-2 sm:px-4 md:px-8">
                  
                  {/* Column 1: Number (2 cols) */}
                  <div className="md:col-span-2 flex items-center justify-between md:block">
                    <span 
                      className={`text-sm sm:text-base md:text-lg font-bold tracking-wider transition-colors duration-200 ${
                        isHovered ? "text-[#008D9B] font-black" : "text-gray-400"
                      }`}
                    >
                      {reason.num}
                    </span>

                    {/* Mobile inline badge */}
                    <span className="md:hidden text-[10px] font-bold uppercase tracking-wider text-[#008D9B] bg-[#008D9B]/10 px-2 py-0.5 rounded-full">
                      IGNITIO Advantage
                    </span>
                  </div>

                  {/* Column 2: Title (5 cols) */}
                  <div className="md:col-span-5">
                    <h3 
                      className={`text-lg sm:text-xl md:text-3xl font-black tracking-tight transition-colors duration-200 ${
                        isHovered ? "text-[#008D9B]" : "text-[#07171C]"
                      }`}
                    >
                      {reason.title}
                    </h3>
                  </div>

                  {/* Column 3: Description (5 cols) + Floating Image Container */}
                  <div className="md:col-span-5 relative mt-1 md:mt-0">
                    <p className="text-xs sm:text-sm md:text-base text-gray-600 font-light leading-relaxed">
                      {reason.desc}
                    </p>

                    {/* Floating Hover Image Preview (Desktop) */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.8, y: -10 }}
                          transition={{ type: "spring", stiffness: 350, damping: 25 }}
                          className="hidden lg:block pointer-events-none absolute right-4 -top-12 z-30 w-56 h-36 rounded-xl overflow-hidden shadow-2xl border-2 border-white bg-white"
                        >
                          <Image
                            src={reason.image}
                            alt={reason.title}
                            fill
                            className="object-cover"
                            priority
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
