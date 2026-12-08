"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight, Layers, BarChart3, Code2, Calendar } from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";
import { servicesData } from "@/lib/data";

const divisionIcons = [
  Layers,
  BarChart3,
  Code2,
  Calendar
];

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen bg-[#F8FBFB] py-20 px-6 md:px-12 overflow-hidden">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="max-w-4xl mb-20">
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
            IGNITIO Capabilities & Divisions
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#07171C] leading-[1.1] mb-6">
            Empowering Modern Brands with <br />
            <span className="text-[#008D9B]">End-to-End Execution.</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">
            From initial business registration and brand strategy to high-performance advertising, enterprise software engineering, and corporate event management — explore our four specialized pillars designed to drive sustainable growth.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {servicesData.map((service, idx) => {
            const Icon = divisionIcons[idx % divisionIcons.length];
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-white/90 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#008D9B]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#008D9B]/10 flex items-center justify-center text-[#008D9B] group-hover:bg-[#008D9B] group-hover:text-white transition-all duration-300">
                      <Icon size={28} />
                    </div>
                    <span className="text-xs font-black tracking-widest text-gray-400 uppercase">
                      Division {service.num}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h2 className="text-2xl sm:text-3xl font-black text-[#07171C] mb-3 group-hover:text-[#008D9B] transition-colors">
                    {service.category}
                  </h2>
                  <p className="text-sm font-semibold text-[#008D9B] mb-4">
                    {service.tagline}
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-8">
                    {service.shortDesc}
                  </p>

                  {/* Feature Tags List */}
                  <div className="border-t border-gray-100 pt-6 mb-8">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                      Core Competencies
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className={`${itemIdx >= 5 ? "hidden sm:flex" : "flex"} items-center gap-2 text-xs font-semibold text-[#07171C]`}
                        >
                          <CheckCircle2 size={14} className="text-[#008D9B] shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                    {service.items.length > 5 && (
                      <Link
                        href={`/services/${service.slug}`}
                        className="sm:hidden inline-flex items-center gap-1.5 mt-3.5 text-xs font-bold text-[#008D9B] hover:text-[#07171C] transition-colors"
                      >
                        + {service.items.length - 5} more specialties in full details <ChevronRight size={13} />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Bottom CTA Link */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#008D9B] tracking-wider uppercase group-hover:text-[#07171C] transition-colors"
                  >
                    Explore Division Details <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <span className="text-xs font-bold text-gray-400">
                    {service.items.length} Specialties
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Full Delivery Lifecycle */}
        <div className="bg-[#07171C] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden mb-24">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#008D9B]/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mb-12">
            <div className="inline-block text-[#FDB813] text-xs font-bold tracking-widest uppercase mb-3">
              The IGNITIO Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight mb-4">
              How We Turn Ideas into Sustainable Market Leaders
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              We replace guesswork with a battle-tested roadmap. Every engagement begins with deep analysis and concludes with measurable, scalable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {[
              {
                step: "01",
                title: "Discovery & Audit",
                desc: "We analyze your business model, customer base, unit economics, and competitive landscape."
              },
              {
                step: "02",
                title: "Strategic Blueprint",
                desc: "We develop customized branding, software roadmaps, marketing funnels, and milestone timelines."
              },
              {
                step: "03",
                title: "Agile Execution",
                desc: "Our cross-functional teams launch campaigns, deploy software, and orchestrate activations."
              },
              {
                step: "04",
                title: "Optimize & Scale",
                desc: "We continuously evaluate conversion data, refine metrics, and accelerate revenue expansion."
              }
            ].map((st, i) => (
              <div key={i} className="border border-white/10 rounded-2xl p-6 bg-white/[0.03]">
                <div className="text-2xl font-black text-[#FDB813] mb-3">{st.step}</div>
                <h3 className="text-lg font-bold mb-2 text-white">{st.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-md flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#07171C] mb-2">
              Ready to Accelerate Your Enterprise?
            </h2>
            <p className="text-sm text-gray-600">
              Speak with our senior strategists to design a tailored package for your brand.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#008D9B] text-white font-bold text-xs tracking-wider uppercase rounded-full hover:bg-[#07171C] transition-all shadow-md shadow-[#008D9B]/20"
            >
              Get Started <ArrowRight size={14} />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
