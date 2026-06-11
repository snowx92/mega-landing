'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Reveal } from './Reveal';
import { useMegaDict, type Locale } from './megaDict';

const easeOut = [0.16, 1, 0.3, 1] as const;

type Review = {
  name: string;
  role: string;
  initial: string;
  tone: string;
  metric: string;
  quote: string;
  rating: number;
};

const reviewsRowA: Review[] = [
  {
    name: 'محمد عبد الرحمن',
    role: 'متجر أزياء · القاهرة',
    initial: 'م',
    tone: 'bg-accent-warm',
    metric: '+٤٢٪ مبيعات',
    quote: 'والله بدأنا نبيع في يوم واحد بس. كل حاجة جاهزة من أول يوم، والدعم بيرد على طول.',
    rating: 5,
  },
  {
    name: 'سارة الحسيني',
    role: 'متجر إكسسوارات · الإسكندرية',
    initial: 'س',
    tone: 'bg-accent-peach',
    metric: '٩٠٠+ زبون',
    quote: 'أسهل حاجة استخدمناها لإدارة الطلبات. كل حاجة منظمة وفي إيدك على طول.',
    rating: 5,
  },
  {
    name: 'أحمد طلعت',
    role: 'متجر مفروشات · المنصورة',
    initial: 'أ',
    tone: 'bg-accent-amber',
    metric: 'توصيل ٢٤ ساعة',
    quote: 'ربط الشحن مع المتجر وفّرلنا وقت كتير جداً. الطلب بيتشحن لوحده من غير ما أعمل حاجة.',
    rating: 5,
  },
  {
    name: 'ياسمين عادل',
    role: 'متجر عطور · الجيزة',
    initial: 'ي',
    tone: 'bg-accent-warm',
    metric: '+٦٠٪ نمو',
    quote: 'التقارير خلّتني أفهم زبايني صح. بقيت أقرر إيه المنتجات الجاية وأنا متأكدة.',
    rating: 5,
  },
  {
    name: 'خالد سعيد',
    role: 'متجر إلكترونيات · أسيوط',
    initial: 'خ',
    tone: 'bg-accent-peach',
    metric: '+١٫٢K طلب',
    quote: 'الكوبونات والخصومات سهّلت عليّ الموضوع خالص. مش محتاج فريق تسويق ولا حاجة.',
    rating: 5,
  },
  {
    name: 'منى زكريا',
    role: 'متجر أطفال · طنطا',
    initial: 'م',
    tone: 'bg-accent-amber',
    metric: '+٥٠٠ زبون',
    quote: 'VPal بيوفّرلي ساعات شغل كل يوم. بيضيف المنتجات ويحدّث المخزون بدالي وأنا بشرب قهوتي.',
    rating: 5,
  },
  {
    name: 'طارق فؤاد',
    role: 'متجر أجهزة · العاشر من رمضان',
    initial: 'ط',
    tone: 'bg-accent-warm',
    metric: '+٢x مبيعات',
    quote: 'بدأت من غير ما أكون عارف حاجة في التقنية. خلال أسبوع كنت بستلم أول ١٠٠ طلب.',
    rating: 5,
  },
  {
    name: 'دينا حمدي',
    role: 'براند مكياج · مدينة نصر',
    initial: 'د',
    tone: 'bg-accent-peach',
    metric: '٤٫٩ تقييم',
    quote: 'التصاميم جامدة جداً، والزبايين حسّوا الفرق من أول يوم. حاجة بصراحة بتفرّق.',
    rating: 5,
  },
];

const reviewsRowB: Review[] = [
  {
    name: 'نور إبراهيم',
    role: 'ملابس رياضية · الشيخ زايد',
    initial: 'ن',
    tone: 'bg-accent-warm',
    metric: '٣x نمو',
    quote: 'المبيعات اتضاعفت من غير ما أزوّد في الإعلانات. الموقع نفسه بقى بيبيع لوحده.',
    rating: 5,
  },
  {
    name: 'كريم منير',
    role: 'متجر ساعات · مصر الجديدة',
    initial: 'ك',
    tone: 'bg-accent-peach',
    metric: '+٢٨٠ طلب/شهر',
    quote: 'التصاميم نضيفة وشيك جداً. الزبايين حسّوا الفرق من أول يوم وعمري ما سمعت شكوى.',
    rating: 5,
  },
  {
    name: 'فاطمة مصطفى',
    role: 'متجر منزلي · المعادي',
    initial: 'ف',
    tone: 'bg-accent-amber',
    metric: 'بدأت من البيت',
    quote: 'كنت خايفة من التقنية بصراحة، بس فونديرا خلتني أبدأ تجارتي من بيتي من غير ما أحتاج حد.',
    rating: 5,
  },
  {
    name: 'مصطفى رضا',
    role: 'براند هدايا · الزقازيق',
    initial: 'ر',
    tone: 'bg-accent-warm',
    metric: '+٤٠٠ زبون',
    quote: 'واتساب التجارة غيّرلي شغلي خالص. بستقبل الطلبات وأنا ماشي في الشارع، حاجة جنان.',
    rating: 5,
  },
  {
    name: 'هدير علي',
    role: 'متجر ميكب · التجمع الخامس',
    initial: 'ه',
    tone: 'bg-accent-peach',
    metric: '٤٫٩ تقييم',
    quote: 'متجري شغّال على الموبايل بنفس جودة الكمبيوتر. الزبايين مبسوطين والتجربة سلسة.',
    rating: 5,
  },
  {
    name: 'عمر الشريف',
    role: 'متجر أحذية · بورسعيد',
    initial: 'ع',
    tone: 'bg-accent-amber',
    metric: '+٧٠٠ طلب',
    quote: 'VPal بيخلصّلي المهام الصغيرة كلها. حاسس إن عندي مساعد شخصي بيشتغل ٢٤ ساعة.',
    rating: 5,
  },
  {
    name: 'إيمان صالح',
    role: 'مفروشات أطفال · الإسماعيلية',
    initial: 'إ',
    tone: 'bg-accent-warm',
    metric: '+٣٠٠ زبون شهري',
    quote: 'بدير المتجر من الموبايل وأنا في أي مكان. وفّر عليّ وقت كتير ومجهود أكتر.',
    rating: 5,
  },
  {
    name: 'حسام عاطف',
    role: 'متجر مكملات · ٦ أكتوبر',
    initial: 'ح',
    tone: 'bg-accent-peach',
    metric: '+٩٠٪ معدل تحويل',
    quote: 'صفحات المنتج اللي فونديرا بتعملها بتبيع لوحدها بجد. التصميم لوحده عمل الشغل.',
    rating: 5,
  },
];

export function MegaReviews() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('reviews', locale);

  return (
    <section className="px-0 sm:px-2 py-20 sm:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <Reveal variant="fade" className="text-[11px] uppercase tracking-[0.18em] font-medium text-foreground-subtle mb-3">
            {t.section}
          </Reveal>
          <Reveal as="h2" variant="rise" delay={0.1} className="editorial text-[28px] sm:text-[40px] lg:text-[48px] font-bold tracking-[-0.025em] leading-tight">
            {t.heading}
          </Reveal>
        </div>
      </div>

      {/* Marquee rows */}
      <div className="space-y-4">
        <Marquee items={reviewsRowA} direction="rtl" duration={60} />
        <Marquee items={reviewsRowB} direction="ltr" duration={72} />
      </div>
    </section>
  );
}

function Marquee({
  items,
  direction = 'rtl',
  duration = 60,
}: {
  items: Review[];
  direction?: 'rtl' | 'ltr';
  duration?: number;
}) {
  const trackClass = direction === 'rtl' ? 'marquee-track-rtl' : 'marquee-track-ltr';
  const doubled = [...items, ...items];

  return (
    <div
      dir="ltr"
      className="group relative w-full overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0, black 4%, black 96%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0, black 4%, black 96%, transparent 100%)',
      }}
    >
      <div
        className={`flex w-max ${trackClass}`}
        style={{ ['--marquee-duration' as string]: `${duration}s` }}
      >
        {doubled.map((r, i) => (
          <div
            key={i}
            dir="rtl"
            className="mr-3 shrink-0"
            aria-hidden={i >= items.length || undefined}
          >
            <ReviewCard {...r} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewCard({ name, role, initial, tone, metric, quote, rating }: Review) {
  return (
    <div className="w-[300px] sm:w-[340px] shrink-0 p-6 rounded-[22px] bg-white/85 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] flex flex-col hover:bg-white hover:scale-[1.01] transition-all duration-500">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: rating }).map((_, idx) => (
          <Star key={idx} className="h-3.5 w-3.5 fill-warning text-warning" />
        ))}
      </div>

      <p className="text-[14.5px] leading-relaxed text-foreground flex-1 mb-5">
        &ldquo;{quote}&rdquo;
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-black/[0.05]">
        <div
          className={`h-10 w-10 rounded-full grid place-items-center text-[14px] font-bold text-foreground border border-black/[0.04] ${tone}`}
        >
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-foreground truncate">{name}</p>
          <p className="text-[11px] text-foreground-muted truncate">{role}</p>
        </div>
        <span className="text-[10.5px] font-medium text-success bg-success-soft/60 px-2 py-1 rounded-full whitespace-nowrap">
          {metric}
        </span>
      </div>
    </div>
  );
}
