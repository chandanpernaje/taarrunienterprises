import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

/**
 * Smooth viewport-triggered entrance animation aligned with abox.agency motion cadence.
 */
export default function RevealOnScroll({
  children,
  delay = 0,
  yOffset = 28,
  className = '',
}: RevealOnScrollProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
