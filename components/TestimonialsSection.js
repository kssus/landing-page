'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const UNIT_IMAGES = [
  { src: '/img/74a_unit.jpg', alt: '74a평면도' },
  { src: '/img/74b_unit.jpg', alt: '74b평면도' },
  { src: '/img/74c_unit.jpg', alt: '74c평면도' },
  { src: '/img/84a_unit.jpg', alt: '84a평면도' },
  { src: '/img/84b_unit.jpg', alt: '84b평면도' },
  { src: '/img/84c_unit.jpg', alt: '84c평면도' },
];

const ITEM_WIDTH = 390;
const GAP = 25;
const OFFSET = ITEM_WIDTH + GAP;
const SPEED = 300;
const ITEMS_TO_CLONE = 3;

export default function TestimonialsSection() {
  const sliderWrapRef = useRef(null);
  const [slides, setSlides] = useState([]);
  const currSlideRef = useRef(ITEMS_TO_CLONE);
  const isAnimatingRef = useRef(false);
  const autoPlayRef = useRef(null);

  useEffect(() => {
    const originalSlides = UNIT_IMAGES.map((unit, index) => ({
      ...unit,
      key: `original-${index}`,
    }));

    const headClones = originalSlides
      .slice(-ITEMS_TO_CLONE)
      .map((unit, index) => ({
        ...unit,
        key: `head-clone-${index}`,
      }));

    const tailClones = originalSlides
      .slice(0, ITEMS_TO_CLONE)
      .map((unit, index) => ({
        ...unit,
        key: `tail-clone-${index}`,
      }));

    setSlides([...headClones, ...originalSlides, ...tailClones]);
  }, []);

  const updateActive = useCallback(() => {
    const sliderWrap = sliderWrapRef.current;
    if (!sliderWrap) return;

    const slideItems = sliderWrap.querySelectorAll('.slideItem');
    slideItems.forEach((item) => item.classList.remove('active'));

    const currSlide = currSlideRef.current;
    const totalCount = slideItems.length;
    const targetIdx = currSlide + 1;

    if (slideItems[targetIdx]) {
      slideItems[targetIdx].classList.add('active');

      if (currSlide === totalCount - ITEMS_TO_CLONE) {
        slideItems[ITEMS_TO_CLONE + 1]?.classList.add('active');
      }
      if (currSlide === 0) {
        slideItems[ITEMS_TO_CLONE * 2 + 1]?.classList.add('active');
      }
    }
  }, []);

  const moveSlide = useCallback(() => {
    const sliderWrap = sliderWrapRef.current;
    if (!sliderWrap || isAnimatingRef.current) return;

    isAnimatingRef.current = true;
    const originalCount = UNIT_IMAGES.length;
    const totalCount = sliderWrap.querySelectorAll('.slideItem').length;

    sliderWrap.style.transition = `${SPEED}ms`;
    sliderWrap.style.transform = `translateX(-${OFFSET * currSlideRef.current}px)`;
    updateActive();

    setTimeout(() => {
      isAnimatingRef.current = false;

      if (currSlideRef.current >= totalCount - ITEMS_TO_CLONE) {
        sliderWrap.style.transition = '0ms';
        currSlideRef.current = ITEMS_TO_CLONE;
        sliderWrap.style.transform = `translateX(-${OFFSET * currSlideRef.current}px)`;
      }

      if (currSlideRef.current <= 0) {
        sliderWrap.style.transition = '0ms';
        currSlideRef.current = originalCount;
        sliderWrap.style.transform = `translateX(-${OFFSET * currSlideRef.current}px)`;
      }

      updateActive();
    }, SPEED);
  }, [updateActive]);

  const startAutoPlay = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      if (!isAnimatingRef.current) {
        currSlideRef.current += 1;
        moveSlide();
      }
    }, 3000);
  }, [moveSlide]);

  const stopAutoPlay = useCallback(() => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      autoPlayRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;

    const sliderWrap = sliderWrapRef.current;
    if (!sliderWrap) return;

    currSlideRef.current = ITEMS_TO_CLONE;
    sliderWrap.style.transform = `translateX(-${OFFSET * currSlideRef.current}px)`;
    updateActive();
    startAutoPlay();

    return () => stopAutoPlay();
  }, [slides, updateActive, startAutoPlay, stopAutoPlay]);

  const handleNext = () => {
    if (isAnimatingRef.current) return;
    stopAutoPlay();
    currSlideRef.current += 1;
    moveSlide();
  };

  const handlePrev = () => {
    if (isAnimatingRef.current) return;
    stopAutoPlay();
    currSlideRef.current -= 1;
    moveSlide();
  };

  return (
    <section id="testimonials" className="section">
      <div
        className="section__container unit"
        onMouseEnter={stopAutoPlay}
        onMouseLeave={startAutoPlay}
      >
        <div className="unit__plan">
          <div className="slide__wrap" ref={sliderWrapRef}>
            {slides.map((slide) => (
              <Image
                key={slide.key}
                src={slide.src}
                alt={slide.alt}
                width={390}
                height={447}
                className="slideItem"
              />
            ))}
          </div>
          <div className="btn__container">
            <button
              type="button"
              className="slide__Btn preBtn"
              onClick={handlePrev}
              aria-label="이전 평면도"
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
            <button
              type="button"
              className="slide__Btn nextBtn"
              onClick={handleNext}
              aria-label="다음 평면도"
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <ul className="slide__pagination" />
          </div>
        </div>
      </div>
    </section>
  );
}
