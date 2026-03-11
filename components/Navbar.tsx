"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/60 bg-zinc-950/60 backdrop-blur-xl transition-all">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        <Link href="/" className="flex items-center gap-3 group">
          <span className="font-bold text-xl tracking-wide text-white">
            AutoArt <span className="text-zinc-500 font-light">AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
          <button onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Styles</button>
        </nav>

        <Button 
          variant="outline" 
          className="rounded-full border-zinc-700 bg-transparent text-white hover:bg-[#3ecf8e] hover:text-black hover:border-[#3ecf8e] transition-all px-6 font-semibold"
          onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Start Creating
        </Button>
      </div>
    </header>
  );
}