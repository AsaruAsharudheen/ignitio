"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "4", label: "Integrated Divisions", suffix: "" },
  { value: "35+", label: "Specialized Services", suffix: "" },
  { value: "5+", label: "Years of Experience", suffix: "" },
  { value: "100%", label: "Client Dedicated Support", suffix: "" },
];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-[#07171C] py-20 px-6 md:px-12 border-y border-[#008D9B]/20 relative overflow-hidden">
      {/* Background Teal Accents */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#008D9B]/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#FDB813]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 divide-x-0 md:divide-x divide-white/10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center md:items-start md:pl-10 first:pl-0 text-center md:text-left"
            >
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-2 tracking-tight">
                {stat.value}
                <span className="text-[#FDB813]">.</span>
              </h3>
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-white/70 uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
