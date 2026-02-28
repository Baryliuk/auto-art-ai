import Preloader from "@/components/Preloader";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Montserrat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const montserrat = Montserrat({ 
  subsets: ["latin"],
  weight: ["300", "400", "600", "800"], // Від тонкого до екстра-жирного
  variable: '--font-montserrat',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoArt AI | Museum-Grade Car Art",
  description: "Transform your vehicle into premium digital art.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${montserrat.className} bg-background text-foreground antialiased`}>
        <Preloader /> 
        {children}
      </body>
    </html>
  );
}
