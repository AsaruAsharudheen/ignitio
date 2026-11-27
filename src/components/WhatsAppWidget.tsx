"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import Image from "next/image";

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = "918606006909";
  const message = "Hello IGNITIO! I would like to inquire about your marketing and business solutions.";

  const handleSend = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="bg-[#008D9B] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full bg-white/20 p-1 flex items-center justify-center">
                <span className="w-2.5 h-2.5 bg-[#FDB813] rotate-45" />
              </div>
              <div>
                <h4 className="font-bold text-sm">IGNITIO Support</h4>
                <p className="text-[11px] text-white/80">Typically replies instantly</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
          
          <div className="p-4 bg-[#F8FBFB]">
            <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm border border-gray-100 text-xs text-gray-700 mb-3">
              Hello! 👋 Welcome to <strong>IGNITIO Marketing Solutions</strong>. How can we accelerate your business today?
            </div>
            
            <button
              onClick={handleSend}
              className="w-full py-2.5 px-4 bg-[#25D366] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#1EBE5D] transition-colors shadow-md shadow-[#25D366]/20"
            >
              <MessageCircle size={15} />
              Chat on WhatsApp
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full flex items-center justify-center shadow-xl shadow-[#25D366]/30 transition-transform duration-300 hover:scale-105"
        aria-label="Open WhatsApp Chat"
      >
        <MessageCircle size={28} />
      </button>
    </div>
  );
}
