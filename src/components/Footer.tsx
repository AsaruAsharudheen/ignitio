import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Globe, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#07171C] text-white/80 pt-20 pb-10 px-6 md:px-12 border-t border-white/10 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#008D9B]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FDB813]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 relative z-10">
        
        {/* Brand Column (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Link href="/" className="flex items-center">
            <div className="relative h-14 w-[210px]">
              <Image 
                src="/ignitio-logo-white.svg" 
                alt="IGNITIO Marketing Solutions Logo" 
                fill 
                className="object-contain object-left"
              />
            </div>
          </Link>
          <p className="text-sm font-normal text-white/70 leading-relaxed max-w-sm">
            Igniting Ideas. Accelerating Success. We provide end-to-end solutions in marketing, technology, business development and event management to help your business grow and succeed.
          </p>
          <div className="flex gap-3 mt-2">
            {[
              { label: "IG", name: "Instagram", href: "https://instagram.com" },
              { label: "FB", name: "Facebook", href: "https://facebook.com" },
              { label: "IN", name: "LinkedIn", href: "https://linkedin.com" },
              { label: "WA", name: "WhatsApp", href: "https://wa.me/918606006909" },
            ].map((social) => (
              <a 
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#008D9B] hover:border-[#008D9B] hover:text-white transition-all text-xs font-bold text-white/80"
                aria-label={social.name}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links (2 cols) */}
        <div className="lg:col-span-2">
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs border-l-2 border-[#008D9B] pl-2.5">Quick Links</h4>
          <ul className="flex flex-col gap-3">
            {[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/about" },
              { name: "Our Services", href: "/services" },
              { name: "Industries Served", href: "/industries" },
              { name: "Why Ignitio", href: "/why-ignitio" },
              { name: "Contact Us", href: "/contact" },
            ].map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="hover:text-[#FDB813] transition-colors text-sm flex items-center group text-white/70">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Core Services (3 cols) */}
        <div className="lg:col-span-3">
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs border-l-2 border-[#008D9B] pl-2.5">Our Services</h4>
          <ul className="flex flex-col gap-3">
            {[
              "Marketing & Branding",
              "Business Development & Consulting",
              "IT Solutions",
              "Event Planning & Activation",
              "Custom Software Development",
              "Meta & Google Ads Campaign",
            ].map((item) => (
              <li key={item}>
                <Link href="/#services" className="hover:text-[#FDB813] transition-colors text-sm flex items-center group text-white/70">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info (3 cols) */}
        <div className="lg:col-span-3">
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs border-l-2 border-[#FDB813] pl-2.5">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-[#008D9B] shrink-0 mt-0.5" />
              <span>
                2nd Floor, Mechery Mall<br />
                Pattambi Road, Koppam<br />
                Palakkad, Kerala – 679307
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-[#008D9B] shrink-0" />
              <a href="tel:+918606006909" className="hover:text-[#FDB813] transition-colors font-medium">
                +91 8606 006 909
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-[#008D9B] shrink-0" />
              <a href="mailto:info.ignitio@gmail.com" className="hover:text-[#FDB813] transition-colors">
                info.ignitio@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Globe size={18} className="text-[#008D9B] shrink-0" />
              <a href="https://www.ignitio.in" target="_blank" rel="noreferrer" className="hover:text-[#FDB813] transition-colors">
                www.ignitio.in
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
        <p>© 2026 IGNITIO Marketing Solutions. All Rights Reserved. Let's Build Something Great Together!</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
