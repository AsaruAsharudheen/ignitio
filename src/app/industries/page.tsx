"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Building2, ShoppingBag, Stethoscope, GraduationCap, Home, Factory, Rocket, Coffee } from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";
import { industriesData } from "@/lib/data";

const industryIcons: Record<string, any> = {
  education: GraduationCap,
  healthcare: Stethoscope,
  retail: ShoppingBag,
  "real-estate": Home,
  manufacturing: Factory,
  startups: Rocket,
  hospitality: Coffee,
  ecommerce: ShoppingBag,
};

export default function IndustriesPage() {
  return (
    <div className="relative min-h-screen bg-[#F8FBFB] py-20 px-6 md:px-12 overflow-hidden">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="max-w-4xl mb-20">
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
            Domain Expertise & Sectors
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#07171C] leading-[1.1] mb-6">
            Industry Solutions Engineered for <br />
            <span className="text-[#008D9B]">Measurable Market Impact.</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">
            Every sector has unique consumer behaviors, compliance frameworks, and distribution models. IGNITIO customizes marketing, digital infrastructure, and business consulting for the specific dynamics of your industry.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {industriesData.map((ind, idx) => {
            const Icon = industryIcons[ind.slug] || Building2;
            return (
              <motion.div
                key={ind.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#008D9B]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#008D9B]/10 flex items-center justify-center text-[#008D9B] group-hover:bg-[#008D9B] group-hover:text-white transition-all duration-300">
                      <Icon size={28} />
                    </div>
                    <span className="text-xs font-black tracking-widest text-gray-400 uppercase">
                      Sector 0{idx + 1}
                    </span>
                  </div>

                  <h2 className="text-2xl font-black text-[#07171C] mb-2 group-hover:text-[#008D9B] transition-colors">
                    {ind.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                    {ind.desc}
                  </p>

                  <div className="bg-[#F8FBFB] rounded-2xl p-5 border border-gray-100 mb-6">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      Key Capabilities for {ind.name}
                    </div>
                    <ul className="space-y-2">
                      {ind.solutions.map((sol, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-2 text-xs font-semibold text-[#07171C]">
                          <CheckCircle2 size={13} className="text-[#008D9B] shrink-0" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#008D9B] tracking-wider uppercase group-hover:text-[#07171C] transition-colors"
                  >
                    Consult Our {ind.name} Team <ArrowRight size={13} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Why Industry Specific Strategy Matters */}
        <div className="bg-[#07171C] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden mb-24">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#008D9B]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mb-12">
            <div className="inline-block text-[#FDB813] text-xs font-bold tracking-widest uppercase mb-3">
              Specialized Execution
            </div>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight mb-4">
              Generic Marketing Fails. Industry Tailored Execution Wins.
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              We do not apply cookie-cutter templates. Healthcare requires patient privacy and empathy; real estate requires local geo-fencing and high-value conversion pipelines; e-commerce demands instant ROAS and cart recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
            {[
              {
                title: "Deep Market Research",
                desc: "We analyze competitor positioning, customer acquisition cost thresholds, and local market trends."
              },
              {
                title: "Compliance & Standards",
                desc: "Every campaign and digital asset meets relevant sector regulations, data privacy, and ethical norms."
              },
              {
                title: "Rapid Deployment",
                desc: "Pre-calibrated funnels, creative design language, and proven ad architectures ready for fast launch."
              }
            ].map((box, i) => (
              <div key={i} className="border border-white/10 rounded-2xl p-6 bg-white/[0.03]">
                <div className="text-lg font-black text-[#FDB813] mb-2">0{i + 1}</div>
                <h3 className="text-base font-bold mb-2 text-white">{box.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-md flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#07171C] mb-2">
              Don't See Your Industry Listed?
            </h2>
            <p className="text-sm text-gray-600">
              Our multidisciplinary team adapts quickly to emerging niches and specialized B2B / B2C categories.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2 px-8 py-3.5 bg-[#008D9B] text-white font-bold text-xs tracking-wider uppercase rounded-full hover:bg-[#07171C] transition-all shadow-md shadow-[#008D9B]/20"
          >
            Discuss Custom Scope <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </div>
  );
}
