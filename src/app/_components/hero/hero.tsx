'use client';

import { useLanguage } from '@/app/_components/language-provider';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ease, usePageMotion } from '../motion/motion';

export default function Hero() {
  const { paused } = usePageMotion();
  const { t } = useLanguage();
  const entrance = (delay: number) => ({
    initial: paused ? (false as const) : { y: 70, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: paused ? 0 : 0.9, delay: paused ? 0 : delay, ease },
  });
  return (
    <section className="hero section-wrap" aria-labelledby="hero-title">
      <motion.div className="hero-eyebrow" {...entrance(0)}>
        <span>{t('Full-stack & mobile developer')}</span>
        <span>{t('Interfaces. Systems. Real products.')}</span>
      </motion.div>
      <h1 id="hero-title" className="hero-title">
        <span className="title-line">
          <motion.span {...entrance(0.08)}>Xushnudbek</motion.span>
        </span>
        <span className="title-line title-line-bottom">
          <motion.span className="portrait-pill" {...entrance(0.16)}>
            <Image
              src="/images/hero/xushnudbek-raimov.png"
              alt=""
              width={200}
              height={200}
              sizes="(max-width: 760px) 22vw, (max-width: 1440px) 14vw, 200px"
              quality={85}
              priority
            />
          </motion.span>
          <motion.span {...entrance(0.22)}>Raimov.</motion.span>
        </span>
      </h1>
      <motion.div className="hero-bottom" {...entrance(0.32)}>
        <p>
          {t('I build the interface, the engine,')}
          <br className="desktop-break" /> {t('and everything in between.')}
        </p>
        <div className="hero-note">
          <span>{t('Web platforms. Mobile apps. Thoughtful details.')}</span>
          <a href="#Work" className="text-link">
            {t('Explore selected work')}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
