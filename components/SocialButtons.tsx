"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "@/data/contact";

export function SocialButtons() {
  return (
    <div className="mt-10 flex items-center justify-center gap-4">
      {socialLinks.map((s) => {
        const Icon = s.icon === "github" ? Github : s.icon === "linkedin" ? Linkedin : Mail;

        return (
          <motion.a
            key={s.id}
            href={s.href}
            target={s.external ? "_blank" : undefined}
            rel={s.external ? "noopener noreferrer" : undefined}
            aria-label={s.label}
            whileHover={{ scale: 1.08, rotate: 6 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-cyan-300 shadow-[0_18px_60px_rgba(56,189,248,0.12)] transition-colors duration-200 hover:border-cyan-400/40 hover:bg-cyan-400/10"
          >
            <Icon className="h-5 w-5" />
          </motion.a>
        );
      })}
    </div>
  );
}
