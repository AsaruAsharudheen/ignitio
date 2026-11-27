"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Industries", path: "/industries" },
  { name: "Why Ignitio", path: "/why-ignitio" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out px-6 md:px-12 flex items-center",
          isScrolled 
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#008D9B]/10 py-3.5" 
            : "bg-white/70 backdrop-blur-sm border-b border-gray-100/60 py-4"
        )}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          
          {/* Logo with proper horizontal aspect ratio and ample breathing room */}
          <Link href="/" className="flex items-center z-50 group py-0.5">
            <div className="relative h-[42px] w-[165px] sm:h-[48px] sm:w-[190px] md:h-[50px] md:w-[200px] transition-transform duration-300 group-hover:scale-[1.02]">
              <Image 
                src="/ignitio-logo.svg" 
                alt="IGNITIO Marketing Solutions Logo" 
                fill 
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={cn(
                  "text-sm font-semibold tracking-wide transition-all duration-200 relative group py-1",
                  pathname === link.path ? "text-[#008D9B]" : "text-[#07171C]/80 hover:text-[#008D9B]"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-[2px] bg-[#008D9B] transition-all duration-300",
                  pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            ))}
            
            <div className="flex items-center gap-3.5 ml-3">
              <a 
                href="tel:+918606006909"
                className="hidden xl:flex items-center gap-2 text-xs font-bold text-[#07171C] bg-[#F0F8F9] px-3.5 py-2.5 rounded-full border border-[#008D9B]/20 hover:border-[#008D9B] transition-colors"
              >
                <Phone size={13} className="text-[#008D9B]" />
                +91 8606 006 909
              </a>

              <Link 
                href="/contact"
                className="px-6 py-2.5 bg-[#008D9B] text-white text-xs font-bold tracking-wider uppercase rounded-full hover:bg-[#07171C] transition-all duration-300 shadow-md shadow-[#008D9B]/25 flex items-center gap-2 group"
              >
                Get Started
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden z-50 text-[#07171C] p-2 hover:bg-[#008D9B]/10 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-white/98 backdrop-blur-xl flex flex-col pt-28 px-8 pb-12 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6 text-xl font-bold">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "transition-colors flex items-center justify-between border-b border-gray-100 pb-4",
                    pathname === link.path ? "text-[#008D9B]" : "text-[#07171C] hover:text-[#008D9B]"
                  )}
                >
                  {link.name}
                  <ArrowUpRight size={18} className="text-gray-400" />
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <a 
                href="tel:+918606006909"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-[#07171C] bg-[#F0F8F9] py-3.5 rounded-xl border border-[#008D9B]/20"
              >
                <Phone size={16} className="text-[#008D9B]" />
                Call +91 8606 006 909
              </a>
              <Link 
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 text-center py-4 bg-[#008D9B] text-white font-bold rounded-xl shadow-lg shadow-[#008D9B]/30"
              >
                Contact Us Today
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
