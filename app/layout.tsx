import Preloader from "@/components/Preloader";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";


const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "AutoArt AI | Museum-Grade Car Art",
  description: "Transform your vehicle into premium digital art.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
     <body className={`${inter.className} bg-background text-foreground antialiased`}>
        <Preloader /> 
        {children}
      </body>
    </html>
  );
}
