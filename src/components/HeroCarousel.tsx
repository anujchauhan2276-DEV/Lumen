import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CategoryId, HeroSlide } from '../types/store';
import { ScrollDownHint } from './ScrollDownHint';

interface HeroCarouselProps {
  slides: HeroSlide[];
  onNavigateCategory: (category: CategoryId) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  slides,
  onNavigateCategory,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      aria-label="Featured royal collections"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-6 pb-5 sm:pb-8"
    >
      <div className="relative overflow-hidden rounded-xl bg-[#0E1A2B] border border-[#D4B06A]/50 shadow-lg">
        {/* Horizontal 9-Slide Track */}
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => {
            const isNearActive =
              idx === currentIndex ||
              idx === (currentIndex + 1) % slides.length ||
              idx === (currentIndex - 1 + slides.length) % slides.length;
            return (
              <div
                key={slide.id}
                className="w-full shrink-0 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] min-h-[215px] max-h-[540px]"
              >
                {!failedSlides[slide.id] ? (
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    loading={idx === 0 || isNearActive ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={idx === currentIndex ? 'high' : 'low'}
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#16263D] to-[#0E1A2B]" />
                )}

                {/* Measured Contrast Scrim for WCAG AA */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08101C]/92 via-[#08101C]/42 to-transparent"
                />

                {/* Subtle Royal Gold Inner Frame Line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-2 sm:inset-4 border border-[#D4B06A]/30 rounded-lg pointer-events-none"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 pb-9 sm:p-11 lg:p-14 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-6">
                  <div className="max-w-2xl min-w-0">
                    <p className="text-[11px] sm:text-sm font-medium tracking-wider text-[#E8C988] mb-0.5 sm:mb-2">
                      {slide.kicker}
                    </p>
                    <h1 className="font-display text-xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] tracking-tight text-balance">
                      {slide.title}
                    </h1>
                    <p className="mt-2 sm:mt-3 text-sm sm:text-base text-white/85 max-w-xl leading-relaxed hidden sm:block">
                      {slide.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigateCategory(slide.targetCategory)}
                    className="self-start sm:self-end inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-3 rounded-lg bg-[#FAF8F4] text-[#0E1A2B] border border-[#D4B06A] text-xs sm:text-sm font-semibold hover:bg-[#D4B06A] hover:text-[#0E1A2B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left / Right Side Controls (< 9 >) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous featured slide"
          className="absolute left-2.5 sm:left-6 top-[38%] sm:top-1/2 -translate-y-1/2 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#0E1A2B]/85 text-[#FAF8F4] border border-[#D4B06A]/70 hover:bg-[#0E1A2B] shadow-md inline-flex items-center justify-center transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next featured slide"
          className="absolute right-2.5 sm:right-6 top-[38%] sm:top-1/2 -translate-y-1/2 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#0E1A2B]/85 text-[#FAF8F4] border border-[#D4B06A]/70 hover:bg-[#0E1A2B] shadow-md inline-flex items-center justify-center transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
        </button>

        {/* Top-Right 9-Slide Progress Counter */}
        <div
          className="absolute top-3 right-3 sm:top-7 sm:right-7 flex items-center gap-1.5 bg-[#0E1A2B]/80 backdrop-blur-sm border border-[#D4B06A]/40 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full"
          role="tablist"
          aria-label="Hero slide selector"
        >
          {slides.map((slide, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View slide ${idx + 1}: ${slide.kicker}`}
                onClick={() => setCurrentIndex(idx)}
                className={`hidden sm:inline-block h-1.5 rounded-full transition-all ${
                  active
                    ? 'w-5 bg-[#D4B06A]'
                    : 'w-1.5 bg-white/45 hover:bg-white/80'
                }`}
              />
            );
          })}
          <span className="sm:ml-1.5 text-[11px] sm:text-xs font-semibold text-[#F6EBD4] tabular-nums">
            {currentIndex + 1} / {slides.length}
          </span>
        </div>

        {/* Scroll-Down Reminder Arrow when un-scrolled */}
        <ScrollDownHint targetId="lumen-landing-content" />
      </div>
    </section>
  );
};
