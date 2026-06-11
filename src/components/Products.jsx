import React, { memo } from "react";

const products = [
  { name: "Apple Watch Ultra", price: "$799", tag: "Premium", image: "/images/apple_watch.png" },
  { name: "Galaxy Watch 6", price: "$299", tag: "Popular", image: "/images/galaxy_watch.png" },
  { name: "Fitbit Pro Max", price: "$199", tag: "Fitness", image: "/images/fitbit.png" },
  { name: "Garmin X Pro", price: "$499", tag: "Sport", image: "/images/garmin.png" },
  { name: "Rolex Submariner", price: "$10,500", tag: "Luxury", image: "/images/rolex.png" },
  { name: "Omega Speedmaster", price: "$6,600", tag: "Classic", image: "/images/omega.png" },
  { name: "Tag Heuer Carrera", price: "$5,200", tag: "Racing", image: "/images/tag_heuer.png" },
  { name: "Seiko Prospex", price: "$1,200", tag: "Diver", image: "/images/seiko.png" },
];

const Products = () => {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a] text-white min-h-screen">

      {/* TITLE */}
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 uppercase tracking-widest">
          The Collection
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-white">
          Featured Products
        </h3>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">

        {products.map((p, i) => (
          <div
            key={i}
            className="relative group rounded-3xl overflow-hidden glass hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col h-full"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-colors duration-500 z-0" />

            {/* IMAGE AREA */}
            <div className="h-64 relative bg-[#111] w-full z-10 overflow-hidden">
              <img 
                src={p.image} 
                alt={p.name} 
                className="w-full h-full object-cover opacity-90 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700 ease-in-out"
              />
              {/* TAG BADGE */}
              <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 z-20">
                {p.tag}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-6 relative z-10 flex flex-col flex-grow">
              <h3 className="text-xl font-bold group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                {p.name}
              </h3>

              <p className="text-gray-400 text-sm mt-2 mb-6">
                Premium Smart Watch Collection
              </p>

              {/* PRICE */}
              <div className="mt-auto flex justify-between items-center pt-4 border-t border-white/10">
                <span className="text-lg font-bold text-white">
                  {p.price}
                </span>

                <button className="px-5 py-2 text-sm font-medium bg-white text-black rounded-lg hover:bg-gray-200 transition shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default memo(Products);