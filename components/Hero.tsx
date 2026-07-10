"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlowButton } from './GlowButton';

export function Hero() {
  const [heroSrc, setHeroSrc] = useState('/images/hero-profile.png');

  useEffect(() => {
    fetch('/images/hero-profile.png', { method: 'HEAD' })
      .then((response) => {
        if (!response.ok) {
          setHeroSrc('/images/tandra-profile.jpg');
        }
      })
      .catch(() => {
        setHeroSrc('/images/tandra-profile.jpg');
      });
  }, []);

  return (
    <section id="home" className="relative overflow-hidden bg-slate-950/95 py-24 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(circle_at_top_left,_rgba(84,209,255,0.24),_transparent_35%)] opacity-90" />
      <div className="pointer-events-none absolute right-0 top-1/4 -z-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-1/2 -z-10 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 top-1/3 -z-10 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
      <div className="mx-auto flex max-w-7xl flex-col-reverse gap-12 px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="flex-1"
        >
          <h1 className="text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Building <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">intelligent AI</span> solutions that
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">transform data</span> into
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">real-world impact</span>.
          </h1>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <GlowButton href="#projects" label="View Projects" variant="primary" icon="arrow" />
            <GlowButton href="/resume.pdf" label="Resume" variant="secondary" icon="download" target="_blank" rel="noopener noreferrer" />
            <GlowButton href="#about" label="About Me" variant="secondary" icon="arrow" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, ease: 'easeOut' }}
          whileHover={{ y: -6, scale: 1.01 }}
          className="relative flex-1"
        >
          <div className="pointer-events-none absolute -inset-x-4 -inset-y-4 rounded-[2.25rem] bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-500/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-1 shadow-soft backdrop-blur-xl">
            <div className="absolute inset-0 rounded-[1.8rem] bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/10" />
            <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-900/90 p-6">
              <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="absolute -right-8 bottom-8 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/95 shadow-glow">
                <Image
                  src={heroSrc}
                  alt="Tandra Debarati Shome portrait"
                  width={1080}
                  height={1350}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
