'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useMegaDict, type Locale } from './megaDict';

const easeOut = [0.16, 1, 0.3, 1] as const;

export function MegaFinalCTA() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('finalCta', locale);
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section id="start" className="px-5 sm:px-6 py-24 sm:py-28 lg:py-36">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-white/75 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] px-6 sm:px-14 py-16 sm:py-20 text-center"
        >
          {/* Warm ambient glow */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-0 right-1/2 translate-x-1/2 h-72 w-[600px] rounded-full bg-accent-warm/55 blur-3xl" />
            <div className="absolute bottom-0 left-1/4 h-48 w-[300px] rounded-full bg-accent-peach/45 blur-3xl" />
          </div>

          <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-foreground-subtle mb-4">
            {t.section}
          </p>
          <h2 className="editorial text-[32px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.05] max-w-3xl mx-auto">
            {t.heading}
            <br />
            <span className="text-foreground-muted">{t.headingMuted}</span>
          </h2>
          <p className="mt-5 text-[15px] sm:text-[17px] text-foreground-muted max-w-xl mx-auto leading-relaxed">
            {t.sub}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.vondera.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-[var(--radius-pill)] bg-primary text-white text-[15px] font-medium shadow-[0_1px_2px_rgba(76,42,139,0.18),inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
            >
              {t.cta}
              <Arrow className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/201000000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-[var(--radius-pill)] bg-white/85 backdrop-blur-xl border border-black/[0.06] text-foreground text-[15px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-white/95 hover:scale-[1.01] transition-all duration-500"
            >
              <MessageCircle className="h-4 w-4" />
              {t.ctaSecondary}
            </a>
          </div>

          <div className="mt-9 flex items-center justify-center gap-5 flex-wrap text-[12px] text-foreground-subtle">
            {t.bullets.map((b) => (
              <span key={b} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-foreground-subtle" />
                {b}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
