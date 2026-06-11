'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useMemo } from 'react';

const easeOut = [0.16, 1, 0.3, 1] as const;

/**
 * <Reveal> — drop-in scroll-triggered reveal wrapper.
 *
 *   <Reveal>...</Reveal>                  fade + lift
 *   <Reveal variant="rise">...</Reveal>   bigger lift + slight blur clear
 *   <Reveal variant="clip">...</Reveal>   clip-path reveal from bottom
 *   <Reveal variant="zoom">...</Reveal>   scale up + fade
 *
 *   <Reveal as="h1" splitWords>headline</Reveal>
 *     splits a string of children into words and staggers each one in.
 */
type Variant = 'fade' | 'rise' | 'clip' | 'zoom';

const variants: Record<Variant, Variants> = {
  fade: {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
  },
  rise: {
    hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: easeOut },
    },
  },
  clip: {
    hidden: {
      opacity: 0,
      y: 18,
      clipPath: 'inset(0% 0% 100% 0%)',
    },
    show: {
      opacity: 1,
      y: 0,
      clipPath: 'inset(0% 0% 0% 0%)',
      transition: { duration: 0.9, ease: easeOut },
    },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.94 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: easeOut } },
  },
};

const wordChild: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: easeOut },
  },
};

export function Reveal({
  children,
  variant = 'fade',
  delay = 0,
  className = '',
  splitWords = false,
  once = true,
  as = 'div',
}: {
  children: React.ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  splitWords?: boolean;
  once?: boolean;
  as?: 'div' | 'span' | 'h1' | 'h2' | 'h3' | 'p' | 'section';
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] as React.ComponentType<Record<string, unknown>>;

  const words = useMemo(() => {
    if (!splitWords || typeof children !== 'string') return null;
    return children.split(/(\s+)/);
  }, [splitWords, children]);

  if (reduced) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  if (words) {
    return (
      <MotionTag
        initial="hidden"
        whileInView="show"
        viewport={{ once, margin: '-80px' }}
        transition={{ staggerChildren: 0.06, delayChildren: delay }}
        className={className}
        aria-label={typeof children === 'string' ? children : undefined}
      >
        {words.map((w, i) =>
          w.match(/^\s+$/) ? (
            <span key={i}> </span>
          ) : (
            <motion.span
              key={i}
              variants={wordChild}
              className="inline-block"
              aria-hidden
            >
              {w}
            </motion.span>
          )
        )}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-80px' }}
      variants={variants[variant]}
      transition={{ delay }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
