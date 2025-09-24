"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col gap-8 justify-center items-center animate-fadeUp">
      <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-300">
        Contact
      </h2>

      <form className="w-full max-w-md bg-white/5 p-6 rounded-2xl shadow-lg space-y-4">
        <input
          type="text"
          placeholder="Your name"
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none"
        />
        <input
          type="email"
          placeholder="Your email"
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none"
        />
        <textarea
          placeholder="Your message"
          rows={5}
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none"
        />
        <button className="w-full py-3 rounded-full bg-purple-600 hover:bg-purple-500 transition font-semibold">
          Send Message
        </button>
      </form>

      <p className="text-sm text-gray-400 max-w-md">
        This is a static template — implement your preferred backend or API
        route to accept form submissions.
      </p>
    </section>
  );
};

export default Contact;
