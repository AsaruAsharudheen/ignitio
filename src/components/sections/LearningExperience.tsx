"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import {  } from "lucide-react";

const steps = [
  { 
    title: "Discover & Strategy", 
    desc: "We analyze your business, target market, competitors, and growth objectives to design a tailored roadmap.", 
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Creative & Engineering", 
    desc: "Our creative and technical teams craft distinctive brand identities, custom software, and marketing assets.", 
    img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Campaign & Deployment", 
    desc: "Deploying high-converting ad campaigns, launching web applications, and activating live brand events.", 
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Measure & Optimize", 
    desc: "Monitoring key performance metrics, conversion funnels, and system uptime to maximize return on investment.", 
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Scale & Expansion", 
    desc: "Helping your enterprise expand into new locations, franchise networks, and higher revenue benchmarks.", 
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80" 
  }
];

export default function LearningExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section className="py-28 px-6 md:px-12 bg-[#F4F8F8]" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 md:text-center max-w-2xl mx-auto">
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
            
            Our Proven Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#07171C] leading-tight">
            How We Accelerate <br className="hidden md:block"/>
            <span className="text-[#008D9B]">Your Business Growth.</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gray-200 md:-ml-[1px]" />
          <motion.div 
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#008D9B] md:-ml-[1px] origin-top"
            style={{ scaleY: scrollYProgress }}
          />

          <div className="flex flex-col gap-20">
            {steps.map((step, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                
                {/* Center Node */}
                <div className="absolute left-6 md:left-1/2 w-5 h-5 rounded-full bg-white border-4 border-[#008D9B] -ml-2.5 z-10 flex items-center justify-center shadow-md">
                  <div className="w-1.5 h-1.5 bg-[#FDB813] rounded-full" />
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 pl-14 md:pl-0 flex flex-col ${index % 2 === 0 ? "md:pr-14 md:items-end md:text-right" : "md:pl-14 md:items-start md:text-left"}`}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                  >
                    <span className="text-[#008D9B] font-bold text-xs tracking-widest uppercase mb-2 block">
                      Phase 0{index + 1}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#07171C] mb-3">{step.title}</h3>
                    <p className="text-gray-600 font-normal text-sm sm:text-base max-w-sm leading-relaxed">{step.desc}</p>
                  </motion.div>
                </div>

                {/* Image */}
                <div className={`w-full md:w-1/2 pl-14 md:pl-0 ${index % 2 === 0 ? "md:pl-14" : "md:pr-14"}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="relative h-56 sm:h-72 w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100 group"
                  >
                    <Image 
                      src={step.img}
                      alt={step.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </motion.div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
