import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aether | Futuristic Learning Dashboard",
  description: "An ultra-modern, hardware-accelerated student dashboard displaying live course tracking and stats.",
  keywords: ["education", "dashboard", "framer-motion", "nextjs", "supabase", "bento-grid"],
  authors: [{ name: "Senior Developer" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground grain-overlay">
        {/* Subtle mesh background glows that don't cause layout shifts */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="mesh-gradient-cyan absolute -top-[40%] -left-[20%] h-[80%] w-[60%] rounded-full opacity-60 filter blur-[120px]" />
          <div className="mesh-gradient-violet absolute -bottom-[30%] -right-[10%] h-[70%] w-[50%] rounded-full opacity-50 filter blur-[120px]" />
        </div>
        
        {/* Main Content Wrap */}
        <div className="relative z-10 flex min-h-screen w-full flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
