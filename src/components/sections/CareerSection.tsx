"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const features = [
  "Strategic Brand Positioning & Roadmapping",
  "Custom Software & Mobile App Engineering",
  "High-Converting Performance Ads (Google & Meta)",
  "Business Entity Registration & Legal Support",
  "Cloud Infrastructures & System Automation",
  "Turnkey Corporate Events & Brand Activations"
];

export default function CareerSection() {
  return (
    <section className="py-28 px-6 md:px-12 bg-[#F4F8F8] border-t border-gray-200 relative overflow-hidden">
      {/* Decorative slant */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#008D9B]/5 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-5">
            End-To-End Execution
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#07171C] leading-[1.15] mb-6">
            Your Vision. <br />
            Our Innovation. <br />
            <span className="text-[#008D9B]">Your Success.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-gray-600 font-normal max-w-lg mb-8 leading-relaxed">
            We don't offer generic templates. We build bespoke strategies that align your technology, visual branding, and sales channels to accelerate sustainable business growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link 
              href="/contact" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#008D9B] text-white px-8 py-4 rounded-full font-bold text-xs tracking-wider uppercase hover:bg-[#07171C] transition-colors shadow-lg shadow-[#008D9B]/25 group"
            >
              Let's Build Together
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="tel:+918606006909"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-gray-300 text-[#07171C] px-8 py-4 rounded-full font-bold text-xs tracking-wider uppercase hover:border-[#008D9B] hover:text-[#008D9B] transition-colors"
            >
              Call +91 8606 006 909
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-start gap-3 hover:border-[#008D9B]/30 hover:shadow-md transition-all"
            >
              <CheckCircle2 size={18} className="text-[#008D9B] shrink-0 mt-0.5" />
              <h4 className="text-xs sm:text-sm font-bold text-[#07171C] leading-snug">{feature}</h4>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
