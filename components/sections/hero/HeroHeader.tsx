'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SplitRollText } from '@/components/ui/SplitRollText';
import { ActionArrow } from '@/components/ui/ActionArrow';
import { Magnetic } from '@/components/motion/Magnetic';
import { HERO_COPY, type HeroDirection } from '@/data/heroExperience';
import { MacBookStage } from './MacBookStage';

const ROTATION_INTERVAL = 2500;

export function HeroHeader({ direction = 'editorial', showTable = true }: {
  direction?: HeroDirection;
  showTable?: boolean;
}) {
  const [activePhrase, setActivePhrase] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;

    const stop = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };

    const start = () => {
      stop();
      if (reducedMotion.matches || document.hidden) return;
      timer = window.setInterval(() => {
        setActivePhrase((current) => (current + 1) % HERO_COPY.rotating.length);
      }, ROTATION_INTERVAL);
    };

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const handleMotionPreference = () => {
      if (reducedMotion.matches) {
        stop();
        setActivePhrase(0);
      } else {
        start();
      }
    };

    start();
    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotion.addEventListener('change', handleMotionPreference);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotion.removeEventListener('change', handleMotionPreference);
    };
  }, []);

  return (
    <section id="hero" className={`lx-hero lx-hero--${direction}`} data-atmosphere="aurora" aria-label="Laxitech software and infrastructure engineering">
      <div className="lx-hero-container">
        <div className="lx-hero-layout">
          <div className="lx-hero-text">
            <h1 className="lx-hero-title">
              <span className="sr-only">{HERO_COPY.srText}</span>
              <span aria-hidden="true">
                <span className="lx-hero-line">{HERO_COPY.fixedLine}</span>
                <span className="lx-hero-rotator">
                  {HERO_COPY.rotating.map((phrase, index) => (
                    <span
                      key={phrase}
                      data-state={index === activePhrase ? 'active' : index < activePhrase ? 'before' : 'after'}
                    >
                      {phrase}
                    </span>
                  ))}
                </span>
              </span>
            </h1>
            <p className="lx-hero-subheading">{HERO_COPY.subheading}</p>
            <p className="lx-hero-description">{HERO_COPY.description}</p>
            <div className="lx-hero-actions">
              <Magnetic>
                <Link href={HERO_COPY.primaryHref} className="lx-primary-button"><SplitRollText text={HERO_COPY.primaryLabel} /><ActionArrow /></Link>
              </Magnetic>
              <Link href={HERO_COPY.secondaryHref} className="lx-text-link"><SplitRollText text={HERO_COPY.secondaryLabel} /></Link>
            </div>
          </div>
          <MacBookStage showTable={showTable} />
        </div>
      </div>
    </section>
  );
}
