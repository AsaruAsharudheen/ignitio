"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { 
  Megaphone, 
  TrendingUp, 
  Code2, 
  CalendarCheck, 
  Check, 
  ArrowRight
} from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";

const services = [
  {
    num: "01",
    id: "marketing-branding",
    slug: "marketing-branding",
    category: "MARKETING & BRANDING",
    icon: Megaphone,
    accentColor: "#008D9B",
    tagline: "Build a lasting brand identity and reach millions of high-intent buyers.",
    description: "From comprehensive brand positioning to targeted ROI-focused performance campaigns across search and social channels.",
    items: [
      "Brand Strategy & Identity",
      "Logo & Graphic Design",
      "Traditional Marketing",
      "Digital & Social Media Marketing",
      "Program-Based Marketing",
      "Social Media Management",
      "Digital Marketing",
      "SEO & Local SEO",
      "Google Business Profile",
      "Meta & Google Ads",
      "Content Creation",
      "Photography & Videography",
      "Video Editing & Motion Graphics"
    ]
  },
  {
    num: "02",
    id: "business-consulting",
    slug: "business-development",
    category: "BUSINESS DEVELOPMENT & CONSULTING",
    icon: TrendingUp,
    accentColor: "#10B981", // Fresh growth green matching brochure badge
    tagline: "Turn strategic ideas into viable, legally structured, fast-growing enterprises.",
    description: "Guidance on company setup, market validation, scalable operational roadmaps, sales channels, and corporate skills.",
    items: [
      "Business Startup Consulting",
      "Business Registration Support",
      "Planning",
      "Organizing",
      "Staffing",
      "Financial Arrangement",
      "Financial Consulting",
      "Business Planning",
      "Sales & Marketing Strategy",
      "Digital Transformation",
      "Market Research & Analysis",
      "Franchise & Expansion Planning",
      "Corporate Training & Workshops"
    ]
  },
  {
    num: "03",
    id: "it-solutions",
    slug: "it-solutions",
    category: "IT SOLUTIONS",
    icon: Code2,
    accentColor: "#F59E0B", // Amber gold matching brochure badge
    tagline: "Custom engineering, high-performance web systems, and intelligent automation.",
    description: "End-to-end technology implementation for modern digital commerce, workflow management, and cloud infrastructures.",
    items: [
      "Website Design & Development",
      "Mobile App Development",
      "Custom Software Development",
      "E-Commerce Solutions",
      "UI/UX Design",
      "CRM & ERP Solutions",
      "Cloud & Hosting Solutions",
      "AI & Automation Solutions",
      "Software Maintenance & Technical Support"
    ]
  },
  {
    num: "04",
    id: "event-planning",
    slug: "event-planner",
    category: "EVENT PLANNER",
    icon: CalendarCheck,
    accentColor: "#008D9B", // Deep Navy / Teal badge
    tagline: "Unforgettable corporate experiences, grand product launches, and brand activations.",
    description: "Complete turnkey event production, stage management, visual branding, and guest coordination.",
    items: [
      "Corporate Events",
      "Product Launches",
      "Business Conferences & Seminars",
      "Exhibitions & Trade Shows",
      "Brand Activation Campaigns",
      "College & Educational Events",
      "Award Ceremonies",
      "Wedding & Private Events",
      "Complete Event Branding & Promotion"
    ]
  }
];

export default function ProgramsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-28 px-6 md:px-12 bg-[#F4F8F8] relative overflow-hidden" id="services">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
              
              Our Core Services
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#07171C] leading-tight">
              Comprehensive Solutions <br />
              Under <span className="text-[#008D9B]">One Roof.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#07171C]/70 font-normal mt-4">
              Explore our four specialized divisions engineered to build, scale, and celebrate your business.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 text-[#008D9B] font-bold text-xs tracking-wider uppercase pb-1.5 border-b-2 border-[#008D9B] hover:text-[#07171C] hover:border-[#07171C] transition-colors group"
            >
              Request Custom Proposal
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((svc, index) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.num}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group relative bg-white rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-xl border border-[#008D9B]/10 hover:border-[#008D9B]/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top header of card */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: svc.accentColor }}
                      >
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-[#07171C]/50 uppercase">
                        Division {svc.num}
                      </span>
                    </div>

                    <span 
                      className="text-xs font-black px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: svc.accentColor }}
                    >
                      {svc.num}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#07171C] mb-3 group-hover:text-[#008D9B] transition-colors">
                    {svc.category}
                  </h3>

                  <p className="text-xs sm:text-sm font-semibold text-[#008D9B] mb-3">
                    {svc.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-500 font-normal leading-relaxed mb-6">
                    {svc.description}
                  </p>

                  {/* Bullet Items from brochure */}
                  <div className="pt-4 border-t border-gray-100">
                    <h4 className="text-[11px] font-bold text-[#07171C]/60 uppercase tracking-wider mb-3">
                      Included Capabilities:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {svc.items.map((item, itemIdx) => (
                        <li
                          key={item}
                          className={`${itemIdx >= 5 ? "hidden sm:flex" : "flex"} items-center gap-2 text-xs text-[#07171C]/85 font-medium`}
                        >
                          <span 
                            className="w-4 h-4 rounded-full flex items-center justify-center text-white shrink-0"
                            style={{ backgroundColor: svc.accentColor }}
                          >
                            <Check size={10} strokeWidth={3} />
                          </span>
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                    {svc.items.length > 5 && (
                      <Link
                        href={`/services/${svc.slug}`}
                        className="sm:hidden inline-flex items-center gap-1.5 mt-3 text-xs font-bold text-[#008D9B] hover:text-[#07171C] transition-colors"
                      >
                        + {svc.items.length - 5} more specialties in full details
                        <ArrowRight size={12} />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Card CTA Link */}
                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <Link 
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#07171C] group-hover:text-[#008D9B] transition-colors uppercase tracking-wider"
                  >
                    Explore Division Details
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <span className="text-xs font-bold text-gray-400">
                    {svc.items.length} Specialties
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
