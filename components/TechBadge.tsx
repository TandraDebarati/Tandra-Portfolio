import { motion } from 'framer-motion';

interface TechBadgeProps {
  name: string;
  index: number;
}

export function TechBadge({ name, index }: TechBadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 18, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-200 shadow-sm backdrop-blur-md transition duration-300"
    >
      {name}
    </motion.span>
  );
}
