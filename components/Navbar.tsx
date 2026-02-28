"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";


export default function Navbar() {
  return (
    // Фіксований хедер з ефектом розмитого скла (backdrop-blur)
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/40 bg-background/60 backdrop-blur-xl transition-all">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Логотип: Іконка + Текст */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="font-bold text-xl tracking-wide text-white">
            AutoArt <span className="text-slate-400 font-light">AI</span>
          </span>
        </Link>

        {/* Навігація для вигляду "справжнього" бізнесу (навіть якщо це поки односторінковик) */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          <button onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Styles</button>
          <button onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">How it Works</button>
        </nav>

        {/* Кнопка дії (CTA) - стильна, з контуром */}
        <Button 
          variant="outline" 
          className="rounded-full border-slate-700 bg-transparent text-white hover:bg-white hover:text-black transition-all px-6 font-semibold"
          onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Start Creating
        </Button>
        
      </div>
    </header>
  );
}