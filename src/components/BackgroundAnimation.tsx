"use client";

import { motion } from "framer-motion";

interface BackgroundAnimationProps {
  variant?: "light" | "dark";
  showGridLines?: boolean;
}

export default function BackgroundAnimation({ 
  variant = "light",
  showGridLines = true 
}: BackgroundAnimationProps) {
  const isDark = variant === "dark";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Cyan/Teal dynamic glow */}
      <motion.div
        animate={{
          x: [0, 40, 0, -40, 0],
          y: [0, 25, 50, 25, 0],
          scale: [1, 1.08, 1, 0.94, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className={`absolute -top-[20%] -left-[10%] w-[60%] h-[80%] rounded-full blur-[120px] ${
          isDark 
            ? "bg-gradient-to-r from-[#008D9B]/15 to-[#FDB813]/8" 
            : "bg-gradient-to-r from-[#008D9B]/10 to-[#FDB813]/5"
        }`}
      />
      
      {/* Subtle gold / dark ambient glow */}
      <motion.div
        animate={{
          x: [0, -50, 0, 50, 0],
          y: [0, -30, -60, -30, 0],
          scale: [1, 0.92, 1.08, 1, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className={`absolute -bottom-[20%] -right-[10%] w-[70%] h-[70%] rounded-full blur-[120px] ${
          isDark 
            ? "bg-gradient-to-l from-[#008D9B]/20 to-[#FDB813]/10" 
            : "bg-gradient-to-l from-[#008D9B]/10 to-[#FDB813]/8"
        }`}
      />
      
      {/* Architectural Geometric Grid Lines (Clean & Visible) */}
      {showGridLines && (
        <div 
          className={`absolute inset-0 ${
            isDark ? "opacity-[0.05]" : "opacity-[0.045]"
          }`}
          style={{ 
            backgroundImage: `
              linear-gradient(to right, ${isDark ? '#00B4D8' : '#008D9B'} 1px, transparent 1px),
              linear-gradient(to bottom, ${isDark ? '#00B4D8' : '#008D9B'} 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px'
          }}
        />
      )}

      {/* Subtle intersecting dot coordinates */}
      {showGridLines && (
        <div 
          className={`absolute inset-0 ${
            isDark ? "opacity-[0.1]" : "opacity-[0.07]"
          }`}
          style={{ 
            backgroundImage: `radial-gradient(${isDark ? '#00B4D8' : '#008D9B'} 1.5px, transparent 1.5px)`,
            backgroundSize: '48px 48px'
          }}
        />
      )}
    </div>
  );
}
