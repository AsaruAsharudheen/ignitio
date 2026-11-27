"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const reasons = [
  {
    title: "Industry-Led Curriculum",
    desc: "Our courses aren't theoretical. They are built and taught by active industry professionals from top global tech companies.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Project-Based Learning",
    desc: "You will graduate with a portfolio of real-world projects that prove your capabilities to future employers.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Career Mentorship",
    desc: "From resume reviews to mock interviews, our dedicated career team works with you until you land your dream job.",
    image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Global Community",
    desc: "Join an elite network of alumni spread across the globe, opening doors to opportunities everywhere.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
  }
];

export default function WhyLishPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-orange font-semibold tracking-widest text-sm uppercase mb-4 block">The Lish Advantage</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-plum leading-tight">
            Why Choose <br />
            <span className="text-orange">Lish Education?</span>
          </h1>
        </motion.div>

        <div className="space-y-24">
          {reasons.map((reason, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}>
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 1 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2 relative h-[400px] lg:h-[600px] rounded-[2rem] overflow-hidden"
              >
                <Image src={reason.image} alt={reason.title} fill className="object-cover" />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 1 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2 flex flex-col gap-6"
              >
                <span className="text-8xl font-bold text-gray-100 block -mb-12 relative z-0">0{idx + 1}</span>
                <h2 className="text-4xl font-extrabold text-plum relative z-10">{reason.title}</h2>
                <p className="text-xl text-plum/70 font-light leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
}
