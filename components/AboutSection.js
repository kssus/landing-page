'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const PERSPECTIVE_IMAGES = [
  { src: '/img/housing_dev1.jpg', alt: '투시도1' },
  { src: '/img/housing_dev2.jpg', alt: '투시도2' },
  { src: '/img/housing_dev3.jpg', alt: '투시도3' },
];

export default function AboutSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PERSPECTIVE_IMAGES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about">
      {PERSPECTIVE_IMAGES.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          className={`fade__img ${index === currentIndex ? 'active' : ''}`}
          sizes="100vw"
        />
      ))}
      <span className="perspecDesc">
        퍼펙트한 생활인프라로 기대되는 미래가치,
        <br /> - 풍무 해링턴플레이스
      </span>
    </section>
  );
}
