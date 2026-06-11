'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Truck,
  UserCircle2,
  ArrowLeft,
  ArrowRight,
  Check,
  ShoppingBag,
  Heart,
  Star,
  MapPin,
  PackageCheck,
} from 'lucide-react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { useMegaDict, type Locale } from './megaDict';

const easeOut = [0.16, 1, 0.3, 1] as const;

type CardKey = 'merchant' | 'store' | 'shipping';

export function MegaPartnership() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('partnership', locale);
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<CardKey, HTMLDivElement | null>>({
    merchant: null,
    store: null,
    shipping: null,
  });

  const reduced = useReducedMotion();
  const [paths, setPaths] = useState<{ d: string; key: string }[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // Measure card positions and build connector SVG paths
  useEffect(() => {
    function measure() {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const wrapRect = wrap.getBoundingClientRect();
      setSize({ w: wrapRect.width, h: wrapRect.height });

      const get = (key: CardKey) => {
        const el = cardRefs.current[key];
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          left: r.left - wrapRect.left,
          right: r.right - wrapRect.left,
          top: r.top - wrapRect.top,
          bottom: r.bottom - wrapRect.top,
          centerY: r.top - wrapRect.top + r.height / 2,
        };
      };

      const m = get('merchant');
      const s = get('store');
      const sh = get('shipping');
      if (!m || !s || !sh) return;

      const isRtl = m.left > s.left;

      const newPaths: { d: string; key: string }[] = [];

      if (window.innerWidth >= 768) {
        const a = isRtl
          ? { x: m.left - 6, y: m.centerY }
          : { x: m.right + 6, y: m.centerY };
        const b = isRtl
          ? { x: s.right + 6, y: s.centerY }
          : { x: s.left - 6, y: s.centerY };
        newPaths.push({
          key: 'a',
          d: `M ${a.x} ${a.y} C ${(a.x + b.x) / 2} ${a.y}, ${(a.x + b.x) / 2} ${b.y}, ${b.x} ${b.y}`,
        });

        const c = isRtl
          ? { x: s.left - 6, y: s.centerY }
          : { x: s.right + 6, y: s.centerY };
        const d = isRtl
          ? { x: sh.right + 6, y: sh.centerY }
          : { x: sh.left - 6, y: sh.centerY };
        newPaths.push({
          key: 'b',
          d: `M ${c.x} ${c.y} C ${(c.x + d.x) / 2} ${c.y}, ${(c.x + d.x) / 2} ${d.y}, ${d.x} ${d.y}`,
        });
      } else {
        const mCenter = m.left + (m.right - m.left) / 2;
        const sCenter = s.left + (s.right - s.left) / 2;
        const shCenter = sh.left + (sh.right - sh.left) / 2;

        newPaths.push({
          key: 'a-v',
          d: `M ${mCenter} ${m.bottom - 2} C ${mCenter} ${m.bottom + 30}, ${sCenter} ${s.top - 30}, ${sCenter} ${s.top + 2}`,
        });
        newPaths.push({
          key: 'b-v',
          d: `M ${sCenter} ${s.bottom - 2} C ${sCenter} ${s.bottom + 30}, ${shCenter} ${sh.top - 30}, ${shCenter} ${sh.top + 2}`,
        });
      }

      setPaths(newPaths);
    }

    measure();
    const obs = new ResizeObserver(measure);
    if (wrapRef.current) obs.observe(wrapRef.current);
    window.addEventListener('resize', measure);
    return () => {
      obs.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <section className="px-5 sm:px-6 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="text-center mb-14"
        >
          <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-foreground-subtle mb-3">
            {t.section}
          </p>
          <h2 className="editorial text-[28px] sm:text-[44px] lg:text-[52px] font-bold tracking-[-0.025em] leading-tight max-w-3xl mx-auto">
            {t.heading}
            <br className="hidden sm:block" />
            <span className="text-foreground-muted">{t.headingMuted}</span>
          </h2>
          <p className="mt-5 text-[15px] sm:text-[16px] text-foreground-muted max-w-xl mx-auto leading-relaxed">
            {t.sub}
          </p>
        </motion.div>

        {/* Cards + animated SVG connectors overlay */}
        <div ref={wrapRef} className="relative">
          {size.w > 0 && (
            <svg
              className="hidden md:block pointer-events-none absolute inset-0 z-0"
              width={size.w}
              height={size.h}
              viewBox={`0 0 ${size.w} ${size.h}`}
              fill="none"
            >
              <defs>
                <linearGradient id="connectorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgb(76 42 139)" stopOpacity="0.35" />
                  <stop offset="50%" stopColor="rgb(76 42 139)" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="rgb(76 42 139)" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="dotGlow" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgb(76 42 139)" stopOpacity="0" />
                  <stop offset="50%" stopColor="rgb(76 42 139)" stopOpacity="1" />
                  <stop offset="100%" stopColor="rgb(76 42 139)" stopOpacity="0" />
                </linearGradient>
              </defs>

              {paths.map((p, i) => (
                <g key={p.key}>
                  <motion.path
                    d={p.d}
                    stroke="rgb(0 0 0)"
                    strokeOpacity={0.06}
                    strokeWidth={1.5}
                    strokeDasharray="4 6"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 1.2, delay: 0.2 + i * 0.25, ease: easeOut }}
                  />
                  <motion.path
                    d={p.d}
                    stroke="url(#connectorGrad)"
                    strokeWidth={2}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 1.4, delay: 0.4 + i * 0.3, ease: easeOut }}
                  />
                  {!reduced && (
                    <motion.circle
                      r={3.5}
                      fill="rgb(76 42 139)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.6 + i * 0.3, duration: 0.3 }}
                    >
                      <animateMotion
                        dur="3s"
                        repeatCount="indefinite"
                        begin={`${1.6 + i * 0.4}s`}
                        path={p.d}
                      />
                    </motion.circle>
                  )}
                </g>
              ))}
            </svg>
          )}

          <div
            className="
              relative z-10
              flex md:grid md:grid-cols-3 gap-4 md:gap-4
              overflow-x-auto md:overflow-x-visible
              snap-x snap-mandatory md:snap-none
              no-scrollbar
              -mx-5 px-5 pb-4 md:mx-0 md:px-0 md:pb-0
            "
          >
            {/* Step 1 — Merchant signup mockup */}
            <PartnerCard
              ref={(el) => {
                cardRefs.current.merchant = el;
              }}
              num={isAr ? '١' : '1'}
              title={t.step1Title}
              desc={t.step1Desc}
              delay={0}
            >
              <div className="rounded-[16px] bg-gradient-to-br from-accent-warm/70 to-accent-peach/40 p-4 border border-black/[0.04]">
                <div className="bg-white rounded-[12px] p-3.5 border border-black/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-7 w-7 rounded-full bg-accent-warm border border-black/[0.04] grid place-items-center">
                      <UserCircle2 className="h-4 w-4 text-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-semibold leading-none">{t.createAccount}</p>
                      <p className="text-[9px] text-foreground-subtle mt-0.5">{t.fromMega}</p>
                    </div>
                    <span className="text-[8.5px] font-medium text-success bg-success-soft/60 px-1.5 py-0.5 rounded-full">
                      {t.fast}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <FakeInput label={t.storeName} value={t.storeNameVal} delay={0.2} />
                    <FakeInput label={t.phone} value={t.phoneVal} delay={0.35} />
                    <FakeInput label={t.category} value={t.categoryVal} pill delay={0.5} />
                  </div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.65, ease: easeOut }}
                    className="mt-3 h-7 rounded-[8px] bg-primary text-white grid place-items-center text-[10.5px] font-semibold origin-start"
                  >
                    {t.continueBtn}
                  </motion.div>
                </div>
                <div className="flex items-center gap-1.5 mt-2.5 px-1">
                  <Check className="h-3 w-3 text-success" />
                  <span className="text-[10px] text-foreground-muted">{t.noPaperwork}</span>
                </div>
              </div>
            </PartnerCard>

            {/* Step 2 — Vondera store mockup */}
            <PartnerCard
              ref={(el) => {
                cardRefs.current.store = el;
              }}
              num={isAr ? '٢' : '2'}
              title={t.step2Title}
              desc={t.step2Desc}
              delay={0.15}
            >
              <div className="rounded-[16px] bg-gradient-to-br from-accent-peach/60 to-accent-amber/40 p-4 border border-black/[0.04]">
                <div className="bg-white rounded-[12px] p-3 border border-black/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                  <div className="flex items-center gap-1 mb-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-black/10" />
                    <span className="h-1.5 w-1.5 rounded-full bg-black/10" />
                    <span className="h-1.5 w-1.5 rounded-full bg-black/10" />
                    <div className="ms-auto h-3.5 px-1.5 rounded-[5px] bg-black/[0.04] text-[8px] text-foreground-muted flex items-center font-mono gap-1">
                      <Image src="/logo.png" alt="" width={7} height={7} />
                      yourstore.vondera.app
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { bg: 'bg-accent-warm', price: isAr ? '٤٢٠' : '420', delay: 0.2 },
                      { bg: 'bg-foreground/85', price: isAr ? '٨٩٠' : '890', delay: 0.3, dark: true },
                      { bg: 'bg-accent-peach', price: isAr ? '٣٤٥' : '345', delay: 0.4 },
                      { bg: 'bg-accent-amber', price: isAr ? '١٫٢٩٠' : '1,290', delay: 0.5 },
                    ].map((p, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: p.delay, ease: easeOut }}
                        className="rounded-[8px] overflow-hidden bg-black/[0.04]"
                      >
                        <div className={`aspect-square ${p.bg} grid place-items-center`}>
                          <ShoppingBag className={`h-3.5 w-3.5 ${p.dark ? 'text-background' : 'text-foreground/40'}`} />
                        </div>
                        <div className="px-1.5 py-1 flex items-center justify-between">
                          <span className="text-[8.5px] font-semibold">{p.price} {isAr ? 'ج.م' : 'EGP'}</span>
                          <Heart className="h-2.5 w-2.5 text-foreground-subtle" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5 mt-2.5">
                  <MiniStat label={t.product} value={isAr ? '٤٢' : '42'} />
                  <MiniStat label={t.order} value={isAr ? '١٢٨' : '128'} />
                  <MiniStat label={t.customer} value={isAr ? '٩٠٤' : '904'} />
                </div>
              </div>
            </PartnerCard>

            {/* Step 3 — Mega shipping mockup */}
            <PartnerCard
              ref={(el) => {
                cardRefs.current.shipping = el;
              }}
              num={isAr ? '٣' : '3'}
              title={t.step3Title}
              desc={t.step3Desc}
              delay={0.3}
            >
              <div className="rounded-[16px] bg-gradient-to-br from-foreground via-foreground to-[#1a1424] p-4 border border-white/5 text-background">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <div className="h-6 w-6 rounded-[7px] bg-white/15 grid place-items-center">
                      <Truck className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="text-[10.5px] font-medium">{t.shipment}</span>
                  </div>
                  <span className="text-[9px] text-success bg-success/15 px-1.5 py-0.5 rounded-full font-medium">
                    {t.inTransit}
                  </span>
                </div>

                <div className="relative bg-white/5 rounded-[10px] p-3 border border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-5 w-5 rounded-full bg-white/20 grid place-items-center">
                      <MapPin className="h-2.5 w-2.5" />
                    </div>
                    <span className="text-[9.5px] text-white/80">{t.warehouse}</span>
                  </div>
                  <div className="relative h-0.5 mx-2.5 bg-white/15 rounded-full">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: 0.5, ease: easeOut }}
                      className="absolute inset-y-0 left-0 right-0 bg-white origin-start rounded-full"
                    />
                    <motion.div
                      initial={{ left: '0%' }}
                      whileInView={{ left: '70%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: 0.5, ease: easeOut }}
                      className="absolute -top-1 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_0_3px_rgba(255,255,255,0.2)]"
                    />
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="h-5 w-5 rounded-full bg-success grid place-items-center">
                      <PackageCheck className="h-2.5 w-2.5 text-white" />
                    </div>
                    <span className="text-[9.5px] text-white/80">{t.destination}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 text-[10px]">
                  <span className="text-white/55">{t.eta}</span>
                  <span className="font-semibold">{t.etaVal}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-2.5 px-1">
                <Check className="h-3 w-3 text-success" />
                <span className="text-[10px] text-foreground-muted">{t.autoLink}</span>
              </div>
            </PartnerCard>
          </div>
        </div>

        {/* Bottom outcome strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.5, ease: easeOut }}
          className="mt-6 flex items-center gap-3 p-5 rounded-[20px] bg-white/75 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-[12px] bg-foreground text-background text-[12px] font-bold">
              <Image src="/mega-logo.png" alt="Vondera" width={18} height={18} className="object-contain" />
            </div>
            <span className="text-foreground-subtle">x</span>
            <div className="grid h-9 w-9 place-items-center rounded-[12px] bg-accent-warm border border-black/[0.04]">
              <Image src="/logo.png" alt="Vondera" width={18} height={18} className="object-contain" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[14px] sm:text-[15px] font-semibold text-foreground">{t.unified}</p>
            <p className="text-[12.5px] text-foreground-muted">{t.unifiedSub}</p>
          </div>
          <a
            href="#start"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-[var(--radius-pill)] bg-foreground text-background text-[12.5px] font-medium hover:scale-[1.02] transition-all duration-300"
          >
            {t.start}
            <Arrow className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const PartnerCard = ({
  ref,
  num,
  title,
  desc,
  children,
  delay,
}: {
  ref: (el: HTMLDivElement | null) => void;
  num: string;
  title: string;
  desc: string;
  children: React.ReactNode;
  delay: number;
}) => (
  <motion.div
    ref={ref}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.75, delay, ease: easeOut }}
    className="group p-5 rounded-[24px] bg-white/85 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-white hover:scale-[1.005] transition-all duration-500 w-[82vw] max-w-[360px] md:w-auto md:max-w-none shrink-0 md:shrink snap-center md:snap-align-none"
  >
    {children}

    <div className="mt-5 px-1">
      <div className="flex items-center justify-between mb-2">
        <h3 className="editorial text-[19px] font-bold tracking-tight">{title}</h3>
        <span className="font-mono text-[11px] text-foreground-subtle tracking-wider">{num}</span>
      </div>
      <p className="text-[13.5px] leading-relaxed text-foreground-muted">{desc}</p>
    </div>
  </motion.div>
);

function FakeInput({
  label,
  value,
  pill,
  delay,
}: {
  label: string;
  value: string;
  pill?: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: easeOut }}
    >
      <p className="text-[8.5px] text-foreground-subtle mb-0.5">{label}</p>
      <div
        className={`h-6 px-2 ${pill ? 'rounded-full bg-accent-warm border border-black/[0.04]' : 'rounded-[6px] bg-black/[0.035] border border-black/[0.04]'} text-[10px] font-medium text-foreground flex items-center`}
      >
        {value}
        {pill && <Star className="h-2 w-2 ms-auto text-warning fill-warning" />}
      </div>
    </motion.div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/70 rounded-[8px] py-1.5 px-2 border border-black/[0.04] text-center">
      <p className="text-[12px] font-bold leading-none">{value}</p>
      <p className="text-[8.5px] text-foreground-subtle mt-0.5">{label}</p>
    </div>
  );
}
