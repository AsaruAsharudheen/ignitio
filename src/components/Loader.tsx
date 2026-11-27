"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if already visited in this session
    const hasVisited = sessionStorage.getItem("lish_visited_v2");
    if (hasVisited) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("lish_visited_v2", "true");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white overflow-hidden"
        >
          <div className="relative flex flex-col items-center">
            
            {/* Elegant Logo Reveal */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center justify-center mb-8"
            >
              <div className="relative h-20 w-[240px]">
                <Image 
                  src="/logo.png" 
                  alt="Lish Education Logo" 
                  fill 
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>

            {/* Smooth Progress Bar */}
            <div className="w-48 h-[2px] bg-gray-100 rounded-full overflow-hidden mt-4">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-full bg-[#FF2E5B]"
              />
            </div>
            
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
