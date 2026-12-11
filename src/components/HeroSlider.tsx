import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES, type PageId } from '../data/portfolioData';

interface HeroSliderProps {
  onNavigate: (page: PageId) => void;
}

export function HeroSlider({ onNavigate }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex((index + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      goNext();
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[#C9A66B]/30 bg-[#101A2C] shadow-2xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) > 45) {
          if (delta < 0) goNext();
          else goPrev();
        }
        touchStartX.current = null;
      }}
      aria-roledescription="carousel"
      aria-label="Featured Web Design Showcase Slider"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {!failedImages[currentSlide.id] ? (
              <img
                src={currentSlide.image}
                alt={currentSlide.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))
                }
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#101A2C] via-[#1E3156] to-[#3157A4] p-8 text-center">
                <p className="font-display text-3xl text-[#FAF8F3]">
                  {currentSlide.title}
                </p>
              </div>
            )}

            {/* Contrast Scrim */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#101A2C] via-[#101A2C]/55 to-transparent"
              aria-hidden="true"
            />
          </motion.div>
        </AnimatePresence>

        {/* Prev / Next Arrows */}
        <div className="absolute inset-x-4 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between pointer-events-none">
          <button
            type="button"
            onClick={goPrev}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#101A2C]/70 text-[#FAF8F3] backdrop-blur-md transition-colors duration-200 hover:border-[#C9A66B] hover:bg-[#C9A66B] hover:text-[#101A2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
            aria-label="Previous showcase slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#101A2C]/70 text-[#FAF8F3] backdrop-blur-md transition-colors duration-200 hover:border-[#C9A66B] hover:bg-[#C9A66B] hover:text-[#101A2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
            aria-label="Next showcase slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Slide Content Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id + '-copy'}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-wider uppercase text-[#C9A66B]">
                  {currentSlide.category}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF8F3] sm:text-3xl lg:text-4xl text-balance">
                  {currentSlide.title}
                </h3>
                <p className="mt-2 hidden text-sm leading-relaxed text-[#FAF8F3]/80 sm:block">
                  {currentSlide.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(currentSlide.targetPage)}
                className="inline-flex w-fit items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#C9A66B] px-5 py-2.5 text-sm font-semibold text-[#101A2C] transition-colors duration-200 hover:bg-[#FAF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots + Numeric Slide Counter */}
          <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] ${
                      active
                        ? 'w-8 bg-[#C9A66B]'
                        : 'w-2.5 bg-white/35 hover:bg-white/65'
                    }`}
                    aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                    aria-selected={active}
                    role="tab"
                  />
                );
              })}
            </div>

            <span className="text-xs font-medium tabular-nums text-[#FAF8F3]/75">
              0{activeIndex + 1} / 0{totalSlides}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
