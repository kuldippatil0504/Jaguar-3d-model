"use client";

import { useState } from "react";
import Navbar from "@/components/ui/Navbar";
import CarScene from "@/components/car/CarScene";
import { motion } from "framer-motion";

export default function Home() {
  const [carColor, setCarColor] = useState("#e0e0e0"); // Silver Frost default

  const colors = [
    { name: "Obsidian Black", hex: "#0a0a0a" },
    { name: "British Racing Green", hex: "#004225" },
    { name: "Silver Frost", hex: "#e0e0e0" },
    { name: "Midnight Blue", hex: "#001f3f" },
  ];

  return (
    <main className="relative min-h-screen bg-black text-white font-sans selection:bg-[var(--color-cyber-cyan)] selection:text-black">
      <Navbar />

      {/* Technical HUD Overlay (Fixed) */}
      <div className="fixed inset-0 z-40 pointer-events-none opacity-30 mix-blend-screen">
        <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[var(--color-cyber-cyan)]" />
        <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-[var(--color-cyber-cyan)]" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-[var(--color-cyber-cyan)]" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-[var(--color-cyber-cyan)]" />
      </div>

      {/* 3D Canvas Layer */}
      <CarScene carColor={carColor} />

      {/* HTML Content Overlay */}
      <div className="relative z-10 w-full">
        {/* SECTION 1: HERO */}
        <section id="hero" className="h-screen w-full flex flex-col items-center justify-center pointer-events-none relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-center px-4 mix-blend-difference"
          >
            <h1 className="text-5xl md:text-8xl font-black tracking-[0.2em] uppercase font-sans">
              Jaguar <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">E-Type X</span>
            </h1>
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="h-[1px] w-12 bg-[var(--color-cyber-cyan)] opacity-50" />
              <p className="text-xs md:text-sm text-[var(--color-cyber-cyan)] tracking-[0.5em] uppercase font-mono">
                System Initialized
              </p>
              <div className="h-[1px] w-12 bg-[var(--color-cyber-cyan)] opacity-50" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 flex flex-col items-center gap-2"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/50">Scroll to Ignite</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-cyber-cyan)] to-transparent animate-pulse" />
          </motion.div>
        </section>

        {/* SECTION 2: LUXURY DESIGN */}
        <section id="section-2" className="h-screen w-full flex justify-start items-center px-8 md:px-24 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1 }}
            className="glass-panel p-10 md:p-14 rounded-3xl max-w-lg relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[var(--color-cyber-cyan)] to-transparent" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-[0.2em] uppercase mb-10 font-sans">Design <span className="text-white/40">Logic</span></h2>

            <div className="space-y-10 font-mono">
              <div className="group">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs tracking-widest uppercase text-[var(--color-cyber-cyan)]">Aero Coefficient</h3>
                  <span className="text-xs text-white/50">0.21 Cd</span>
                </div>
                <div className="w-full h-[1px] bg-white/10 relative">
                  <div className="absolute top-0 left-0 h-full bg-[var(--color-cyber-cyan)] w-[85%] shadow-[0_0_10px_#00f0ff]" />
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs tracking-widest uppercase text-[var(--color-cyber-cyan)]">Chassis Material</h3>
                  <span className="text-xs text-white/50">Carbon Weave</span>
                </div>
                <p className="text-white/60 text-xs leading-relaxed mt-4 font-sans">
                  Advanced structural integrity mapped through AI-driven generative design, reducing mass while increasing torsional rigidity by 40%.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 3: PERFORMANCE */}
        <section id="section-3" className="h-screen w-full flex justify-end items-center px-8 md:px-24 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1 }}
            className="max-w-xl text-right"
          >
            <div className="glass-panel p-10 rounded-3xl backdrop-blur-2xl border-white/5">
              <h2 className="text-sm font-mono tracking-[0.4em] uppercase mb-12 text-[var(--color-cyber-cyan)]">Performance Metrics</h2>

              <div className="space-y-12">
                <div className="relative">
                  <p className="text-white/40 text-[10px] font-mono tracking-[0.3em] uppercase mb-2">0-100 km/h</p>
                  <p className="text-6xl md:text-7xl font-light text-white font-sans tracking-tighter text-glow">
                    2.9 <span className="text-2xl text-[var(--color-cyber-cyan)] tracking-normal">Sec</span>
                  </p>
                </div>
                <div className="relative">
                  <p className="text-white/40 text-[10px] font-mono tracking-[0.3em] uppercase mb-2">Peak Velocity</p>
                  <p className="text-6xl md:text-7xl font-light text-white font-sans tracking-tighter text-glow">
                    320 <span className="text-2xl text-[var(--color-cyber-cyan)] tracking-normal">km/h</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 4: MATERIALS */}
        <section id="section-4" className="h-screen w-full flex flex-col justify-end items-center pb-[15vh] pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="pointer-events-auto glass-panel px-10 py-8 rounded-3xl neon-border flex flex-col items-center gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-8 bg-white/30" />
              <h2 className="text-xs font-mono tracking-[0.3em] uppercase text-white/80">Configure Finish</h2>
              <div className="h-[1px] w-8 bg-white/30" />
            </div>

            <div className="flex gap-6 justify-center">
              {colors.map((c) => (
                <div key={c.hex} className="relative group cursor-pointer">
                  {carColor === c.hex && (
                    <motion.div
                      layoutId="activeColorRing"
                      className="absolute -inset-2 rounded-full border border-[var(--color-cyber-cyan)] shadow-[0_0_10px_#00f0ff]"
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    />
                  )}
                  <button
                    onClick={() => setCarColor(c.hex)}
                    className="w-10 h-10 rounded-full border border-white/20 relative z-10 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                    aria-label={`Change color to ${c.name}`}
                  />
                </div>
              ))}
            </div>
            <p className="text-[10px] font-mono tracking-widest text-[var(--color-cyber-cyan)] uppercase">
              {colors.find(c => c.hex === carColor)?.name} Selected
            </p>
          </motion.div>
        </section>

        {/* SECTION 5: STUDIO PHOTOGRAPHY */}
        <section id="section-5" className="h-screen w-full flex items-center justify-center pointer-events-none mix-blend-overlay">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 0.15, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="text-7xl md:text-[10rem] font-black tracking-tighter uppercase text-white font-sans whitespace-nowrap"
          >
            PURE FORM
          </motion.h2>
        </section>

        {/* SECTION 6: FINAL REVEAL */}
        <section id="section-6" className="h-[200vh] w-full flex flex-col pointer-events-none relative">
          <div className="h-screen w-full flex items-center justify-center sticky top-0">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] -z-10 transition-opacity duration-1000" />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center px-4"
            >
              <h2 className="text-4xl md:text-6xl font-light tracking-[0.4em] uppercase text-white">
                The Future <span className="font-bold text-[var(--color-cyber-cyan)] text-glow">Awaits</span>
              </h2>
              <div className="mt-14 pointer-events-auto flex justify-center">
                <button className="relative group overflow-hidden glass-panel px-12 py-5 rounded-full border border-[var(--color-cyber-cyan)]">
                  <div className="absolute inset-0 bg-[var(--color-cyber-cyan)] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 text-xs font-mono tracking-[0.2em] uppercase font-bold text-white group-hover:text-black transition-colors duration-300">
                    Initiate Protocol
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
