"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, Loader2 } from "lucide-react";
import Image from "next/image";
import { createCheckoutSession } from "@/app/actions/stripe";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function UploadSection() {
    const [selectedFile, setSelectedFile] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false); // Для завантаження в Supabase
    const [isGenerating, setIsGenerating] = useState(false); // Для роботи ШІ після оплати
    const [resultImage, setResultImage] = useState<string | null>(null);
    const [selectedStyle, setSelectedStyle] = useState<string>("blueprint");
    
    const searchParams = useSearchParams();
    const isSuccess = searchParams.get("success") === "true";

    // Авто-запуск ШІ після успішної оплати
    useEffect(() => {
        const savedImage = localStorage.getItem("pending_car_image");
        if (isSuccess && savedImage) {
            setSelectedFile(savedImage);
            handleGenerate(savedImage); // Передаємо URL напряму
            localStorage.removeItem("pending_car_image");
        }
    }, [isSuccess]);

    // Завантаження фото в хмару Supabase
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);

        const fileName = `${Date.now()}-${file.name}`;
        const { data, error } = await supabase.storage
            .from('car-images')
            .upload(fileName, file);

        if (error) {
            console.error("Помилка завантаження:", error.message);
            setIsUploading(false);
            return;
        }

        const { data: { publicUrl } } = supabase.storage
            .from('car-images')
            .getPublicUrl(fileName);

        setSelectedFile(publicUrl);
        localStorage.setItem("pending_car_image", publicUrl);
        setIsUploading(false);
    };

    // Звернення до нашого API (ШІ)
    const handleGenerate = async (imageUrl?: string) => {
        const targetImage = imageUrl || selectedFile;
        if (!targetImage) return;

        setIsGenerating(true);
        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ image: targetImage, style: selectedStyle }),
            });
            const data = await response.json();
            setResultImage(data.url);
        } catch (error) {
            console.error("Error generating image:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    // Спільний стан завантаження для анімації сканера
    const isProcessing = isUploading || isGenerating;

  return (
        <section className="py-20 px-4 max-w-2xl mx-auto text-center" id="upload">
            
            {/* Вибір стилю залишається без змін */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 text-left">
                <div onClick={() => setSelectedStyle("blueprint")} className={`cursor-pointer rounded-xl p-4 border-2 transition-all ${selectedStyle === "blueprint" ? "border-blue-500 bg-blue-500/10" : "border-slate-800 bg-slate-900/50 hover:border-slate-600"}`}>
                    <h3 className="font-bold text-white mb-1">📐 Blueprint</h3>
                    <p className="text-xs text-slate-400">Holographic & Neon</p>
                </div>
                <div onClick={() => setSelectedStyle("vintage")} className={`cursor-pointer rounded-xl p-4 border-2 transition-all ${selectedStyle === "vintage" ? "border-orange-500 bg-orange-500/10" : "border-slate-800 bg-slate-900/50 hover:border-slate-600"}`}>
                    <h3 className="font-bold text-white mb-1">🏁 Vintage</h3>
                    <p className="text-xs text-slate-400">GTA Style Art</p>
                </div>
                <div onClick={() => setSelectedStyle("sketch")} className={`cursor-pointer rounded-xl p-4 border-2 transition-all ${selectedStyle === "sketch" ? "border-slate-300 bg-slate-300/10" : "border-slate-800 bg-slate-900/50 hover:border-slate-600"}`}>
                    <h3 className="font-bold text-white mb-1">✏️ Studio</h3>
                    <p className="text-xs text-slate-400">Aggressive lighting</p>
                </div>
            </div>

            <h2 className="text-3xl font-bold mb-8">Ready to create?</h2>

            {/* Зона відображення результату ПІСЛЯ безкоштовної генерації */}
            {resultImage ? (
                <div className="space-y-6 border border-slate-800 p-6 rounded-2xl bg-slate-900/30">
                    <h3 className="text-xl font-bold text-white">Your Masterpiece is Ready</h3>
                    
                    {/* Контейнер з картинкою: розмиття + водяний знак (захист від крадіжки) */}
                    <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-slate-700 select-none">
                        <Image 
                            src={resultImage} 
                            alt="Generated Art" 
                            fill 
                            className="object-cover blur-[3px] brightness-75 pointer-events-none" 
                        />
                        {/* Водяний знак поверх */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 pointer-events-none">
                            <span className="text-white/40 font-black text-3xl md:text-5xl rotate-[-25deg] tracking-widest uppercase border-4 border-white/40 p-4 rounded-xl">
                                PREVIEW ONLY
                            </span>
                        </div>
                    </div>
                    
                    {/* Панель монетизації (Freemium) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        {/* Кнопка 1: Дешева покупка цифри (Імпульсивна) */}
                        <Button 
                            size="lg"
                            variant="outline"
                            onClick={() => createCheckoutSession()} 
                            className="w-full bg-transparent border-slate-600 text-white hover:bg-slate-800"
                        >
                            <span className="flex flex-col items-center">
                                <span>Download High-Res</span>
                                <span className="text-xs font-normal text-slate-400">Remove watermark ($1.99)</span>
                            </span>
                        </Button>

                        {/* Кнопка 2: Дорога покупка фізичного товару (Маржа) */}
                        <Button 
                            size="lg"
                            onClick={() => alert("Тут буде перехід на форму доставки Printify")} 
                            className="w-full bg-blue-600 text-white hover:bg-blue-700 border-0"
                        >
                            <span className="flex flex-col items-center">
                                <span>Order Canvas Print</span>
                                <span className="text-xs font-normal text-blue-200">Free shipping ($49.00)</span>
                            </span>
                        </Button>
                    </div>
                </div>
            ) : !selectedFile ? (
                // Зона завантаження
                <Card className="border-dashed border-2 border-slate-700 bg-slate-900/50 hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <UploadCloud className="w-12 h-12 text-slate-400 mb-4" />
                        <p className="text-slate-300 mb-4">Drag and drop your car photo here</p>
                        <input type="file" id="file-upload" className="hidden" onChange={handleFileChange} accept="image/*" />
                        <label htmlFor="file-upload" className="cursor-pointer inline-block">
                            <Button variant="default" asChild disabled={isUploading}>
                                <span>{isUploading ? "Uploading to Cloud..." : "Browse Files"}</span>
                            </Button>
                        </label>
                    </CardContent>
                </Card>
            ) : (
                // Зона БЕЗКОШТОВНОЇ генерації (клієнт більше не платить на цьому етапі)
                <div className="space-y-6 max-w-xl mx-auto">
                    <div className={`relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border transition-all duration-700 ${isProcessing ? 'border-slate-400 shadow-[0_0_30px_rgba(148,163,184,0.3)]' : 'border-slate-800'}`}>
                        <Image src={selectedFile} alt="Selected car" fill className={`object-cover transition-all duration-700 ${isProcessing ? 'brightness-50 grayscale contrast-125' : ''}`} />
                        {isProcessing && (
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-300/30 to-transparent animate-scan" />
                        )}
                    </div>

                    {isGenerating ? (
                        <Button size="lg" disabled className="w-full bg-slate-50 text-black">
                            <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                            AI is creating your art...
                        </Button>
                    ) : (
                        // КНОПКА ТЕПЕР ПРОСТО ЗАПУСКАЄ ШІ
                        <Button size="lg" onClick={() => handleGenerate(selectedFile)} className="w-full bg-slate-50 text-black hover:bg-slate-200 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                            Generate Art (Free Preview)
                        </Button>
                    )}

                    {!isGenerating && (
                        <Button variant="ghost" className="text-slate-400 hover:text-white" onClick={() => setSelectedFile(null)}>
                            Choose another photo
                        </Button>
                    )}
                </div>
            )}
        </section>
    );
}