import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

import SmoothScrolling from "@/components/ui/SmoothScrolling";
import Navbar from "@/components/ui/Navbar";
import WelcomeLoader from "@/components/ui/WelcomeLoader";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Aryan Gupta | Software Engineer",
  description: "Portfolio of Aryan Gupta, a Python & Backend-focused Software Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="lenis">
      <body className={cn(inter.variable, outfit.variable, "font-sans bg-background text-foreground overflow-x-hidden selection:bg-accent/30 selection:text-white")}>
        <SmoothScrolling>
          <WelcomeLoader />
          <Navbar />
          <main className="flex flex-col min-h-screen">
            {children}
          </main>
        </SmoothScrolling>
      </body>
    </html>
  );
}
