import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import UploadSection from "@/components/UploadSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 selection:bg-purple-500/30">
      <Navbar />
      <div className="container mx-auto px-4">
        <Hero />
        {/* Тут пізніше буде блок з прикладами */}
        
        <UploadSection />
      </div>
      {/* Простий футер */}
      <footer className="py-10 text-center text-slate-500 text-sm border-t border-slate-800 mt-20">
        <p>© 2026 AutoArt AI. Built Barylukvv.</p>
      </footer>
    </main>
  );
}