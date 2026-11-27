"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const posts = [
  {
    title: "The Future of AI in Digital Marketing",
    category: "Insights",
    date: "Oct 12, 2026",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    slug: "future-of-ai"
  },
  {
    title: "How to Build a Portfolio That Gets You Hired",
    category: "Career Advice",
    date: "Oct 05, 2026",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
    slug: "build-portfolio"
  },
  {
    title: "Mastering React Server Components in Next.js 15",
    category: "Tutorials",
    date: "Sep 28, 2026",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    slug: "mastering-react"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-ivory pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-orange font-semibold tracking-widest text-sm uppercase mb-4 block">Journal</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-plum leading-tight">
            Latest <br />
            <span className="text-orange">Insights.</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="relative h-[300px] w-full rounded-2xl overflow-hidden mb-6">
                  <Image 
                    src={post.image} 
                    alt={post.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full">
                    <span className="text-xs font-bold tracking-widest uppercase text-plum">{post.category}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-sm font-medium text-plum/50">{post.date}</span>
                  <h3 className="text-2xl font-bold text-plum group-hover:text-orange transition-colors">
                    {post.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
