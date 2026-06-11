import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { MegaNav } from '@/components/mega/MegaNav';
import { MegaScrollProgress } from '@/components/mega/MegaScrollProgress';
import { MegaHero } from '@/components/mega/MegaHero';
import { MegaPartnership } from '@/components/mega/MegaPartnership';
import { MegaTrust } from '@/components/mega/MegaTrust';
import { MegaShowcase } from '@/components/mega/MegaShowcase';
import { MegaFeatures } from '@/components/mega/MegaFeatures';
import { MegaHowItWorks } from '@/components/mega/MegaHowItWorks';
import { MegaReviews } from '@/components/mega/MegaReviews';
import { MegaFinalCTA } from '@/components/mega/MegaFinalCTA';
import { MegaFooter } from '@/components/mega/MegaFooter';
import { MegaMobileCTA } from '@/components/mega/MegaMobileCTA';

export const metadata: Metadata = {
  title: 'Mega × Vondera — Launch your online store in minutes',
  description:
    'Powered by Mega & Vondera, create your online store, receive orders, and manage shipping from one place. Start free now.',
};

export default async function MegaLandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isAr = locale === 'ar';

  return (
    <main
      dir={isAr ? 'rtl' : 'ltr'}
      lang={locale}
      className={`relative min-h-screen bg-background overflow-x-hidden ${isAr ? 'font-arabic' : ''}`}
    >
      <MegaScrollProgress />
      <MegaNav />
      <MegaHero />
      <MegaPartnership />
      <MegaTrust />
      <MegaShowcase />
      <MegaFeatures />
      <MegaHowItWorks />
      <MegaReviews />
      <MegaFinalCTA />
      <MegaFooter />
      <MegaMobileCTA />
    </main>
  );
}
