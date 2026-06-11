import React, { memo } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <Link to="/" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-200 to-gray-500 flex items-center justify-center">
                <span className="text-black text-sm">W</span>
              </div>
              Chrono
            </Link>
            <p className="text-gray-400 max-w-sm">
              Crafting timeless moments. Premium quality watches designed for the modern individual who values both aesthetics and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold mb-4 tracking-wide uppercase text-sm">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors duration-300">About Us</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors duration-300">Collections</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold mb-4 tracking-wide uppercase text-sm">Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors duration-300">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-white transition-colors duration-300">Terms of Service</Link></li>
              <li><Link to="/returns" className="text-gray-400 hover:text-white transition-colors duration-300">Returns</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Chrono Watches. All rights reserved. Built with Tailwind CSS.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholders */}
            {['Twitter', 'Instagram', 'LinkedIn'].map((social) => (
              <a key={social} href={`https://${social.toLowerCase()}.com`} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors duration-300 text-sm">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);