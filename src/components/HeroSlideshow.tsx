'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import styles from './HeroSlideshow.module.css';

export interface HeroSlide {
  src: string;
  alt: string;
  /** Optional CSS object-position for photos whose subject sits off-center. */
  objectPosition?: string;
}

interface HeroSlideshowProps {
  slides: HeroSlide[];
  /** How long each photo stays on screen. */
  intervalMs?: number;
}

/**
 * Cross-fades the lab's event photos behind the homepage hero copy.
 * The first slide renders on the server so the hero is painted immediately.
 */
export default function HeroSlideshow({
  slides,
  intervalMs = 10000,
}: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs]);

  return (
    <div className={styles.slides}>
      {slides.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={index === 0}
          sizes="100vw"
          aria-hidden={index !== activeIndex}
          className={`${styles.slide} ${
            index === activeIndex ? styles.slideActive : ''
          }`}
          style={{ objectPosition: slide.objectPosition }}
        />
      ))}
    </div>
  );
}
