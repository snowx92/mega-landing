'use client';

import { motion } from 'framer-motion';
import { UserPlus, Store, Rocket, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Reveal } from './Reveal';
import { useMegaDict, type Locale } from './megaDict';

const easeOut = [0.16, 1, 0.3, 1] as const;
const icons = [UserPlus, Store, Rocket];

export function MegaHowItWorks() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('howItWorks', locale);
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="px-5 sm:px-6 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <Reveal variant="fade" className="text-[11px] uppercase tracking-[0.18em] font-medium text-foreground-subtle mb-3">
            {t.section}
          </Reveal>
          <Reveal as="h2" variant="rise" delay={0.1} className="editorial text-[28px] sm:text-[44px] lg:text-[52px] font-bold tracking-[-0.025em] leading-tight">
            {t.heading}
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          {t.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: easeOut }}
                className="relative p-7 rounded-[24px] bg-white/75 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-white/95 transition-all duration-500"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="h-12 w-12 rounded-[14px] bg-accent-warm border border-black/[0.04] grid place-items-center">
                    <Icon className="h-5 w-5 text-foreground" />
                  </div>
                  <span className="editorial text-[40px] font-bold text-foreground-subtle/30 leading-none">
                    {s.n}
                  </span>
                </div>
                <h3 className="editorial text-[20px] font-bold tracking-tight mb-2">{s.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-foreground-muted">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5, ease: easeOut }}
          className="mt-10 text-center"
        >
          <a
            href="#start"
            className="inline-flex items-center gap-2 h-12 px-7 rounded-[var(--radius-pill)] bg-primary text-white text-[15px] font-medium shadow-[0_1px_2px_rgba(76,42,139,0.18),inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
          >
            {t.cta}
            <Arrow className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
