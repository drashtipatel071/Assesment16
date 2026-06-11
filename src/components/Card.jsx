import React, { memo } from "react";

const Card = ({ product, index }) => {
  return (
    <div 
      className="group relative rounded-3xl glass overflow-hidden hover:-translate-y-2 transition-all duration-500 ease-out"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-colors duration-500 z-0" />

      <div className="relative z-10 p-8 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <span className="text-xs font-semibold px-3 py-1 bg-white/10 text-white rounded-full tracking-wide">
            {product.category}
          </span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full tracking-wide ${product.stock === 'In Stock' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
            {product.stock}
          </span>
        </div>

        <div className="flex-grow">
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
            {product.title}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            {product.desc}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10">
          <span className="text-xl font-bold text-white">
            {product.price}
          </span>
          <button className="text-sm font-medium text-white px-4 py-2 rounded-lg bg-white/5 hover:bg-white hover:text-black transition-all duration-300">
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(Card);