"use client";
import React from "react";
import Link from "next/link";

const Home: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center gap-12 animate-fadeUp">
      {/* Hero */}
      <div className="w-full md:flex md:items-center md:gap-12">
        <div className="md:flex-1">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-300">
            Simple, Stylish Next.js 15 Starter
          </h1>
          <p className="text-black max-w-xl mb-6">
            A minimal Next.js (app router) + TypeScript + TailwindCSS template — three pages:
            Home, About, Contact. No extra packages. Ready to customize.
          </p>
          <div className="flex gap-4">
            <Link
              href="/about"
              className="px-5 py-3 rounded-full bg-purple-600 hover:bg-purple-500 transition font-semibold"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 rounded-full border border-white/10 hover:bg-white/5 transition"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <img
            src="eee.jfif"
            alt="Design mock"
            className="w-full max-w-sm rounded-2xl shadow-2xl object-cover"
          />
        </div>
      </div>

     
      <div className="w-full grid md:grid-cols-3 gap-6">
        <div className="bg-white/5 p-6 rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Fast</h3>
          <p className="text-black">Optimized routing and rendering with Next.js 15.</p>
        </div>
        <div className="bg-white/5 p-6 rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Simple</h3>
          <p className="text-black">Easy to read TypeScript + RAFCE-style components.</p>
        </div>
        <div className="bg-white/5 p-6 rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Tailwind</h3>
          <p className="text-black">Utility-first styling, responsive by default.</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
