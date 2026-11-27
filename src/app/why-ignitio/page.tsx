"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Award, TrendingUp, Users, HeartHandshake, Layers } from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";
import WhyLishSection from "@/components/sections/WhyLishSection";

export default function WhyIgnitioPage() {
  return (
    <div className="relative min-h-screen bg-[#F8FBFB] py-20 px-6 md:px-12 overflow-hidden">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="max-w-4xl mb-16">
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
            The IGNITIO Difference
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#07171C] leading-[1.1] mb-6">
            Built on Trust, Creativity, and <br />
            <span className="text-[#008D9B]">Measurable Execution.</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">
            In an industry crowded with fragmented service providers and empty promises, IGNITIO stands apart as an integrated growth partner. Here is why ambitious businesses trust us with their vision and capital.
          </p>
        </div>

        {/* Feature Cards Grid (3x2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {[
            {
              icon: Layers,
              num: "01",
              title: "Unified 360° Growth Engine",
              desc: "Stop coordinating between five disconnected agencies. From startup registration to branding, software engineering, and corporate events, we manage everything under one accountable roof."
            },
            {
              icon: Users,
              num: "02",
              title: "Senior Cross-Disciplinary Team",
              desc: "You collaborate directly with senior brand strategists, software architects, and advertising specialists who possess verified domain experience."
            },
            {
              icon: TrendingUp,
              num: "03",
              title: "Hard Return on Investment (ROI)",
              desc: "We don't measure success by vanity metrics like random impressions. We track qualified inquiries, customer acquisition cost (CPA), conversion rates, and revenue expansion."
            },
            {
              icon: Award,
              num: "04",
              title: "Creative & Technological Edge",
              desc: "Our design and engineering teams utilize modern AI workflows, high-performance web frameworks, and cinematic visuals to make your brand instantly memorable."
            },
            {
              icon: ShieldCheck,
              num: "05",
              title: "Affordable & Transparent Pricing",
              desc: "Clear deliverable milestones and fair, modular pricing packages designed to scale alongside your company without surprise fees or vendor lock-in."
            },
            {
              icon: HeartHandshake,
              num: "06",
              title: "Long-Term Partnership Mentality",
              desc: "We don't just finish a contract and vanish. We provide ongoing support, continuous conversion optimization, and quarterly strategic reviews to foster durable growth."
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#008D9B]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#008D9B]/10 flex items-center justify-center text-[#008D9B]">
                      <Icon size={24} />
                    </div>
                    <span className="text-xs font-black text-gray-300">{item.num}</span>
                  </div>
                  <h3 className="text-xl font-black text-[#07171C] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive 3-Column Table Section from Homepage */}
        <div className="mb-24 bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-12 border border-gray-100 shadow-sm">
          <div className="mb-8">
            <div className="text-xs font-bold text-[#008D9B] uppercase tracking-widest mb-2">
              Interactive Overview
            </div>
            <h2 className="text-3xl font-black text-[#07171C]">
              Explore the IGNITIO Core Pillars
            </h2>
          </div>
          <WhyLishSection />
        </div>

        {/* Comparison Table: IGNITIO vs Others */}
        <div className="bg-[#07171C] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden mb-24">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#008D9B]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mb-12">
            <div className="inline-block text-[#FDB813] text-xs font-bold tracking-widest uppercase mb-3">
              Direct Comparison
            </div>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight mb-4">
              Traditional Agencies vs. The IGNITIO Model
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Discover why scaling businesses choose our unified model over managing multiple independent vendors.
            </p>
          </div>

          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="py-4 px-4 font-bold uppercase tracking-wider">Dimension</th>
                  <th className="py-4 px-4 font-bold uppercase tracking-wider text-gray-400">Traditional Agencies</th>
                  <th className="py-4 px-4 font-bold uppercase tracking-wider text-[#FDB813]">IGNITIO Marketing Solutions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-gray-200">
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Scope & Capabilities</td>
                  <td className="py-4 px-4 text-gray-400">Fragmented (Only ads, or only design, or only code)</td>
                  <td className="py-4 px-4 font-semibold text-[#008D9B]">Full 360° Ecosystem (Consulting + Code + Ads + Events)</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Accountability</td>
                  <td className="py-4 px-4 text-gray-400">Blame passing between designers and marketers</td>
                  <td className="py-4 px-4 font-semibold text-[#008D9B]">Single unified point of contact & accountability</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Pricing Model</td>
                  <td className="py-4 px-4 text-gray-400">High retainers with hidden add-ons</td>
                  <td className="py-4 px-4 font-semibold text-[#008D9B]">Transparent, modular packages built for ROI</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Communication</td>
                  <td className="py-4 px-4 text-gray-400">Slow ticketing systems and junior account managers</td>
                  <td className="py-4 px-4 font-semibold text-[#008D9B]">Direct access to senior strategists and engineers</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Tech & Design Modernity</td>
                  <td className="py-4 px-4 text-gray-400">Dated templates and repetitive creative formulas</td>
                  <td className="py-4 px-4 font-semibold text-[#008D9B]">Bespoke UI/UX, AI acceleration, cutting-edge Next.js stack</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-md flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#07171C] mb-2">
              Let's Build Something Exceptional Together
            </h2>
            <p className="text-sm text-gray-600">
              Schedule a 30-minute discovery call with our leadership team today.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2 px-8 py-3.5 bg-[#008D9B] text-white font-bold text-xs tracking-wider uppercase rounded-full hover:bg-[#07171C] transition-all shadow-md shadow-[#008D9B]/20"
          >
            Start Your Journey <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </div>
  );
}
