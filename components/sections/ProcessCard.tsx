'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface ProcessCardProps {
  step: string;
  title: string;
  text: string;
  index: number;
}

export default function ProcessCard({ step, title, text, index }: ProcessCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.12, 0.24), ease: 'easeOut' }}
      className="rounded-2xl border border-[#d7c6b3]/10 bg-[#4b3b31]/20 p-6 backdrop-blur-md transition-colors hover:border-[#d7c6b3]/20"
    >
      <span className="font-display text-sm font-semibold text-gold-500/70">{step}</span>
      <h3 className="mt-3 font-display text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-white/45">{text}</p>
    </motion.div>
  );
}
