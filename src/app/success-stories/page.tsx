"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stories = [
  {
    name: "Sarah Jenkins",
    role: "UX Designer at Google",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    quote: "Lish Education didn't just teach me design tools; it taught me how to think like a designer. The mentorship was unparalleled."
  },
  {
    name: "Michael Chang",
    role: "Senior Developer at Meta",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    quote: "The rigor of the curriculum prepared me perfectly for the technical interviews at FAANG companies."
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director at Nike",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
    quote: "Switching careers seemed impossible until I found Lish. They gave me the confidence and the exact skills needed to pivot successfully."
  }
];

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-plum pt-32 pb-20 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-orange font-semibold tracking-widest text-sm uppercase mb-4 block">Alumni Success</span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Meet The <br />
            <span className="text-orange">Changemakers.</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {stories.map((story, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="flex flex-col gap-6 group"
            >
              <div className="relative h-[400px] w-full rounded-2xl overflow-hidden mb-4">
                <Image 
                  src={story.image} 
                  alt={story.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <p className="text-xl font-light italic leading-relaxed text-white/80">
                "{story.quote}"
              </p>
              <div>
                <h4 className="text-xl font-bold">{story.name}</h4>
                <p className="text-orange text-sm font-semibold tracking-widest uppercase mt-1">{story.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
