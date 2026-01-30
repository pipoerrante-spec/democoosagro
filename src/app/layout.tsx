import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { FloatingActions } from "@/components/FloatingActions";
import { MarketTicker } from "@/components/MarketTicker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Coosagro | Portal Digital 2026 (Demo)",
  description:
    "Demo de portal digital moderno para la cooperativa financiera agrícola Coosagro (Chile).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-dvh antialiased bg-background text-foreground relative selection:bg-primary/30 selection:text-primary-foreground`}
      >
        <div className="fixed top-0 left-0 right-0 z-[60]">
          <MarketTicker />
          <div className="relative">
            <SiteHeader />
          </div>
        </div>

        {/* Content wrapper */}
        <div className="pt-28 pb-32"> {/* Added pb-32 for Dock space */}
          {children}
        </div>

        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  );
}
