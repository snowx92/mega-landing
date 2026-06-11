'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Reveal } from './Reveal';
import { useMegaDict, type Locale } from './megaDict';

const easeOut = [0.16, 1, 0.3, 1] as const;

const merchants = [
  {
    name: 'Black Wolf Gear',
    nameAr: 'بلاك ولف جير',
    metric: 'أدوات وملابس خارجية',
    metricEn: 'Outdoor & gear',
    handle: 'blackwolfgear.store',
    url: 'https://blackwolfgear.store/',
    image: '/website/blackwolfgear.png',
  },
  {
    name: 'Clubhouse',
    nameAr: 'كلَب هاوس',
    metric: 'براند لايفستايل',
    metricEn: 'Lifestyle brand',
    handle: 'clubhouse.vondera.io',
    url: 'https://clubhouse.vondera.io/',
    image: '/website/clubhouse.png',
  },
  {
    name: 'Soul Fragrance',
    nameAr: 'سول فراجرنس',
    metric: '+٦٠٪ نمو',
    metricEn: '+60% growth',
    handle: 'soulfragrance.vondera.io',
    image: '/website/soulfragrance.png',
  },
  {
    name: 'Luxe Gale',
    nameAr: 'لوكس جيل',
    metric: '+٤٢٪ مبيعات',
    metricEn: '+42% sales',
    handle: 'luxegale.vondera.io',
    image: '/website/luxegale.png',
  },
  {
    name: 'Golden Bear',
    nameAr: 'جولدن بير',
    metric: '+٩٠٠ زبون',
    metricEn: '+900 customers',
    handle: 'goldenbearr.vondera.io',
    image: '/website/goldenbearr.png',
  },
  {
    name: 'Ward Egypt',
    nameAr: 'ورد إيجيبت',
    metric: '+٢٨٠ طلب/شهر',
    metricEn: '+280 orders/mo',
    handle: 'wardeg.vondera.io',
    image: '/website/wardeg.png',
  },
  {
    name: 'Dev Ray',
    nameAr: 'ديف راي',
    metric: '+٣٫٢x نمو',
    metricEn: '+3.2x growth',
    handle: 'devrayeg.vondera.io',
    image: '/website/devrayeg.png',
  },
];

export function MegaShowcase() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('showcase', locale);
  const isAr = locale === 'ar';

  return (
    <section className="px-5 sm:px-6 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <Reveal variant="fade" className="text-[11px] uppercase tracking-[0.18em] font-medium text-foreground-subtle mb-3">
            {t.section}
          </Reveal>
          <Reveal as="h2" variant="rise" delay={0.1} className="editorial text-[28px] sm:text-[40px] lg:text-[48px] font-bold tracking-[-0.025em] leading-tight">
            {t.heading}
          </Reveal>
        </div>

        <div className="sm:hidden mb-3 flex items-center justify-center gap-1.5 text-[11px] text-foreground-subtle">
          <span>{t.swipeHint}</span>
          <span aria-hidden>{isAr ? '←' : '→'}</span>
          <span>{t.swipeMore}</span>
        </div>

        <div className="
          flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3
          overflow-x-auto sm:overflow-x-visible
          snap-x snap-mandatory sm:snap-none
          no-scrollbar
          -mx-5 px-5 pb-4 sm:mx-0 sm:px-0 sm:pb-0
        ">
          {merchants.map((m, i) => (
            <motion.a
              key={m.name}
              href={('url' in m && m.url) ? m.url : `https://${m.handle}`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: easeOut }}
              className="group p-4 rounded-[24px] bg-white/75 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-white/95 transition-all duration-500 w-[80vw] max-w-[340px] sm:w-auto sm:max-w-none shrink-0 sm:shrink snap-center sm:snap-align-none block"
            >
              {/* Browser frame with real screenshot */}
              <div className="relative rounded-[16px] overflow-hidden aspect-[4/3] bg-accent-warm/60 border border-black/[0.04]">
                {/* Browser chrome */}
                <div className="absolute top-0 inset-x-0 h-7 z-10 flex items-center gap-1.5 px-3 bg-white/85 backdrop-blur-md border-b border-black/[0.05]">
                  <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                  <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                  <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                  <div className="ms-auto h-4 px-2 rounded-[4px] bg-black/[0.04] text-[9px] text-foreground-muted flex items-center font-mono gap-1">
                    <Image src="/logo.png" alt="" width={7} height={7} />
                    {m.handle}
                  </div>
                </div>

                {/* Live screenshot */}
                <div className="absolute inset-0 pt-7">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Subtle gradient overlay for legibility */}
                <div className="absolute inset-0 pt-7 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* Live pill */}
                <div className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/90 backdrop-blur border border-black/[0.04]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-success" />
                  </span>
                  <span className="text-[9px] font-semibold text-foreground">{t.liveNow}</span>
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-center justify-between pt-4 pb-2 px-1">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="editorial text-[15px] font-bold tracking-tight truncate">{m.name}</p>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-accent-warm border border-black/[0.04] shrink-0">
                      <Image src="/logo.png" alt="" width={8} height={8} />
                      <span className="text-[9px] font-medium">Vondera</span>
                    </span>
                  </div>
                  <p className="text-[11.5px] text-foreground-muted mt-0.5 truncate">
                    {m.nameAr} · {isAr ? m.metric : m.metricEn}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-foreground-muted group-hover:text-foreground transition-colors shrink-0" />
              </div>
            </motion.a>
          ))}

          {/* CTA card */}
          <motion.a
            href="#start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: merchants.length * 0.07, ease: easeOut }}
            className="relative p-7 rounded-[24px] bg-foreground text-background flex flex-col justify-between min-h-[280px] overflow-hidden group w-[80vw] max-w-[340px] sm:w-auto sm:max-w-none shrink-0 sm:shrink snap-center sm:snap-align-none"
          >
            <div className="absolute inset-0 -z-0 opacity-50">
              <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-primary/40 blur-3xl" />
            </div>
            <div className="relative">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-3">
                {t.ctaLabel}
              </p>
              <p className="editorial text-[22px] font-bold tracking-tight leading-tight">
                {t.ctaHeadline}
                <br />
                <span className="text-white/60">{t.ctaHeadlineMuted}</span>
              </p>
            </div>
            <div className="relative flex items-center gap-2 mt-6">
              <span className="text-[14px] font-medium">{t.ctaCta}</span>
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-[-3px] transition-transform duration-300" />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
