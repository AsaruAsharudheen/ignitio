"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";

const points = [
  "Strategic Brand Architecture",
  "Meta & Google Performance Ads",
  "Full-Stack Web & App Development",
  "Business Startup & Legal Consulting",
  "Cloud & Secure Hosting Architecture",
  "Corporate Events & Trade Activations"
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-28 px-6 md:px-12 bg-white relative overflow-hidden" id="about">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left: Image Card (6 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="col-span-1 lg:col-span-6 relative"
          >
            {/* Vertical Label */}
            <div className="absolute -left-6 md:-left-12 top-12 -rotate-90 origin-bottom-left hidden md:block">
              <span className="text-xs font-bold tracking-[0.3em] text-[#008D9B] uppercase">About Ignitio</span>
            </div>

            <div className="relative h-[320px] sm:h-[420px] md:h-[540px] w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 group">
              <Image 
                src="/about-section-image.png"
                alt="Ignitio Marketing Solutions Team"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07171C]/90 via-[#07171C]/30 to-transparent" />
              
         
            </div>
            
            {/* Decorative Gold Accent Block */}
            <div className="absolute -bottom-6 -right-6 w-36 h-36 bg-[#FDB813]/15 rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#008D9B]/10 rounded-full blur-2xl -z-10" />
          </motion.div>

          {/* Right: Text (6 cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="col-span-1 lg:col-span-6 flex flex-col items-start"
          >
            <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-5">
              Who We Are
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#07171C] leading-tight mb-6">
              Your Trusted Partner for <br />
              <span className="text-[#008D9B]">Business Growth.</span>
            </h2>

            <p className="text-lg font-medium text-[#07171C]/90 mb-4 leading-relaxed">
              <strong>Ignitio Marketing Solutions</strong> is your trusted partner for business growth. We combine creativity, technology, and strategy to deliver innovative solutions that help businesses build strong brands and achieve sustainable success.
            </p>

            <p className="text-sm text-gray-600 font-normal leading-relaxed mb-8">
              Whether you are an early-stage startup looking for strategic planning and registration, an established company needing custom software and CRM/ERP systems, or a brand expanding with targeted digital ad campaigns and corporate events — we provide complete, integrated execution under one roof.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-4 w-full mb-10">
              {points.map((pt) => (
                <div key={pt} className="flex items-center gap-2.5 text-sm font-semibold text-[#07171C]">
                  <CheckCircle2 size={17} className="text-[#008D9B] shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            {/* Mobile-optimized action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <Link 
                href="/about" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 sm:py-3.5 bg-[#008D9B] text-white font-bold text-xs tracking-wider uppercase rounded-full hover:bg-[#07171C] transition-all shadow-md shadow-[#008D9B]/20 group text-center"
              >
                Discover Our Story
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/contact" 
                className="w-full sm:w-auto text-xs font-bold uppercase tracking-wider text-[#07171C] hover:text-[#008D9B] transition-colors py-2 sm:py-1 sm:border-b border-[#07171C]/30 hover:border-[#008D9B] text-center"
              >
                Talk To Our Experts
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
