'use client';

import { motion } from 'framer-motion';
import {
  Store,
  ShoppingBag,
  Truck,
  MessageCircle,
  CreditCard,
  Palette,
  Users,
  TicketPercent,
  BarChart3,
  Smartphone,
  Heart,
  Star,
  Check,
  Sparkles,
  Bot,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { Reveal } from './Reveal';
import { useMegaDict, type Locale } from './megaDict';
import Image from 'next/image';

const easeOut = [0.16, 1, 0.3, 1] as const;

const featureIcons = [Bot, Store, ShoppingBag, Truck, MessageCircle, CreditCard, Palette, Users, TicketPercent, BarChart3, Smartphone];

export function MegaFeatures() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('features', locale);
  const isAr = locale === 'ar';

  const visuals = [
    <VisualVPalAgent key="vpal" t={t} />,
    <VisualStorefront key="store" />,
    <VisualOrders key="orders" t={t} />,
    <VisualShipping key="shipping" t={t} />,
    <VisualWhatsApp key="wa" t={t} />,
    <VisualPayment key="pay" isAr={isAr} />,
    <VisualThemes key="themes" />,
    <VisualCustomers key="cust" t={t} />,
    <VisualCoupons key="coupon" t={t} />,
    <VisualReports key="reports" t={t} />,
    <VisualMobile key="mobile" />,
  ];

  return (
    <section id="features" className="px-5 sm:px-6 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <Reveal variant="fade" className="text-[11px] uppercase tracking-[0.18em] font-medium text-foreground-subtle mb-3">
            {t.section}
          </Reveal>
          <Reveal as="h2" variant="rise" delay={0.1} className="editorial text-[28px] sm:text-[40px] lg:text-[48px] font-bold tracking-[-0.025em] leading-tight">
            {t.heading}
          </Reveal>
        </div>

        {/* Mobile swipe hint */}
        <div className="sm:hidden mb-3 flex items-center justify-center gap-1.5 text-[11px] text-foreground-subtle">
          <span>{t.swipeHint}</span>
          <span aria-hidden>{isAr ? '←' : '→'}</span>
          <span>{t.swipeMore}</span>
        </div>

        <div
          className="
            flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3
            overflow-x-auto sm:overflow-x-visible
            snap-x snap-mandatory sm:snap-none
            no-scrollbar
            -mx-5 px-5 pb-4 sm:mx-0 sm:px-0 sm:pb-0
            scroll-pe-5 scroll-ps-5
          "
        >
          {t.items.map((item, idx) => {
            const Icon = featureIcons[idx];
            const featured = idx === 0;
            return (
              <FeatureCard
                key={idx}
                icon={Icon}
                title={item.title}
                desc={item.desc}
                delay={idx * 0.05}
                visual={visuals[idx]}
                featured={featured}
                span={featured ? 'sm:col-span-2 lg:col-span-2' : ''}
                newAiLabel={t.newAi}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  desc,
  visual,
  delay,
  span = '',
  featured = false,
  newAiLabel,
}: {
  icon: typeof Store;
  title: string;
  desc: string;
  visual: React.ReactNode;
  delay: number;
  span?: string;
  featured?: boolean;
  newAiLabel: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: easeOut }}
      className={`relative group p-5 rounded-[22px] backdrop-blur-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-all duration-500 flex flex-col w-[78vw] max-w-[320px] sm:w-auto sm:max-w-none shrink-0 sm:shrink snap-center sm:snap-align-none ${
        featured
          ? 'bg-gradient-to-br from-foreground via-foreground to-[#1a1424] text-background border-white/8 hover:scale-[1.005]'
          : 'bg-white/72 border-black/[0.06] hover:bg-white/95'
      } ${span}`}
    >
      {featured && (
        <div className="absolute top-4 end-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-pill)] bg-white/10 backdrop-blur border border-white/15">
          <Sparkles className="h-3 w-3 text-warning" />
          <span className="text-[10px] uppercase tracking-[0.12em] font-medium text-white/90">
            {newAiLabel}
          </span>
        </div>
      )}

      {/* Visual block */}
      <div
        className={`relative ${featured ? 'h-48 sm:h-56' : 'h-32'} rounded-[16px] overflow-hidden border mb-4 grid place-items-center group-hover:scale-[1.01] transition-transform duration-500 ${
          featured
            ? 'bg-white/5 border-white/10'
            : 'bg-accent-warm/40 border-black/[0.04]'
        }`}
      >
        {visual}
      </div>

      <div className="flex items-center justify-between mb-2">
        <div
          className={`h-9 w-9 rounded-[11px] grid place-items-center ${
            featured
              ? 'bg-white/10 border border-white/15'
              : 'bg-accent-warm border border-black/[0.04]'
          }`}
        >
          <Icon className={`h-[17px] w-[17px] ${featured ? 'text-white' : 'text-foreground'}`} />
        </div>
      </div>
      <h3 className={`editorial text-[16px] sm:text-[18px] font-bold tracking-tight ${featured ? 'text-background' : ''}`}>
        {title}
      </h3>
      <p className={`mt-1.5 text-[13px] sm:text-[14px] leading-relaxed ${featured ? 'text-white/70' : 'text-foreground-muted'}`}>
        {desc}
      </p>
    </motion.div>
  );
}

type FeaturesT = ReturnType<typeof useMegaDict<'features'>>;

function VisualVPalAgent({ t }: { t: FeaturesT }) {
  const tones = ['success', 'progress', 'pending'] as const;

  return (
    <div className="relative w-full h-full p-4 sm:p-5">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-primary/30 blur-2xl" />
        <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-accent-peach/15 blur-2xl" />
      </div>

      <div className="relative h-full flex flex-col justify-center gap-2.5 sm:gap-3">
        <motion.div
          initial={{ x: 12, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="max-w-[88%] ms-auto rounded-[12px] rounded-tr-[4px] bg-white/10 text-white text-[11px] sm:text-[12.5px] px-3 py-2 backdrop-blur border border-white/10"
        >
          {t.vpalPrompt}
        </motion.div>

        <motion.div
          initial={{ x: -12, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="flex items-center gap-2"
        >
          <div className="relative h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-primary to-primary-active grid place-items-center">
            <Bot className="h-3.5 w-3.5 text-white" />
            <span className="absolute -bottom-0.5 -end-0.5 h-2.5 w-2.5 rounded-full bg-success border-2 border-foreground" />
          </div>
          <div className="leading-tight">
            <p className="text-[11.5px] sm:text-[12.5px] font-semibold text-white">{t.vpalName}</p>
            <p className="text-[9px] sm:text-[10px] text-white/55">{t.vpalSub}</p>
          </div>
          <span className="ms-auto inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-success/15 border border-success/20">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            <span className="text-[9px] font-medium text-success">{t.vpalActive}</span>
          </span>
        </motion.div>

        <div className="space-y-1.5">
          {t.vpalTasks.map((task, i) => (
            <motion.div
              key={task.label}
              initial={{ x: -10, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.45 + i * 0.12 }}
              className="flex items-center gap-2 px-3 py-2 rounded-[10px] bg-white/8 border border-white/8 backdrop-blur"
            >
              {tones[i] === 'success' ? (
                <div className="h-4 w-4 shrink-0 rounded-full bg-success grid place-items-center">
                  <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                </div>
              ) : tones[i] === 'progress' ? (
                <motion.div
                  className="h-4 w-4 shrink-0 rounded-full border-2 border-warning border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                />
              ) : (
                <div className="h-4 w-4 shrink-0 rounded-full border-2 border-white/25" />
              )}

              <span
                className={`text-[10.5px] sm:text-[11.5px] flex-1 truncate ${
                  tones[i] === 'success' ? 'text-white/55 line-through decoration-white/30' : 'text-white'
                }`}
              >
                {task.label}
              </span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium whitespace-nowrap ${
                  tones[i] === 'success'
                    ? 'bg-success/15 text-success'
                    : tones[i] === 'progress'
                    ? 'bg-warning/15 text-warning'
                    : 'bg-white/8 text-white/60'
                }`}
              >
                {task.status}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 6, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.95 }}
          className="flex flex-wrap gap-1.5 mt-1"
        >
          {t.vpalChips.map((s) => (
            <span
              key={s}
              className="text-[9.5px] px-2 py-0.5 rounded-full bg-white/8 border border-white/10 text-white/70"
            >
              {s}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function VisualStorefront() {
  return (
    <div className="w-[88%] bg-white rounded-[10px] p-2 border border-black/[0.05] shadow-sm">
      <div className="flex items-center gap-1 mb-1.5">
        <span className="h-1 w-1 rounded-full bg-black/15" />
        <span className="h-1 w-1 rounded-full bg-black/15" />
        <span className="h-1 w-1 rounded-full bg-black/15" />
        <div className="ms-auto h-3 px-1.5 rounded-[4px] bg-black/[0.04] text-[7px] text-foreground-muted flex items-center gap-1 font-mono">
          <Image src="/logo.png" alt="" width={6} height={6} />
          mystore.vondera.app
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1">
        <div className="aspect-square rounded-[5px] bg-accent-warm" />
        <div className="aspect-square rounded-[5px] bg-accent-peach" />
        <div className="aspect-square rounded-[5px] bg-accent-amber" />
      </div>
    </div>
  );
}

function VisualOrders({ t }: { t: FeaturesT }) {
  const orders = [
    { code: '#A-2841', tone: 'bg-success/15 text-success', tag: t.newLabel },
    { code: '#A-2840', tone: 'bg-warning/15 text-warning', tag: t.inProgress },
    { code: '#A-2839', tone: 'bg-foreground/8 text-foreground-muted', tag: t.done },
  ];

  return (
    <div className="w-[88%] space-y-1.5">
      {orders.map((o) => (
        <motion.div
          key={o.code}
          initial={{ x: -8, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 bg-white rounded-[8px] py-1.5 px-2 border border-black/[0.04]"
        >
          <ShoppingBag className="h-2.5 w-2.5 text-foreground-muted" />
          <span className="text-[9px] font-mono">{o.code}</span>
          <span className={`ms-auto text-[8px] px-1.5 py-0.5 rounded-full font-medium ${o.tone}`}>
            {o.tag}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function VisualShipping({ t }: { t: FeaturesT }) {
  return (
    <div className="w-[88%] bg-white rounded-[10px] p-2.5 border border-black/[0.05]">
      <div className="flex items-center gap-1.5 mb-2">
        <Truck className="h-3 w-3 text-foreground" />
        <span className="text-[9px] font-semibold">#A-2841</span>
        <span className="ms-auto text-[8px] text-success bg-success/15 px-1.5 py-0.5 rounded-full">
          {(t.shippingSteps[2] as string) === 'In transit' ? '2 hrs' : '٢ ساعة'}
        </span>
      </div>
      <div className="relative">
        <div className="h-0.5 bg-black/[0.06] rounded-full">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '72%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: easeOut }}
            className="h-full bg-foreground rounded-full"
          />
        </div>
        <div className="flex justify-between mt-1.5">
          {t.shippingSteps.map((l, i) => (
            <span
              key={l}
              className={`text-[7.5px] ${i < 3 ? 'text-foreground font-medium' : 'text-foreground-subtle'}`}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function VisualWhatsApp({ t }: { t: FeaturesT }) {
  return (
    <div className="w-[88%] space-y-1.5">
      <motion.div
        initial={{ x: 12, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="max-w-[80%] rounded-[10px] rounded-tr-[4px] bg-success/85 text-white text-[9px] px-2.5 py-1.5 ms-auto shadow-sm"
      >
        {t.available}
      </motion.div>
      <motion.div
        initial={{ x: -12, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="max-w-[80%] rounded-[10px] rounded-tl-[4px] bg-white text-foreground text-[9px] px-2.5 py-1.5 border border-black/[0.05] shadow-sm"
      >
        {t.availableReply}
      </motion.div>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="ms-auto inline-flex items-center gap-1 text-[8px] text-foreground-subtle"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
        {t.typing}
      </motion.div>
    </div>
  );
}

function VisualPayment({ isAr }: { isAr: boolean }) {
  return (
    <div className="w-[88%] relative">
      <motion.div
        initial={{ rotate: -8, x: -4 }}
        whileInView={{ rotate: -6, x: -2 }}
        viewport={{ once: true }}
        className="absolute inset-x-0 top-2 h-14 rounded-[10px] bg-gradient-to-br from-accent-peach to-accent-warm border border-black/[0.06] shadow-md"
      />
      <motion.div
        initial={{ rotate: 4, x: 4 }}
        whileInView={{ rotate: 3, x: 2 }}
        viewport={{ once: true }}
        className="relative h-14 rounded-[10px] bg-gradient-to-br from-foreground to-[#1a1424] text-white p-2 border border-white/10 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <span className="text-[8px] uppercase tracking-wider opacity-70">Vondera Pay</span>
          <CreditCard className="h-3 w-3 opacity-80" />
        </div>
        <div className="mt-2 flex items-end justify-between">
          <span className="text-[9px] font-mono opacity-80">&bull;&bull;&bull;&bull; 4242</span>
          <span className="text-[8px] opacity-60">{isAr ? 'ج.م' : 'EGP'}</span>
        </div>
      </motion.div>
    </div>
  );
}

function VisualThemes() {
  return (
    <div className="w-[88%] grid grid-cols-3 gap-1.5">
      {[
        { bg: 'bg-accent-warm', accent: 'bg-foreground' },
        { bg: 'bg-foreground', accent: 'bg-accent-amber' },
        { bg: 'bg-accent-peach', accent: 'bg-primary' },
      ].map((t, i) => (
        <motion.div
          key={i}
          initial={{ y: 8, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className={`aspect-[3/4] rounded-[8px] ${t.bg} p-1.5 border border-black/[0.05] flex flex-col gap-1 shadow-sm`}
        >
          <div className={`h-2 rounded-full ${t.accent} opacity-90 w-1/2`} />
          <div className="flex-1 rounded-[4px] bg-white/30" />
          <div className={`h-1.5 rounded-full ${t.accent} opacity-60 w-3/4`} />
        </motion.div>
      ))}
    </div>
  );
}

function VisualCustomers({ t }: { t: FeaturesT }) {
  return (
    <div className="w-[88%]">
      <div className="flex -space-x-2 rtl:space-x-reverse mb-2">
        {['bg-accent-warm', 'bg-accent-peach', 'bg-accent-amber', 'bg-foreground', 'bg-primary-soft'].map(
          (c, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className={`h-7 w-7 rounded-full ${c} border-2 border-white grid place-items-center text-[8px] font-bold text-foreground`}
            >
              {['م', 'س', 'ك', 'ن', 'ف'][i]}
            </motion.div>
          )
        )}
        <div className="h-7 w-7 rounded-full bg-white border-2 border-white grid place-items-center text-[7.5px] font-bold text-foreground-muted">
          +900
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { v: '904', l: t.customerLabel },
          { v: '42%', l: t.repeatLabel },
          { v: '4.8', l: t.ratingLabel },
        ].map((s) => (
          <div key={s.l} className="bg-white rounded-[6px] py-1 border border-black/[0.04] text-center">
            <p className="text-[10px] font-bold">{s.v}</p>
            <p className="text-[7.5px] text-foreground-subtle">{s.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualCoupons({ t }: { t: FeaturesT }) {
  return (
    <div className="w-[88%] space-y-1.5">
      <motion.div
        initial={{ x: -10, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative bg-gradient-to-br from-primary to-primary-active text-white rounded-[10px] p-2 overflow-hidden"
      >
        <div className="absolute -start-1 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-background" />
        <div className="absolute -end-1 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-background" />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8.5px] uppercase tracking-wider opacity-80">{t.discount}</p>
            <p className="editorial text-[16px] font-black leading-none">20%</p>
          </div>
          <div className="text-end">
            <p className="text-[8px] opacity-70">{t.code}</p>
            <p className="text-[10px] font-mono font-bold">WELCOME20</p>
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ x: -10, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="relative bg-foreground text-background rounded-[10px] p-2 overflow-hidden"
      >
        <div className="absolute -start-1 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-background" />
        <div className="absolute -end-1 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-background" />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8.5px] uppercase tracking-wider opacity-70">{t.freeShipping}</p>
            <p className="editorial text-[12px] font-bold leading-none">+500 EGP</p>
          </div>
          <Check className="h-3.5 w-3.5 text-success" />
        </div>
      </motion.div>
    </div>
  );
}

function VisualReports({ t }: { t: FeaturesT }) {
  const bars = [40, 65, 50, 78, 60, 90, 75];
  return (
    <div className="w-[88%] bg-white rounded-[10px] p-2.5 border border-black/[0.05]">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-semibold">{t.salesWeek}</span>
        <span className="text-[8.5px] text-success font-medium bg-success/10 px-1.5 py-0.5 rounded-full">
          +32%
        </span>
      </div>
      <div className="flex items-end gap-0.5 h-10">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: easeOut }}
            className="flex-1 rounded-t-[2px] bg-foreground/80"
          />
        ))}
      </div>
    </div>
  );
}

function VisualMobile() {
  return (
    <div className="relative h-full grid place-items-center">
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-[68px] h-[110px] rounded-[14px] bg-white border-2 border-foreground/85 shadow-md overflow-hidden"
      >
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 h-1 w-6 rounded-full bg-foreground/85" />
        <div className="absolute inset-x-1.5 top-5 bottom-1.5 rounded-[8px] bg-accent-warm grid grid-rows-3 gap-1 p-1.5">
          <div className="rounded-[4px] bg-white/70 flex items-center justify-between px-1">
            <ShoppingBag className="h-2 w-2 text-foreground" />
            <Heart className="h-2 w-2 text-foreground-subtle" />
          </div>
          <div className="rounded-[4px] bg-foreground" />
          <div className="rounded-[4px] bg-white/70 flex items-center px-1">
            <Star className="h-2 w-2 text-warning fill-warning" />
            <span className="text-[6.5px] font-bold ms-0.5">4.9</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
