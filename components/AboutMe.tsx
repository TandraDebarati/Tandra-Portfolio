'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';


const highlight = 'bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent font-semibold';

export function AboutMe() {
  const [aboutSrc, setAboutSrc] = useState('/images/about-profile.jpg');

  useEffect(() => {
    fetch('/images/about-profile.jpg', { method: 'HEAD' })
      .then((response) => {
        if (!response.ok) {
          setAboutSrc('/images/tandra-profile.jpg');
        }
      })
      .catch(() => {
        setAboutSrc('/images/tandra-profile.jpg');
      });
  }, []);

  return (
    <section id="about" className="relative overflow-hidden bg-slate-950/95 py-24 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_top_left,_rgba(84,209,255,0.24),_transparent_35%)] opacity-90" />
      <div className="pointer-events-none absolute right-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-1/2 -z-10 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-y-1/4 left-1/2 -z-10 h-44 w-96 -translate-x-1/2 rounded-full bg-white/10 blur-2xl" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="relative mx-auto max-w-xl"
        >
          <div className="pointer-events-none absolute -left-8 top-10 h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-8 bottom-10 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 p-1 shadow-soft backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-900/95 p-5">
              <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-cyan-500/15 via-transparent to-violet-500/15" />
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950 shadow-glow transition duration-500 hover:-translate-y-1 hover:scale-[1.01]">
                <Image
                  src={aboutSrc}
                  alt="Tandra Debarati Shome professional portrait"
                  width={960}
                  height={1280}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.3em] text-cyan-100/80 shadow-glow backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            About Me
          </div>
          <div className="space-y-4">
            <p className="max-w-3xl text-base text-slate-300 sm:text-lg">
              Hey, I'm Tandra Debarati Shome, an AI & Machine Learning engineer focused on developing practical AI solutions across{' '}
              <span className={highlight}>Machine Learning</span>,{' '}
              <span className={highlight}>Computer Vision</span>,{' '}
              <span className={highlight}>Data Engineering</span>, and{' '}
              <span className={highlight}>Large Language Models</span>. I enjoy creating end-to-end applications—from data pipelines and model training to intelligent automation and deployment.
            </p>
            <p className="max-w-3xl text-base text-slate-300 sm:text-lg">
              My work includes <span className={highlight}>Agentic AI</span> for medical report generation, <span className={highlight}>LSTM</span>-based stress prediction, computer vision systems for automatic challan detection, and data engineering solutions for business analytics. Alongside development, I'm actively involved in <span className={highlight}>AI Research</span> and continuously exploring modern technologies such as <span className={highlight}>Transformers</span>, <span className={highlight}>Multimodal AI</span>, and <span className={highlight}>Autonomous AI Agents</span>.
            </p>
            <p className="max-w-3xl text-base text-slate-300 sm:text-lg">I'm passionate about building software that is intelligent, scalable, and impactful.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
