'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  ShoppingBag,
  Truck,
  MessageCircle,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { useMegaDict, type Locale } from './megaDict';

const easeOut = [0.16, 1, 0.3, 1] as const;

export function MegaHero() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('hero', locale);
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  // Replace with real partnership video ID when ready
  const videoId = 'dQw4w9WgXcQ';

  // Scroll-driven parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const ambienceY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.3]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // Mouse-tracked tilt on video
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), {
    stiffness: 140,
    damping: 18,
  });

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      ref={sectionRef}
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 px-5 sm:px-6 overflow-hidden"
    >
      {/* Animated warm ambience (parallax) */}
      <motion.div
        style={reduced ? undefined : { y: ambienceY }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <motion.div
          animate={reduced ? undefined : { opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-1/2 translate-x-1/2 h-[520px] w-[820px] rounded-full bg-accent-warm/50 blur-3xl"
        />
        <motion.div
          animate={reduced ? undefined : { opacity: [0.6, 0.9, 0.6], x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-72 left-1/4 h-[320px] w-[320px] rounded-full bg-accent-peach/40 blur-3xl"
        />
        <motion.div
          animate={reduced ? undefined : { opacity: [0.4, 0.7, 0.4], x: [0, -25, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-40 right-1/4 h-[280px] w-[280px] rounded-full bg-primary-soft/40 blur-3xl"
        />
      </motion.div>

      <div className="max-w-7xl mx-auto">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          style={reduced ? undefined : { y: headlineY, opacity: headlineOpacity }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-[var(--radius-pill)] bg-white/75 backdrop-blur-xl border border-black/[0.06] mb-6"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-success" />
            </span>
            <span className="text-[11.5px] font-medium text-foreground-muted">
              {t.badge}
            </span>
          </motion.div>

          <h1 className="editorial text-[34px] sm:text-[56px] lg:text-[72px] leading-[1.05] font-bold tracking-[-0.025em] text-foreground max-w-4xl mx-auto px-2">
            {t.headline}
            <br />
            <span className="text-foreground-muted">{t.headlineMuted}</span>
          </h1>

          <p className="mt-5 text-[15.5px] sm:text-[18px] leading-[1.7] text-foreground-muted max-w-2xl mx-auto px-2">
            {t.sub}
          </p>
        </motion.div>

        {/* Video as hero centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: easeOut }}
          style={reduced ? undefined : { y: cardsY }}
          className="relative mt-10 sm:mt-14"
        >
          {/* Glow halo */}
          <motion.div
            aria-hidden
            animate={
              reduced
                ? undefined
                : { opacity: [0.55, 0.85, 0.55], scale: [1, 1.04, 1] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-10 -z-10"
          >
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-accent-warm/60 via-accent-peach/40 to-primary-soft/30 blur-3xl" />
          </motion.div>

          {/* Tilt-able video container */}
          <motion.div
            ref={videoWrapRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
            className="relative max-w-6xl xl:max-w-7xl mx-auto"
          >
            {/* Outer soft frame */}
            <div className="relative p-2 sm:p-3 rounded-[26px] sm:rounded-[32px] bg-white/65 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_30px_80px_-20px_rgba(0,0,0,0.15)]">
              <div className="relative aspect-video rounded-[20px] sm:rounded-[24px] overflow-hidden bg-foreground">
                {playing ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                    title="Mega x Vondera Partnership"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 w-full h-full group"
                    aria-label={t.playLabel}
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/15 to-transparent" />

                    {/* Pulsing play button */}
                    <div className="absolute inset-0 grid place-items-center">
                      <motion.div
                        animate={reduced ? undefined : { scale: [1, 1.06, 1] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative"
                      >
                        {/* Ripple */}
                        <motion.span
                          aria-hidden
                          animate={reduced ? undefined : { scale: [1, 1.6], opacity: [0.5, 0] }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                          className="absolute inset-0 rounded-full bg-white/40"
                        />
                        <motion.span
                          aria-hidden
                          animate={reduced ? undefined : { scale: [1, 1.9], opacity: [0.3, 0] }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: 0.6 }}
                          className="absolute inset-0 rounded-full bg-white/30"
                        />
                        <div className="relative grid place-items-center h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.18)] group-hover:scale-105 transition-transform duration-500">
                          <Play className="h-8 w-8 sm:h-10 sm:w-10 text-foreground fill-foreground ms-1" />
                        </div>
                      </motion.div>
                    </div>

                    <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 flex items-center justify-between text-white">
                      <p className="text-[12px] sm:text-[14px] font-medium drop-shadow-md">
                        {t.videoTitle}
                      </p>
                      <span className="text-[11px] text-white/85 px-2 py-0.5 rounded-full bg-black/30 backdrop-blur">
                        {t.videoDuration}
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>

            {/* Floating accent badges around video */}
            <FloatingBadge
              className="absolute -top-4 -start-3 sm:-top-6 sm:-start-10"
              delay={0.5}
              float={-7}
            >
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-[9px] bg-accent-warm grid place-items-center">
                  <ShoppingBag className="h-3.5 w-3.5 text-foreground" />
                </div>
                <div>
                  <p className="text-[9.5px] text-foreground-subtle">{t.badgeNewOrder}</p>
                  <p className="text-[11.5px] font-semibold leading-tight">{t.badgeNewOrderVal}</p>
                </div>
              </div>
            </FloatingBadge>

            <FloatingBadge
              className="absolute -top-3 -end-2 sm:-top-7 sm:-end-8"
              delay={0.65}
              float={6}
            >
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-[9px] bg-success/15 grid place-items-center">
                  <TrendingUp className="h-3.5 w-3.5 text-success" />
                </div>
                <div>
                  <p className="text-[9.5px] text-foreground-subtle">{t.badgeSales}</p>
                  <p className="text-[11.5px] font-semibold leading-tight">{t.badgeSalesVal}</p>
                </div>
              </div>
            </FloatingBadge>

            <FloatingBadge
              className="absolute -bottom-4 -start-2 sm:-bottom-6 sm:-start-12"
              delay={0.8}
              float={5}
            >
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-[9px] bg-accent-peach grid place-items-center">
                  <Truck className="h-3.5 w-3.5 text-foreground" />
                </div>
                <div>
                  <p className="text-[9.5px] text-foreground-subtle">{t.badgeShipping}</p>
                  <p className="text-[11.5px] font-semibold leading-tight">{t.badgeShippingVal}</p>
                </div>
              </div>
            </FloatingBadge>

            <FloatingBadge
              className="absolute -bottom-3 -end-3 sm:-bottom-7 sm:-end-10"
              delay={0.95}
              float={-6}
            >
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-[9px] bg-foreground grid place-items-center">
                  <MessageCircle className="h-3.5 w-3.5 text-background" />
                </div>
                <div>
                  <p className="text-[9.5px] text-foreground-subtle">{t.badgeWhatsapp}</p>
                  <p className="text-[11.5px] font-semibold leading-tight">{t.badgeWhatsappVal}</p>
                </div>
              </div>
            </FloatingBadge>
          </motion.div>

          {/* CTAs under video */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: easeOut }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#start"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-[var(--radius-pill)] bg-primary text-white text-[15px] font-medium shadow-[0_1px_2px_rgba(76,42,139,0.18),inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
            >
              {t.cta}
              <Arrow className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-[var(--radius-pill)] bg-white/85 backdrop-blur-xl border border-black/[0.06] text-foreground text-[15px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-white/95 hover:scale-[1.01] transition-all duration-500"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.ctaSecondary}
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-5 text-center text-[12px] text-foreground-subtle"
          >
            {t.footer}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingBadge({
  children,
  className,
  delay = 0,
  float = 6,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  float?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: easeOut }}
      className={`hidden sm:block ${className}`}
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, float, 0] }}
        transition={{
          duration: 5 + Math.abs(float) * 0.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
        className="px-3 py-2 rounded-[14px] bg-white/95 backdrop-blur-xl border border-black/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.6)]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
