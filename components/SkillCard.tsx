'use client';

import { motion } from 'framer-motion';
import { Brain, Boxes, Cloud, Code, Cpu, Database, Laptop, Server, type LucideIcon } from 'lucide-react';
import type { SkillGroup } from '@/data/skills';

const iconMap: Record<SkillGroup['icon'], LucideIcon> = {
  code: Code,
  brain: Brain,
  boxes: Boxes,
  database: Database,
  server: Server,
  cloud: Cloud,
  cpu: Cpu,
  laptop: Laptop,
};

type SkillCardProps = {
  skill: SkillGroup;
  index: number;
};

export function SkillCard({ skill, index }: SkillCardProps) {
  const Icon = iconMap[skill.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-7 shadow-[0_20px_80px_rgba(2,8,23,0.4)] backdrop-blur-xl"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition duration-300 group-hover:rotate-6 group-hover:scale-105 group-hover:text-cyan-200">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-semibold text-white">{skill.title}</h3>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {skill.items.map((item, badgeIndex) => (
          <motion.span
            key={item}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: 0.08 + badgeIndex * 0.04 }}
            whileHover={{ scale: 1.03, y: -1 }}
            className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-200 shadow-sm backdrop-blur-md"
          >
            {item}
          </motion.span>
        ))}
      </div>
    </motion.article>
  );
}
