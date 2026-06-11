import React, { memo } from "react";

const About = () => {
  return (
    <section className="py-24 px-6 bg-black text-white">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-6">

          <h2 className="text-4xl font-bold">
            About <span className="text-gray-400">Us</span>
          </h2>

          <p className="text-gray-400 leading-relaxed">
            We design premium watches that combine elegance, technology, and durability.
            Our mission is to deliver world-class timepieces with modern innovation
            and timeless design.
          </p>

          <button className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:scale-105 transition">
            Learn More
          </button>

        </div>

        {/* RIGHT CARD */}
        <div className="relative">

          {/* Glow background */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 blur-2xl rounded-2xl"></div>

          {/* Card */}
          <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md hover:scale-105 transition">

            <h3 className="text-xl font-semibold mb-6">
              Why Choose Us
            </h3>

            <ul className="space-y-4 text-gray-300">

              <li className="hover:text-white transition">
                ✔ Luxury Design
              </li>

              <li className="hover:text-white transition">
                ✔ Smart Features
              </li>

              <li className="hover:text-white transition">
                ✔ Affordable Pricing
              </li>

              <li className="hover:text-white transition">
                ✔ Premium Quality Material
              </li>

            </ul>

          </div>
        </div>

      </div>
    </section>
  );
};

export default memo(About);