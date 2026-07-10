'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, ArrowUpRight, Brain, ChevronDown, Database, Map, Scan } from 'lucide-react';
import { useState } from 'react';
import { projects } from '@/data/projects';

const iconMap = {
  brain: Brain,
  scan: Scan,
  database: Database,
  activity: Activity,
  map: Map,
};

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="projects" className="relative overflow-hidden bg-slate-950/95 py-24 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_top_left,_rgba(84,209,255,0.24),_transparent_35%)] opacity-90" />
      <div className="pointer-events-none absolute right-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-1/2 -z-10 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.3em] text-cyan-100/80 shadow-glow backdrop-blur-sm">
            <Brain className="h-4 w-4 text-cyan-300" />
            Projects
          </div>
          <h2 className="mt-6 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">Projects</h2>
          <p className="mt-5 text-lg text-slate-300">
            A collection of AI, Machine Learning, Computer Vision, and Software Engineering projects focused on solving real-world problems through intelligent technology.
          </p>
        </motion.div>

        <div className="mt-16 space-y-4">
          {projects.map((project, index) => {
            const Icon = iconMap[project.categoryIcon];
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                whileHover={{ y: -3, scale: 1.005 }}
                className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900/70 shadow-soft backdrop-blur-xl"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full flex-col gap-4 px-6 py-6 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:justify-end">
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">
                      {project.category}
                    </span>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
                      <ChevronDown className="h-5 w-5 text-slate-300" />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="overflow-hidden border-t border-white/10"
                    >
                      <div className="grid gap-8 px-6 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
                        <div className="space-y-5">
                          <p className="text-base leading-7 text-slate-300">{project.description}</p>

                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <motion.span
                                key={tech}
                                whileHover={{ y: -2, scale: 1.01 }}
                                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 shadow-sm backdrop-blur-md"
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>

                          {(project.github || project.demo || project.paper) && (
                            <div className="flex flex-wrap gap-3 pt-2">
                              {project.github && (
                                <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition duration-300 hover:border-cyan-400 hover:bg-cyan-400/10">
                                  GitHub Repository
                                  <ArrowUpRight className="h-4 w-4" />
                                </a>
                              )}
                              {project.demo && (
                                <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition duration-300 hover:border-violet-400 hover:bg-violet-400/10">
                                  Live Demo
                                  <ArrowUpRight className="h-4 w-4" />
                                </a>
                              )}
                              {project.paper && (
                                <a href={project.paper} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition duration-300 hover:border-cyan-400 hover:bg-cyan-400/10">
                                  Research Paper
                                  <ArrowUpRight className="h-4 w-4" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>

                        <motion.div
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          className="rounded-[1.25rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-slate-900 to-violet-500/10 p-5"
                        >
                          <div className="relative overflow-hidden rounded-[1rem] border border-white/10 bg-slate-950/80">
                            <Image
                              src={project.image}
                              alt={`${project.title} preview`}
                              width={800}
                              height={500}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
