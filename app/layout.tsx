import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SIBI Web Detection",
    template: "%s | SIBI Web",
  },
  description:
    "Aplikasi web deteksi huruf & kata Sistem Isyarat Bahasa Indonesia (SIBI) secara real-time.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}>        
        <Navbar />
        <main className="min-h-[calc(100vh-64px-120px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
