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
    const [isUploading, setIsUploading] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [resultImage, setResultImage] = useState<string | null>(null);
    const [selectedStyle, setSelectedStyle] = useState<string>("blueprint");
    
    const searchParams = useSearchParams();
    const isSuccess = searchParams.get("success") === "true";

    useEffect(() => {
        const savedImage = localStorage.getItem("pending_car_image");
        if (isSuccess && savedImage) {
            setSelectedFile(savedImage);
            handleGenerate(savedImage); 
            localStorage.removeItem("pending_car_image");
        }
    }, [isSuccess]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        const fileName = `${Date.now()}-${file.name}`;
        const { data, error } = await supabase.storage.from('car-images').upload(fileName, file);

        if (error) {
            console.error("Помилка:", error.message);
            setIsUploading(false);
            return;
        }

        const { data: { publicUrl } } = supabase.storage.from('car-images').getPublicUrl(fileName);
        setSelectedFile(publicUrl);
        localStorage.setItem("pending_car_image", publicUrl);
        setIsUploading(false);
    };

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
            console.error("Error:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const isProcessing = isUploading || isGenerating;

    return (
        <section className="py-20 px-4 max-w-2xl mx-auto text-center" id="upload">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 text-left">
                <div onClick={() => setSelectedStyle("blueprint")} className={`cursor-pointer rounded-xl p-4 border transition-all ${selectedStyle === "blueprint" ? "border-[#3ecf8e] bg-[#3ecf8e]/10" : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"}`}>
                    <h3 className="font-bold text-white mb-1">📐 Blueprint</h3>
                    <p className="text-xs text-zinc-400">Holographic & Neon</p>
                </div>
                <div onClick={() => setSelectedStyle("vintage")} className={`cursor-pointer rounded-xl p-4 border transition-all ${selectedStyle === "vintage" ? "border-[#3ecf8e] bg-[#3ecf8e]/10" : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"}`}>
                    <h3 className="font-bold text-white mb-1">🏁 Vintage</h3>
                    <p className="text-xs text-zinc-400">GTA Style Art</p>
                </div>
                <div onClick={() => setSelectedStyle("sketch")} className={`cursor-pointer rounded-xl p-4 border transition-all ${selectedStyle === "sketch" ? "border-[#3ecf8e] bg-[#3ecf8e]/10" : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"}`}>
                    <h3 className="font-bold text-white mb-1">✏️ Studio</h3>
                    <p className="text-xs text-zinc-400">Aggressive lighting</p>
                </div>
            </div>

            <h2 className="text-3xl font-bold mb-8 text-white">Ready to create?</h2>

            {resultImage ? (
                <div className="space-y-6 border border-zinc-800 p-6 rounded-2xl bg-zinc-900/30">
                    <h3 className="text-xl font-bold text-white">Your Masterpiece is Ready</h3>
                    
                    <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-zinc-800 select-none">
                        <Image src={resultImage} alt="Generated Art" fill className="object-cover blur-[4px] brightness-75 pointer-events-none" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
                            <span className="text-white/50 font-black text-3xl md:text-5xl rotate-[-20deg] tracking-widest uppercase border-4 border-white/30 p-4 rounded-xl backdrop-blur-sm">
                                PREVIEW ONLY
                            </span>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        <Button size="lg" onClick={() => createCheckoutSession()} className="w-full bg-[#3ecf8e] text-black hover:bg-[#2bb279] shadow-[0_0_15px_rgba(62,207,142,0.2)]">
                            <span className="flex flex-col items-center">
                                <span>Download High-Res</span>
                                <span className="text-[10px] font-medium opacity-80">Remove watermark ($1.99)</span>
                            </span>
                        </Button>

                        <Button size="lg" variant="outline" onClick={() => alert("Printify integration coming soon")} className="w-full bg-transparent border-zinc-700 text-white hover:bg-zinc-800">
                            <span className="flex flex-col items-center">
                                <span>Order Canvas Print</span>
                                <span className="text-[10px] font-normal text-zinc-400">Free shipping ($49.00)</span>
                            </span>
                        </Button>
                    </div>
                </div>
            ) : !selectedFile ? (
                <Card className="border-dashed border-2 border-zinc-800 bg-zinc-900/30 hover:bg-zinc-800/50 transition-colors cursor-pointer">
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <UploadCloud className="w-12 h-12 text-zinc-500 mb-4" />
                        <p className="text-zinc-400 mb-4 font-medium">Drag and drop your car photo here</p>
                        <input type="file" id="file-upload" className="hidden" onChange={handleFileChange} accept="image/*" />
                        <label htmlFor="file-upload" className="cursor-pointer inline-block">
                            <Button variant="outline" asChild disabled={isUploading} className="border-zinc-700 hover:bg-zinc-800">
                                <span>{isUploading ? "Uploading to Cloud..." : "Browse Files"}</span>
                            </Button>
                        </label>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-6 max-w-xl mx-auto">
                    <div className={`relative aspect-video rounded-2xl overflow-hidden bg-zinc-950 border transition-all duration-700 ${isProcessing ? 'border-[#3ecf8e] shadow-[0_0_30px_rgba(62,207,142,0.2)]' : 'border-zinc-800'}`}>
                        <Image src={selectedFile} alt="Selected car" fill className={`object-cover transition-all duration-700 ${isProcessing ? 'brightness-50 grayscale contrast-125' : ''}`} />
                        {isProcessing && (
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3ecf8e]/10 to-transparent animate-scan" />
                        )}
                    </div>

                    {isGenerating ? (
                        <Button size="lg" disabled className="w-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                            <Loader2 className="w-5 h-5 mr-3 animate-spin text-[#3ecf8e]" />
                            AI is creating your art...
                        </Button>
                    ) : (
                        <Button size="lg" onClick={() => handleGenerate(selectedFile)} className="w-full bg-[#3ecf8e] text-black hover:bg-[#2bb279] shadow-[0_0_20px_rgba(62,207,142,0.2)] font-semibold">
                            Generate Art (Free Preview)
                        </Button>
                    )}

                    {!isGenerating && (
                        <Button variant="ghost" className="text-zinc-500 hover:text-white" onClick={() => setSelectedFile(null)}>
                            Choose another photo
                        </Button>
                    )}
                </div>
            )}
        </section>
    );
}