import React, { memo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const linkClass = (path) =>
    `relative px-1 py-2 text-sm font-medium transition-colors duration-300 ${
      location.pathname === path
        ? "text-white after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-white after:rounded-full"
        : "text-gray-400 hover:text-white"
    }`;

  const mobileLinkClass = (path) =>
    `block px-4 py-3 text-base font-medium transition-colors duration-300 ${
      location.pathname === path ? "bg-white/10 text-white rounded-lg" : "text-gray-400 hover:text-white hover:bg-white/5 rounded-lg"
    }`;

  return (
    <>
      <header className="fixed top-0 w-full z-40 glass border-b border-white/10 bg-[#0a0a0a]/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-200 to-gray-500 flex items-center justify-center">
              <span className="text-black text-sm">W</span>
            </div>
            Chrono
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link className={linkClass("/")} to="/">Home</Link>
            <Link className={linkClass("/products")} to="/products">Products</Link>
            <Link className={linkClass("/about")} to="/about">About</Link>
            <Link className={linkClass("/contact")} to="/contact">Contact</Link>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setIsSignInOpen(true)}
              className="text-sm font-medium text-white px-5 py-2.5 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all duration-300"
            >
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        <div className={`md:hidden absolute w-full glass border-b border-white/10 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 py-4 space-y-2 flex flex-col bg-[#0a0a0a]/95">
            <Link onClick={() => setIsOpen(false)} className={mobileLinkClass("/")} to="/">Home</Link>
            <Link onClick={() => setIsOpen(false)} className={mobileLinkClass("/products")} to="/products">Products</Link>
            <Link onClick={() => setIsOpen(false)} className={mobileLinkClass("/about")} to="/about">About</Link>
            <Link onClick={() => setIsOpen(false)} className={mobileLinkClass("/contact")} to="/contact">Contact</Link>
            <button 
              onClick={() => { setIsOpen(false); setIsSignInOpen(true); }}
              className="block w-full text-left px-4 py-3 text-base font-medium text-white bg-blue-600/20 hover:bg-blue-600/40 rounded-lg transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* Sign In Modal Overlay */}
      {isSignInOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm transition-opacity">
          {/* Modal Content */}
          <div className="relative w-full max-w-md p-8 glass rounded-3xl border border-white/10 shadow-2xl transform transition-all animate-fade-in-up bg-[#0a0a0a]/90">
            <button 
              onClick={() => setIsSignInOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">Welcome Back</h3>
              <p className="text-sm text-gray-400">Sign in to access your Chrono account</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Sign in functionality connected!"); setIsSignInOpen(false); }}>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <label className="block text-sm font-medium text-gray-400">Password</label>
                  <button type="button" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">Forgot?</button>
                </div>
                <input 
                  type="password" 
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="••••••••"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-3.5 mt-2 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
              >
                Sign In
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              Don't have an account? <button type="button" className="text-white hover:underline transition-all">Sign up</button>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default memo(Navbar);