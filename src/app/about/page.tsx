"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col gap-8 justify-center items-start animate-fadeUp">
      <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-300">
        About This Template
      </h2>

      <div className="max-w-3xl text-gray-300 space-y-4">
        <p>
          This is a simple starter template using Next.js 15 (app router),
          TypeScript and Tailwind CSS. It's intentionally minimal so you can
          extend it quickly.
        </p>

        <p>
          Structure: <strong>src/app</strong> contains `layout.tsx`, `page.tsx`,
          and page folders like `about/` and `contact/`. Each page is a React
          functional component exported in RAFCE style.
        </p>

        <ul className="list-disc pl-6 text-gray-300">
          <li>No extra packages (only Next.js + Tailwind).</li>
          <li>Responsive layout and simple utility styles.</li>
          <li>Image placeholders use Unsplash links (free to use).</li>
        </ul>
      </div>
    </section>
  );
};

export default About;
