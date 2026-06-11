import React, { memo } from "react";

const Contact = () => {
  return (
    <section className="py-24 px-6 bg-black text-white">

      {/* TITLE */}
      <h2 className="text-4xl font-bold text-center mb-12">
        Contact Us
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

        {/* FORM */}
        <form className="space-y-5 bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md">

          <input
            className="w-full p-3 bg-black/40 border border-white/10 rounded-lg focus:outline-none focus:border-white/40 transition"
            placeholder="Your Name"
          />

          <input
            className="w-full p-3 bg-black/40 border border-white/10 rounded-lg focus:outline-none focus:border-white/40 transition"
            placeholder="Your Email"
          />

          <textarea
            rows="5"
            className="w-full p-3 bg-black/40 border border-white/10 rounded-lg focus:outline-none focus:border-white/40 transition"
            placeholder="Your Message"
          />

          <button className="w-full py-3 bg-white text-black rounded-lg font-semibold hover:scale-105 transition">
            Send Message
          </button>

        </form>

        {/* INFO PANEL */}
        <div className="space-y-6">

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-lg font-semibold">📍 Address</h3>
            <p className="text-gray-400 mt-2">
              Surat, Gujarat, India
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-lg font-semibold">📞 Phone</h3>
            <p className="text-gray-400 mt-2">
              +91 98765 43210
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-lg font-semibold">📧 Email</h3>
            <p className="text-gray-400 mt-2">
              support@watchstore.com
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default memo(Contact);