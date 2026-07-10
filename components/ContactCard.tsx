'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import type { ContactMethod } from '@/data/contact';

type ContactCardProps = {
  method: ContactMethod;
  Icon: LucideIcon;
  index: number;
};

export function ContactCard({ method, Icon, index }: ContactCardProps) {
  return (
    <motion.a
      href={method.href}
      target={method.external ? '_blank' : undefined}
      rel={method.external ? 'noopener noreferrer' : undefined}
      aria-label={method.ariaLabel}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group flex min-h-[140px] flex-col justify-between rounded-[1.5rem] border border-white/10 bg-slate-900/75 p-6 shadow-[0_20px_80px_rgba(2,8,23,0.45)] backdrop-blur-xl transition duration-300 hover:border-cyan-400/30 hover:bg-slate-900/90"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition duration-300 group-hover:bg-cyan-400/15 group-hover:text-cyan-100">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/80">{method.title}</p>
          <p className="mt-3 text-base font-semibold text-white">{method.value}</p>
        </div>
      </div>
      <span className="mt-6 inline-flex items-center text-sm font-medium text-cyan-200 transition duration-300 group-hover:text-cyan-100">
        {method.external ? 'Open Link' : 'Contact'}
      </span>
    </motion.a>
  );
}
