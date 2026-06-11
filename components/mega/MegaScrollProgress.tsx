'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { useLocale } from 'next-intl';

export function MegaScrollProgress() {
  const locale = useLocale();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.25,
  });

  // RTL grows from right, LTR from left
  const origin = locale === 'ar' ? '100% 50%' : '0% 50%';

  return (
    <motion.div
      style={{ scaleX, transformOrigin: origin }}
      className="fixed top-0 inset-x-0 h-[2px] bg-primary/80 z-[60]"
    />
  );
}
