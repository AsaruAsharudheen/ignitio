"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative py-28 md:py-36 px-6 md:px-12 bg-gradient-to-br from-[#07171C] via-[#09222A] to-[#07171C] overflow-hidden text-center flex flex-col items-center justify-center text-white border-t border-[#008D9B]/20">
      
      {/* Dynamic Animated Wave at Bottom matching brochure styling */}
      <div className="absolute bottom-0 left-0 right-0 h-28 overflow-hidden pointer-events-none opacity-25">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 100">
          <motion.path
            initial={{ d: "M0,100 C320,100 420,100 720,100 C1020,100 1120,100 1440,100 L1440,100 L0,100 Z" }}
            animate={{ 
              d: [
                "M0,100 C320,100 420,100 720,100 C1020,100 1120,100 1440,100 L1440,100 L0,100 Z",
                "M0,100 C320,20 420,20 720,60 C1020,100 1120,100 1440,40 L1440,100 L0,100 Z",
                "M0,100 C320,100 420,100 720,100 C1020,100 1120,100 1440,100 L1440,100 L0,100 Z"
              ] 
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            fill="#008D9B"
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block text-[#FDB813] text-xs font-bold tracking-widest uppercase mb-6">
            Let's Build Something Great Together!
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-[4.75rem] font-black text-white leading-[1.08] tracking-tight mb-6">
            READY TO SCALE <br />
            <span className="text-[#00B4D8]">YOUR BUSINESS?</span>
          </h2>
          
          <p className="text-base sm:text-xl text-white/75 font-normal max-w-2xl mx-auto leading-relaxed mb-10">
            Connect with IGNITIO Marketing Solutions today. From brand elevation to full technical and event execution, we provide the acceleration your business deserves.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
            <Link 
              href="/contact" 
              className="w-full sm:w-auto px-8 py-4 bg-[#008D9B] text-white font-bold text-xs tracking-wider uppercase rounded-full hover:bg-white hover:text-[#07171C] transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-[#008D9B]/30 group"
            >
              Get In Touch
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <a 
              href="tel:+918606006909" 
              className="w-full sm:w-auto px-8 py-4 border border-white/30 text-white font-bold text-xs tracking-wider uppercase rounded-full hover:border-[#FDB813] hover:text-[#FDB813] transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <Phone size={15} />
              +91 8606 006 909
            </a>
          </div>

          {/* Quick contact pills */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-6 text-xs text-white/60">
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-[#008D9B]" /> info.ignitio@gmail.com
            </span>
            <span className="hidden sm:inline">•</span>
            <span>2nd Floor, Mechery Mall, Pattambi Road, Koppam, Palakkad</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
