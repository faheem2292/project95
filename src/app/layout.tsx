import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Simple Next.js 15 Site",
  description: "A simple Next.js 15 + TypeScript + TailwindCSS site (Home / About / Contact)",
};

const RootLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-purple-800 text-white">
        <header className="sticky top-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-extrabold text-pink-300">
              MySite
            </Link>
            <nav className="flex gap-6 text-sm md:text-base">
              <Link href="/" className="hover:text-pink-200 transition">
                Home
              </Link>
              <Link href="/about" className="hover:text-pink-200 transition">
                About
              </Link>
              <Link href="/contact" className="hover:text-pink-200 transition">
                Contact
              </Link>
            </nav>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-12">{children}</main>

        <footer className="bg-black text-center py-8 text-sm text-white border-t border-white/5">
          © {new Date().getFullYear()} MySite — Built with Next.js 15 & TailwindCSS
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
