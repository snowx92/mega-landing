'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Globe } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';

export function MegaNav() {
  const locale = useLocale() as 'ar' | 'en';
  const router = useRouter();
  const pathname = usePathname();

  const toggleLang = () => {
    const next = locale === 'ar' ? 'en' : 'ar';
    router.replace(pathname, { locale: next });
  };

  const ctaLabel = locale === 'ar' ? 'ابدأ مجاناً' : 'Start free';
  const langLabel = locale === 'ar' ? 'EN' : 'ع';

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 inset-x-4 z-50 mx-auto max-w-5xl"
    >
      <div className="flex items-center h-14 px-3 ps-4 rounded-[var(--radius-pill)] bg-white/75 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_2px_12px_rgba(0,0,0,0.03)]">
        {/* Mega × Vondera co-branding */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <div className="grid h-7 w-7 place-items-center rounded-[10px] bg-foreground text-background text-[11px] font-bold">
              <Image src="/mega-logo.png" alt="Vondera" width={14} height={14} className="object-contain" />
            </div>
            <span className="text-foreground-subtle text-[13px] font-light px-0.5">×</span>
            <div className="grid h-7 w-7 place-items-center rounded-[10px] bg-accent-warm border border-black/[0.04]">
              <Image src="/logo.png" alt="Vondera" width={14} height={14} className="object-contain" />
            </div>
          </div>
          <div className="hidden sm:flex items-baseline gap-1.5 ms-1">
            <span className="editorial text-[14px] font-semibold tracking-tight text-foreground">
              Mega
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-foreground-subtle">×</span>
            <span className="editorial text-[14px] font-semibold tracking-tight text-foreground">
              Vondera
            </span>
          </div>
        </div>

        <div className="ms-auto flex items-center gap-1.5">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            aria-label={locale === 'ar' ? 'Switch to English' : 'تغيير للعربية'}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-pill)] text-foreground-muted hover:text-foreground hover:bg-black/[0.04] transition-all duration-300"
          >
            <Globe className="h-3.5 w-3.5" />
            <span className="text-[12px] font-semibold tracking-wide">{langLabel}</span>
          </button>

          <a
            href="#start"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-[var(--radius-pill)] bg-primary text-white text-[13px] font-medium shadow-[0_1px_2px_rgba(76,42,139,0.18),inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            {ctaLabel}
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-0 ltr:rotate-180" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
