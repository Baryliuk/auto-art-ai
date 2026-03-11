import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import UploadSection from "@/components/UploadSection";
import Preloader from "@/components/Preloader";
import { Suspense } from "react"; // 1. Додаємо імпорт Suspense

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-[#3ecf8e]/30 selection:text-[#3ecf8e]">
      <Preloader />
      <Navbar />
      <div className="container mx-auto px-4">
        <Hero />
        
        {/* 2. Огортаємо UploadSection у Suspense із запасним станом (fallback) */}
        <Suspense fallback={<div className="text-center text-zinc-500 py-20">Loading interface...</div>}>
          <UploadSection />
        </Suspense>
        
      </div>
      <footer className="py-10 text-center text-zinc-600 text-sm border-t border-zinc-900 mt-20">
        <p>© 2026 AutoArt AI. Built by Barylukvv.</p>
      </footer>
    </main>
  );
}