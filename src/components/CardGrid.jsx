import React, { memo } from "react";
import Card from "./Card";

const data = [
  { id: 1, title: "Precision Crafting", category: "Design", price: "$299", stock: "In Stock", desc: "Engineered with absolute precision for durability." },
  { id: 2, title: "Smart Features", category: "Technology", price: "$399", stock: "Low Stock", desc: "Seamlessly integrates with your smart life." },
  { id: 3, title: "Water Resistance", category: "Durability", price: "$199", stock: "In Stock", desc: "Built to withstand depths up to 50 meters." },
  { id: 4, title: "Sapphire Glass", category: "Materials", price: "$499", stock: "Pre-order", desc: "Scratch-resistant, crystal clear view." },
  { id: 5, title: "Long Battery", category: "Performance", price: "$349", stock: "In Stock", desc: "Up to 14 days of continuous battery life." },
  { id: 6, title: "Global Warranty", category: "Service", price: "Included", stock: "N/A", desc: "2-year worldwide comprehensive warranty." },
];

const CardGrid = () => {
  return (
    <section className="relative w-full py-24 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center lg:text-left space-y-4">
          <h2 className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 uppercase tracking-widest">
            Why Choose Us
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">
            Uncompromising Excellence
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto lg:mx-0 text-lg">
            Experience the perfect blend of traditional craftsmanship and modern technology, designed to elevate your everyday.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item, index) => (
            <Card key={item.id} product={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(CardGrid);