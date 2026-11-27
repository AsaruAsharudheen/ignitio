"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { 
  GraduationCap, 
  HeartPulse, 
  ShoppingBag, 
  Building2, 
  Factory, 
  Rocket, 
  Hotel, 
  ShoppingCart,
  ArrowRight
} from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";

const industries = [
  { icon: GraduationCap, name: "Education", desc: "Schools, academies, training institutes & ed-tech brands" },
  { icon: HeartPulse, name: "Healthcare", desc: "Clinics, diagnostic centers, wellness & healthcare providers" },
  { icon: ShoppingBag, name: "Retail", desc: "Showrooms, lifestyle boutiques, retail outlets & distribution" },
  { icon: Building2, name: "Real Estate", desc: "Property developers, builders, architects & real estate firms" },
  { icon: Factory, name: "Manufacturing", desc: "Industrial units, production facilities & export enterprises" },
  { icon: Rocket, name: "Startups", desc: "Early-stage innovators, tech ventures & emerging founders" },
  { icon: Hotel, name: "Hospitality", desc: "Hotels, resorts, event centers & gourmet dining" },
  { icon: ShoppingCart, name: "E-Commerce", desc: "Direct-to-consumer online stores & multi-vendor marketplaces" },
];

export default function FeaturedProgram() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-28 px-6 md:px-12 bg-gradient-to-br from-[#07171C] via-[#0A222B] to-[#07171C] text-white overflow-hidden" id="industries">
      <BackgroundAnimation variant="dark" />
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#008D9B]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-[#FDB813] text-xs font-bold tracking-widest uppercase mb-4">
            
            Sector Expertise
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            Industries We <span className="text-[#00B4D8]">Serve.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-white/70 font-normal">
            Every industry has unique challenges. We tailor our marketing, technology, and business strategies to deliver impactful results in your domain.
          </p>
        </div>

        {/* 8 Industries Grid - perfectly responsive on small & large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {industries.map((ind, index) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#008D9B] hover:bg-white/[0.08] transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#008D9B]/20 border border-[#008D9B]/30 flex items-center justify-center text-[#00B4D8] group-hover:text-[#FDB813] group-hover:scale-110 transition-all duration-300 mb-3 sm:mb-4">
                  <Icon size={24} className="sm:w-[26px] sm:h-[26px]" />
                </div>
                
                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#FDB813] transition-colors mb-1.5 sm:mb-2">
                  {ind.name}
                </h3>
                
                <p className="text-[11px] sm:text-xs text-white/60 leading-relaxed font-normal">
                  {ind.desc}
                </p>

                <div className="mt-3 sm:mt-4 pt-3 border-t border-white/5 w-full flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Link href="/industries" className="text-[11px] font-semibold text-[#00B4D8] flex items-center gap-1 hover:text-[#FDB813]">
                    Explore Solutions <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <div className="mt-16 text-center">
          <p className="text-xs sm:text-sm text-white/70">
            Don't see your specific sector? We build custom frameworks for any specialized niche.{" "}
            <Link href="/contact" className="text-[#FDB813] font-bold hover:underline ml-1">
              Contact our consultants →
            </Link>
          </p>
        </div>

      </div>
    </section>
  );
}
