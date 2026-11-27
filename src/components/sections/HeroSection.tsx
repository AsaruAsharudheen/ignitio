'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Layers,
} from 'lucide-react';
import BackgroundAnimation from '@/components/BackgroundAnimation';

const highlights = [
  {
    icon: Layers,
    label: '4 Integrated Divisions',
    value: 'Marketing, IT, Consulting & Events',
  },
  {
    icon: Zap,
    label: 'High-Performance ROI',
    value: 'Result-Driven Strategies & Growth',
  },
  {
    icon: ShieldCheck,
    label: 'End-to-End Support',
    value: 'From Inception to Scaled Execution',
  },
];

export default function HeroSection() {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section className="relative min-h-[92vh] pt-32 pb-20 px-6 md:px-12 flex flex-col justify-center bg-gradient-to-b from-[#F0F7F8] via-[#F8FBFB] to-white overflow-hidden">
      <BackgroundAnimation />

      {/* Decorative Brand Accent Arc */}
      <div className="absolute top-0 right-0 w-[55%] h-[90%] pointer-events-none opacity-20 hidden lg:block">
        <svg viewBox="0 0 500 500" className="w-full h-full">
          <circle
            cx="350"
            cy="150"
            r="280"
            fill="none"
            stroke="#008D9B"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle
            cx="350"
            cy="150"
            r="220"
            fill="none"
            stroke="#FDB813"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 my-auto">
        {/* Left Content (7 cols) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 flex flex-col gap-6 lg:pr-6"
        >
          {/* Eyebrow badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2"
          >
            <span className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase">
              
              Ignitio Marketing Solutions
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-[4.75rem] font-black text-[#07171C] leading-[1.08] tracking-tight"
          >
            IGNITING <span className="text-[#008D9B]">IDEAS.</span>
            <br />
            ACCELERATING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008D9B] to-[#00B4D8]">
              SUCCESS
            </span>
            <span className="text-[#FDB813]">.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[#07171C]/75 font-normal leading-relaxed max-w-xl"
          >
            We provide end-to-end solutions in{' '}
            <strong className="text-[#008D9B] font-semibold">marketing</strong>,{' '}
            <strong className="text-[#008D9B] font-semibold">technology</strong>
            ,{' '}
            <strong className="text-[#008D9B] font-semibold">
              business development
            </strong>
            , and{' '}
            <strong className="text-[#008D9B] font-semibold">
              event management
            </strong>{' '}
            to help your business grow and succeed.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-4 flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              href="#services"
              className="w-full sm:w-auto bg-[#008D9B] text-white px-8 py-4 rounded-full font-bold text-sm tracking-wider uppercase hover:bg-[#07171C] transition-all shadow-xl shadow-[#008D9B]/25 flex items-center justify-center gap-2 group"
            >
              Explore Our Services
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto bg-white border-2 border-[#008D9B]/40 text-[#07171C] px-8 py-4 rounded-full font-bold text-sm tracking-wider uppercase hover:border-[#008D9B] hover:text-[#008D9B] transition-colors flex items-center justify-center"
            >
              Contact Us
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Hero Visual (5 cols) - Clean Branded Background Element without student photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Main Card with elegant gradient background, radial mesh glow and logo motif */}
          <div>
     <img src="/hero-image-right.png" alt="" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
