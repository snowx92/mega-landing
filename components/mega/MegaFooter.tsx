'use client';

import Image from 'next/image';
import { useLocale } from 'next-intl';
import { useMegaDict, type Locale } from './megaDict';

export function MegaFooter() {
  const locale = useLocale() as Locale;
  const t = useMegaDict('footer', locale);

  return (
    <footer className="px-5 sm:px-6 pb-24 sm:pb-12 pt-4">
      <div className="max-w-6xl mx-auto rounded-[24px] bg-white/72 backdrop-blur-xl border border-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <div className="grid h-7 w-7 place-items-center rounded-[10px] bg-foreground text-background text-[11px] font-bold">
              <Image src="/mega-logo.png" alt="" width={14} height={14} className="object-contain" />
              </div>
              <span className="text-foreground-subtle text-[13px] font-light">x</span>
              <div className="grid h-7 w-7 place-items-center rounded-[10px] bg-accent-warm border border-black/[0.04]">
                <Image src="/logo.png" alt="" width={14} height={14} className="object-contain" />
              </div>
            </div>
            <span className="text-[13px] font-medium text-foreground">{t.brand}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {t.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-[13px] text-foreground-muted hover:text-foreground transition-colors duration-300"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-black/[0.05] text-center sm:text-start">
          <p className="text-[11.5px] text-foreground-subtle">
            &copy; {new Date().getFullYear()} {t.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
