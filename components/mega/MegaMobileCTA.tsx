'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Gift, Sparkles } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useMegaDict, type Locale } from './megaDict';

export function MegaMobileCTA() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('mobileCta', locale);
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0, scale: 0.95 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-5 inset-x-0 z-50 flex justify-center px-5 pointer-events-none"
    >
      <a
        href="#start"
        className="relative pointer-events-auto flex items-center gap-3 overflow-hidden h-14 px-2 ps-3 rounded-[var(--radius-pill)] bg-primary text-white shadow-[0_14px_40px_-10px_rgba(76,42,139,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] active:scale-[0.98] transition-transform w-auto max-w-[360px]"
      >
        {/* Animated shimmer streak */}
        <motion.span
          aria-hidden
          initial={{ x: '-120%' }}
          animate={{ x: '220%' }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: 1.4,
          }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12"
        />

        {/* Floating sparkles */}
        <motion.span
          aria-hidden
          animate={{ y: [-2, -7, -2], rotate: [0, 8, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1.5 end-14 text-warning"
        >
          <Sparkles className="h-3 w-3" />
        </motion.span>
        <motion.span
          aria-hidden
          animate={{ y: [0, -5, 0], rotate: [0, -10, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute bottom-2 end-24 text-warning"
        >
          <Sparkles className="h-2.5 w-2.5" />
        </motion.span>

        {/* Gift icon with subtle bobbing */}
        <motion.div
          animate={{ y: [0, -2, 0], rotate: [0, -4, 0, 4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 border border-white/20 backdrop-blur"
        >
          <Gift className="h-[18px] w-[18px] text-white" strokeWidth={2.2} />
          <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
        </motion.div>

        {/* Copy */}
        <div className="relative flex-1 min-w-0 leading-tight whitespace-nowrap">
          <p className="text-[14.5px] font-bold tracking-tight">{t.headline}</p>
          <p className="text-[10.5px] text-white/75 mt-0.5 flex items-center gap-1">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-white/15 text-[9px] font-semibold">
              {t.freeForever}
            </span>
            <span>{t.noFees}</span>
          </p>
        </div>

        <div className="relative h-10 w-10 shrink-0 grid place-items-center rounded-full bg-white text-primary">
          <Arrow className="h-4 w-4" />
        </div>
      </a>
    </motion.div>
  );
}
