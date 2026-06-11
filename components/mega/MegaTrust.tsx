'use client';

import { motion } from 'framer-motion';
import { useLocale } from 'next-intl';
import { Reveal } from './Reveal';
import { useMegaDict, type Locale } from './megaDict';

const easeOut = [0.16, 1, 0.3, 1] as const;

export function MegaTrust() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('trust', locale);

  return (
    <section className="px-5 sm:px-6 py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <Reveal variant="fade" className="text-[11px] uppercase tracking-[0.18em] font-medium text-foreground-subtle mb-3">
            {t.section}
          </Reveal>
          <Reveal as="h2" variant="rise" delay={0.1} className="editorial text-[26px] sm:text-[36px] lg:text-[42px] font-bold tracking-[-0.025em] leading-tight">
            {t.heading}
          </Reveal>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {t.stats.map((s) => (
            <motion.div
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
                show: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { duration: 0.75, ease: easeOut },
                },
              }}
              className="p-5 sm:p-6 rounded-[20px] bg-white/75 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:scale-[1.015] hover:bg-white transition-all duration-500"
            >
              <p className="editorial text-[28px] sm:text-[34px] font-bold tracking-tight leading-none">
                {s.value}
              </p>
              <p className="mt-3 text-[13.5px] font-semibold text-foreground">{s.label}</p>
              <p className="text-[11.5px] text-foreground-subtle mt-1">{s.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
