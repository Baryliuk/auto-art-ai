"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 flex flex-col items-center justify-center text-center overflow-hidden">
      
      {/* Технічне фонове світіння (Supabase Green) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#3ecf8e]/5 blur-[120px] rounded-full pointer-events-none" />

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 relative z-10"
      >
        Transform Your Car <br className="hidden md:block" />
        Into <span className="text-[#3ecf8e]">Premium Art</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 relative z-10 font-light"
      >
        Choose from Holographic Blueprints, GTA Style Art, or Studio Renders. Professional AI generation for true enthusiasts.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="flex gap-4 relative z-10"
      >
        <Button 
          size="lg" 
          className="bg-[#3ecf8e] text-black hover:bg-[#2bb279] shadow-[0_0_20px_rgba(62,207,142,0.2)]" 
          onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Create My Art Now
        </Button>
      </motion.div>
    </section>
  );
}