"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

const stories = [
  {
    name: "Dr. K. Menon",
    program: "Healthcare & Clinic Group",
    role: "Founder, Apex Wellness Clinics",
    quote: "IGNITIO transformed our complete brand presence. Their digital marketing campaigns and Google Business optimization brought a 300% increase in patient appointment bookings.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Arun Varma",
    program: "Retail & E-Commerce",
    role: "Managing Director, Malabar Lifestyle",
    quote: "From custom e-commerce web development to targeted Meta ad campaigns, IGNITIO handled the entire technical and creative lifecycle flawlessly.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Sujith Narayanan",
    program: "Corporate & Real Estate",
    role: "CEO, Horizon Spaces",
    quote: "Their event planning team orchestrated our flagship property launch expo in Kerala with incredible precision, from 3D stage branding to live media coverage.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  }
];

export default function SuccessStories() {
  return (
    <section className="py-28 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:text-center max-w-2xl mx-auto"
        >
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
            
            Client Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#07171C] mb-4">
            What Our Partners <span className="text-[#008D9B]">Say About Us.</span>
          </h2>
          <p className="text-base text-gray-600">
            Real feedback from business owners, directors, and entrepreneurs accelerated by Ignitio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-[#F4F8F8] p-8 rounded-3xl border border-[#008D9B]/10 relative flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <div>
                <Quote size={32} className="text-[#008D9B]/30 mb-6" />
                <p className="text-sm text-gray-700 leading-relaxed italic mb-8">
                  "{story.quote}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#008D9B]/40">
                  <Image src={story.image} alt={story.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#07171C]">{story.name}</h4>
                  <p className="text-xs text-[#008D9B] font-semibold">{story.role}</p>
                  <p className="text-[11px] text-gray-500">{story.program}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
