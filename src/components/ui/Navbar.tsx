"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 glass-panel-light rounded-2xl px-6 py-4 flex justify-between items-center"
    >
      <div className="font-sans font-bold text-xl tracking-[0.3em] text-white text-glow flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
        JAGUAR <span className="font-mono text-white/50 text-sm font-normal">X</span>
      </div>

      <div className="hidden md:flex gap-12 font-mono text-xs tracking-[0.2em] uppercase text-white/70">
        <span className="hover:text-white hover:text-glow transition-all cursor-pointer">Design</span>
        <span className="hover:text-white hover:text-glow transition-all cursor-pointer">Performance</span>
        <span className="hover:text-white hover:text-glow transition-all cursor-pointer">Configure</span>
      </div>

      <div className="relative group cursor-pointer pointer-events-auto">
        <div className="absolute inset-0 bg-white/20 rounded-full blur-md group-hover:bg-white/40 transition-all duration-300"></div>
        <div className="relative font-mono text-xs tracking-widest uppercase text-black bg-white px-6 py-2 rounded-full font-bold group-hover:scale-105 transition-transform duration-300">
          Initialize
        </div>
      </div>
    </motion.nav>
  );
}
