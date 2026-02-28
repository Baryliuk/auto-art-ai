"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 flex flex-col items-center justify-center text-center overflow-hidden">
      
      {/* Фонове світіння (Glassmorphism effect) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-slate-300/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Анімований Заголовок */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 relative z-10"
      >
        Transform Your Car <br className="hidden md:block" />
        Into <span className="text-white">Museum-Grade Art</span>
      </motion.h1>

      {/* Анімований Підзаголовок */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 relative z-10 font-light"
      >
        Choose from Vintage Racing, Engineering Blueprints, or Designer Sketches. Premium digital artwork for true enthusiasts.
      </motion.p>

      {/* Анімовані Кнопки */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="flex gap-4 relative z-10"
      >
        {/* Кнопка скролить до зони завантаження */}
        <Button size="lg" className="bg-slate-50 text-black hover:bg-slate-200" onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}>
          Create My Art Now
        </Button>
      </motion.div>

    </section>
  );
}