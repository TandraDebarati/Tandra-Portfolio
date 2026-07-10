'use client';

import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Database } from 'lucide-react';
import { experiences } from '@/data/experience';

const iconMap = {
  database: Database,
  briefcase: Briefcase,
};

export function Experience() {
  const hasSingleExperience = experiences.length === 1;

  return (
    <section id="experience" className="relative overflow-hidden bg-slate-950/95 py-24 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top_right,_rgba(100,116,255,0.22),_transparent_35%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.3em] text-cyan-100/80 shadow-glow backdrop-blur-sm">
            <Briefcase className="h-4 w-4 text-cyan-300" />
            Experience
          </div>
          <h2 className="mt-6 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">Experience</h2>
          <p className="mt-5 text-lg text-slate-300">
            My professional journey of applying AI, Data Engineering, and Analytics to solve real-world business problems.
          </p>
        </motion.div>

        <div className="relative mx-auto mt-16 max-w-5xl">
          {!hasSingleExperience && (
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-cyan-400/60 via-violet-400/50 to-transparent md:block"
            />
          )}

          <div className="space-y-8">
            {experiences.map((item, index) => {
              const Icon = iconMap[item.icon];
              const isCentered = hasSingleExperience;

              return (
                <motion.div
                  key={`${item.role}-${item.company}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.08 }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className={`relative flex ${isCentered ? 'justify-center' : index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
                >
                  {!isCentered && (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="absolute left-1/2 top-7 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-400/30 bg-slate-900/95 text-cyan-300 shadow-[0_0_40px_rgba(46,212,255,0.18)] md:flex"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                  )}

                  <article className="w-full max-w-3xl rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(2,8,23,0.55)] backdrop-blur-xl md:p-10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex items-start gap-4">
                        {isCentered && (
                          <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-slate-900/95 text-cyan-300 shadow-[0_0_40px_rgba(46,212,255,0.18)] md:flex">
                            <Icon className="h-5 w-5" />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">{item.duration}</p>
                          <h3 className="mt-2 text-2xl font-semibold text-white">{item.role}</h3>
                          <p className="mt-2 text-lg font-medium text-slate-200">{item.company}</p>
                          {item.location ? <p className="mt-1 text-sm text-slate-400">{item.location}</p> : null}
                        </div>
                      </div>
                    </div>

                    <p className="mt-7 whitespace-pre-line text-base leading-8 text-slate-300">
                      {item.description}
                    </p>

                    <div className="mt-8">
                      <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
                        Technologies I Worked With
                      </h4>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {item.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.35, delay: 0.12 + techIndex * 0.05 }}
                            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 shadow-sm backdrop-blur-md"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 rounded-[1.25rem] border border-cyan-400/10 bg-gradient-to-br from-cyan-400/10 via-slate-900/80 to-violet-500/10 p-6">
                      <h4 className="text-lg font-semibold text-white">Key Contributions</h4>
                      <ul className="mt-4 space-y-3">
                        {item.highlights.map((highlight, highlightIndex) => (
                          <motion.li
                            key={highlight}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.35, delay: 0.1 + highlightIndex * 0.05 }}
                            className="flex items-start gap-3 text-sm leading-7 text-slate-300"
                          >
                            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                            <span>{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
