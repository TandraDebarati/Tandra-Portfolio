'use client';

import { motion } from 'framer-motion';
import { SkillCard } from '@/components/SkillCard';
import { skills } from '@/data/skills';

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-slate-950/95 py-24 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(84,209,255,0.16),_transparent_35%)]" />
      <div className="pointer-events-none absolute right-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-0 -z-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.3em] text-cyan-100/80 shadow-glow backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
            Skills
          </div>
          <h2 className="mt-6 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">Skills</h2>
          <p className="mt-5 text-lg text-slate-300">
            A comprehensive toolkit of programming languages, AI technologies, data engineering, frameworks, and software development skills that I use to build intelligent and scalable applications.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => (
            <SkillCard key={skill.title} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
