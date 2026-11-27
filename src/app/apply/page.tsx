"use client";

import { motion } from "framer-motion";

export default function ApplyPage() {
  return (
    <div className="min-h-screen bg-ivory pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-orange font-semibold tracking-widest text-sm uppercase mb-4 block">Admissions</span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-plum leading-tight">
            Apply to <span className="text-orange">Lish Education</span>
          </h1>
          <p className="text-lg text-plum/70 font-light mt-6 max-w-2xl mx-auto">
            Take the first step towards a transformative career. Fill out the application form below and our admissions team will get in touch with you shortly.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold tracking-widest text-plum uppercase">First Name</label>
                <input type="text" className="border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-orange transition-colors" placeholder="John" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold tracking-widest text-plum uppercase">Last Name</label>
                <input type="text" className="border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-orange transition-colors" placeholder="Doe" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold tracking-widest text-plum uppercase">Email Address</label>
                <input type="email" className="border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-orange transition-colors" placeholder="john@example.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold tracking-widest text-plum uppercase">Phone Number</label>
                <input type="tel" className="border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-orange transition-colors" placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold tracking-widest text-plum uppercase">Program of Interest</label>
              <select className="border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-orange transition-colors text-plum/70">
                <option value="">Select a program</option>
                <option value="digital-marketing">Digital Marketing & AI</option>
                <option value="software-dev">Full Stack Software Development</option>
                <option value="ui-ux">UI/UX & Product Design</option>
                <option value="data-science">Data Science & Analytics</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold tracking-widest text-plum uppercase">Why do you want to join us?</label>
              <textarea rows={4} className="border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-orange transition-colors resize-none" placeholder="Tell us about your goals..."></textarea>
            </div>

            <button type="submit" className="w-full py-5 bg-burgundy text-white font-bold text-sm tracking-widest uppercase hover:bg-orange transition-colors duration-300">
              Submit Application
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
