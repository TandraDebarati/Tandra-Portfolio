import { motion, type MotionProps } from 'framer-motion';
import type { AnchorHTMLAttributes } from 'react';
import { ArrowRight, Download } from 'lucide-react';

type AnchorMotionProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof MotionProps> & MotionProps;

interface GlowButtonProps extends AnchorMotionProps {
  label: string;
  variant?: 'primary' | 'secondary';
  icon?: 'arrow' | 'download';
}

const iconMap = {
  arrow: ArrowRight,
  download: Download,
};

export function GlowButton({ label, variant = 'primary', icon = 'arrow', className = '', ...props }: GlowButtonProps) {
  const Icon = iconMap[icon];

  return (
    <motion.a
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
        variant === 'primary'
          ? 'border-transparent bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 shadow-glow'
          : 'border-white/10 bg-white/5 text-slate-100 hover:border-cyan-400'
      } ${className}`}
      {...props}
    >
      {label}
      <Icon className="h-4 w-4" />
    </motion.a>
  );
}
