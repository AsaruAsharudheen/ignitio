"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Globe, Clock, Send } from "lucide-react";
import BackgroundAnimation from "@/components/BackgroundAnimation";

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#F8FBFB] py-20 px-6 md:px-12 overflow-hidden">
      <BackgroundAnimation />
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block text-[#008D9B] text-xs font-bold tracking-widest uppercase mb-4">
            
            Let's Build Something Great Together
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#07171C] leading-tight mb-4">
            Contact <span className="text-[#008D9B]">IGNITIO.</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Have a project in mind or need expert business & marketing guidance? Connect with our team in Palakkad, Kerala.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col gap-6">
              <h2 className="text-xl font-bold text-[#07171C] border-b border-gray-100 pb-4">
                Office Headquarters
              </h2>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#008D9B]/10 flex items-center justify-center text-[#008D9B] shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase text-gray-400 mb-1">Address</h3>
                  <p className="text-sm font-semibold text-[#07171C] leading-relaxed">
                    2nd Floor, Mechery Mall<br />
                    Pattambi Road, Koppam<br />
                    Palakkad, Kerala – 679307
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#008D9B]/10 flex items-center justify-center text-[#008D9B] shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase text-gray-400 mb-1">Phone Number</h3>
                  <a href="tel:+918606006909" className="text-sm font-bold text-[#008D9B] hover:underline">
                    +91 8606 006 909
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#008D9B]/10 flex items-center justify-center text-[#008D9B] shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase text-gray-400 mb-1">Email Address</h3>
                  <a href="mailto:info.ignitio@gmail.com" className="text-sm font-bold text-[#07171C] hover:text-[#008D9B]">
                    info.ignitio@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#008D9B]/10 flex items-center justify-center text-[#008D9B] shrink-0">
                  <Globe size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase text-gray-400 mb-1">Official Website</h3>
                  <p className="text-sm font-bold text-[#07171C]">
                    www.ignitio.in
                  </p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-[#07171C] text-white p-8 rounded-3xl border border-[#008D9B]/20 shadow-md">
              <div className="flex items-center gap-2 text-[#FDB813] text-xs font-bold uppercase tracking-wider mb-2">
                <Clock size={16} /> Business Hours
              </div>
              <p className="text-sm text-white/80">Monday – Saturday: 9:00 AM – 6:30 PM</p>
              <p className="text-xs text-white/50 mt-1">Sunday: Closed (Emergency & Event support on appointment)</p>
            </div>
          </div>

          {/* Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-black text-[#07171C] mb-2">Send Us a Message</h2>
            <p className="text-sm text-gray-500 mb-8">
              Fill out the details below and our solution specialists will get back to you within 24 hours.
            </p>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Thank you! Your message has been received."); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#07171C] uppercase mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#008D9B] text-sm text-[#07171C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#07171C] uppercase mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#008D9B] text-sm text-[#07171C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#07171C] uppercase mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="yourname@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#008D9B] text-sm text-[#07171C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#07171C] uppercase mb-2">Service of Interest</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#008D9B] text-sm text-[#07171C] bg-white">
                    <option>Marketing & Branding</option>
                    <option>Business Development & Consulting</option>
                    <option>IT & Software Solutions</option>
                    <option>Event Planning & Activation</option>
                    <option>Complete 360° Business Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#07171C] uppercase mb-2">Your Business & Requirements</label>
                <textarea 
                  rows={4} 
                  required
                  placeholder="Tell us about your brand, current challenges, or upcoming launch..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#008D9B] text-sm text-[#07171C]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-[#008D9B] text-white text-xs font-bold tracking-wider uppercase rounded-full hover:bg-[#07171C] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#008D9B]/25"
              >
                <Send size={15} />
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
