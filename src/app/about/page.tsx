"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#F8FBFB] py-20 px-6 md:px-12 overflow-hidden">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
            
            About IGNITIO Marketing Solutions
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#07171C] leading-tight mb-6">
            Igniting Ideas. <br />
            <span className="text-[#008D9B]">Accelerating Success.</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Ignitio Marketing Solutions is your trusted partner for business growth. We combine creativity, technology, and strategy to deliver innovative solutions that help businesses build strong brands and achieve sustainable success.
          </p>
        </div>

        {/* 2-Column Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative h-[440px] rounded-3xl overflow-hidden shadow-xl border border-gray-100">
            <Image 
              src="/office-team.jpg" 
              alt="IGNITIO Team" 
              fill 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07171C]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs font-bold text-[#FDB813] uppercase tracking-wider">Our Core Moto</span>
              <p className="text-xl font-bold">Your Vision. Our Innovation. Your Success.</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-2xl sm:text-3xl font-black text-[#07171C]">
              Complete End-to-End Solutions Under One Roof
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We started IGNITIO with the vision to eliminate the fragmentation business owners face when hiring multiple agencies. Instead of managing separate web developers, social media agencies, business consultants, and event coordinators, IGNITIO unites all these pillars into a single seamless growth engine.
            </p>
            <ul className="space-y-3">
              {[
                "Complete Business Solutions from startup to scale",
                "Experienced Professionals with deep industry domain knowledge",
                "Creative & Innovative Team driving modern AI and design standards",
                "Affordable Packages designed for sustainable ROI",
                "Result-Oriented Strategies tailored to your specific market",
                "Dedicated Ongoing Support & Long-Term Partnership"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-semibold text-[#07171C]">
                  <CheckCircle2 size={17} className="text-[#008D9B] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link 
                href="/contact" 
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#008D9B] text-white font-bold text-xs tracking-wider uppercase rounded-full hover:bg-[#07171C] transition-all shadow-md shadow-[#008D9B]/20"
              >
                Work With Us <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
