"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { CarFront } from "lucide-react";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950 text-white"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="w-20 h-20 rounded-full border border-zinc-800 flex items-center justify-center mb-6">
              <CarFront className="w-10 h-10 text-[#3ecf8e]" />
              <motion.div 
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-[#3ecf8e]/30"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xl font-bold tracking-[0.2em] uppercase text-white">
              AutoArt <span className="font-light text-zinc-500">AI</span>
            </span>
            <div className="w-48 h-[1px] bg-zinc-900 relative overflow-hidden">
              <motion.div 
                animate={{ left: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-[#3ecf8e] to-transparent"
              />
            </div>
            <span className="text-[10px] text-zinc-600 uppercase tracking-widest mt-2">
              Initializing Engine
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}