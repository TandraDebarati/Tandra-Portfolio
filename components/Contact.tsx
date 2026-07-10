'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { ContactCard } from '@/components/ContactCard';
import { contactMethods, socialLinks } from '@/data/contact';

const iconMap = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  phone: Phone,
};

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950/95 py-24 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(84,209,255,0.14),_transparent_35%)]" />
      <div className="pointer-events-none absolute right-0 top-24 -z-10 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl" />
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
            Contact Me
          </div>
          <h2 className="mt-6 text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">Contact Me</h2>
          <p className="mt-5 text-lg text-slate-300">
            Let's build intelligent solutions together. Whether it's an internship, full-time opportunity, research collaboration, or an AI project, I'd love to connect.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_24px_96px_rgba(2,8,23,0.48)] backdrop-blur-xl">
              <h3 className="text-3xl font-semibold text-white">Reach out directly</h3>
              <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
                I’m available for internships, full-time roles, AI research, and collaborative machine learning projects. Choose the best way to connect and I’ll respond quickly.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {contactMethods.map((method, index) => {
                  const Icon = iconMap[method.icon];
                  return <ContactCard key={method.id} method={method} Icon={Icon} index={index} />;
                })}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_24px_96px_rgba(2,8,23,0.48)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Let&apos;s Connect</p>
                <h3 className="mt-4 text-3xl font-semibold text-white">I’m ready to collaborate</h3>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-[0_0_40px_rgba(56,189,248,0.18)]">
                <Mail className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-8 space-y-4 rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6 text-slate-300 shadow-[0_15px_45px_rgba(0,0,0,0.18)]">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">Open to</p>
              <ul className="mt-4 space-y-3 text-base leading-8 text-slate-300">
                <li>Internship Opportunities</li>
                <li>Full-Time Roles</li>
                <li>AI & ML Projects</li>
                <li>Research Collaboration</li>
                <li>Software Development</li>
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <motion.a
                href="mailto:tandrahcs@gmail.com"
                aria-label="Send email to tandrahcs@gmail.com"
                whileHover={{ y: -3, scale: 1.01 }}
                className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-[0_16px_50px_rgba(56,189,248,0.24)] transition duration-300 hover:bg-cyan-300"
              >
                Send Email
              </motion.a>

              <motion.a
                href="https://github.com/TandraDebarati"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View GitHub profile"
                whileHover={{ y: -3, scale: 1.01 }}
                className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-white/10 bg-transparent px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-100 transition duration-300 hover:border-violet-400 hover:bg-violet-500/10 hover:text-white"
              >
                View GitHub
              </motion.a>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {socialLinks.map((social, index) => {
            const Icon = iconMap[social.icon];
            return (
              <motion.a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                whileHover={{ scale: 1.08, rotate: 4 }}
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-cyan-300 shadow-[0_20px_80px_rgba(56,189,248,0.18)] transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/10"
              >
                <Icon className="h-6 w-6" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
