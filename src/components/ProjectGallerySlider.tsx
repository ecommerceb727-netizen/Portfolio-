import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES, PROJECTS } from '../data/portfolioData';

const GALLERY_ITEMS = [
  {
    id: 'gal-evergreen',
    title: PROJECTS[0].title,
    category: PROJECTS[0].industry,
    caption: PROJECTS[0].summary,
    image: PROJECTS[0].image,
    alt: PROJECTS[0].imageAlt,
  },
  {
    id: 'gal-salon',
    title: PROJECTS[1].title,
    category: PROJECTS[1].industry,
    caption: PROJECTS[1].summary,
    image: PROJECTS[1].image,
    alt: PROJECTS[1].imageAlt,
  },
  {
    id: 'gal-restaurant',
    title: PROJECTS[2].title,
    category: PROJECTS[2].industry,
    caption: PROJECTS[2].summary,
    image: PROJECTS[2].image,
    alt: PROJECTS[2].imageAlt,
  },
  {
    id: 'gal-ecommerce',
    title: 'Boutique E-Commerce Showcase',
    category: 'Digital Retail & Brand Storytelling',
    caption: HERO_SLIDES[4].subtitle,
    image: HERO_SLIDES[4].image,
    alt: HERO_SLIDES[4].alt,
  },
];

export function ProjectGallerySlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const total = GALLERY_ITEMS.length;

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (lightboxOpen) return;
    const id = window.setInterval(next, 5000);
    return () => window.clearInterval(id);
  }, [lightboxOpen, next]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, next, prev]);

  const current = GALLERY_ITEMS[activeIndex];

  return (
    <div>
      {/* Main Featured Gallery Slider */}
      <div className="relative overflow-hidden rounded-2xl border border-[#101A2C]/15 bg-[#101A2C] shadow-xl">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              {!failed[current.id] ? (
                <img
                  src={current.image}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailed((prevState) => ({ ...prevState, [current.id]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#101A2C] text-[#FAF8F3]">
                  <p className="font-display text-3xl">{current.title}</p>
                </div>
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#101A2C]/90 via-[#101A2C]/35 to-transparent"
                aria-hidden="true"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute right-4 top-4 z-10 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#101A2C]/75 px-3.5 py-2 text-xs font-medium text-[#FAF8F3] backdrop-blur-md transition-colors hover:border-[#C9A66B] hover:text-[#C9A66B]"
            aria-label="Open full-screen gallery view"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Expand View</span>
          </button>

          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-wider text-[#C9A66B]">
                {current.category}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#FAF8F3] sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#FAF8F3]/80">{current.caption}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#101A2C]/75 text-[#FAF8F3] transition-colors hover:border-[#C9A66B] hover:bg-[#C9A66B] hover:text-[#101A2C]"
                aria-label="Previous gallery item"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#101A2C]/75 text-[#FAF8F3] transition-colors hover:border-[#C9A66B] hover:bg-[#C9A66B] hover:text-[#101A2C]"
                aria-label="Next gallery item"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnail Selector Strip */}
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {GALLERY_ITEMS.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group overflow-hidden rounded-xl border text-left transition-all duration-200 ${
                active
                  ? 'border-[#C9A66B] ring-2 ring-[#C9A66B]/40'
                  : 'border-[#101A2C]/15 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#101A2C]">
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="bg-white p-3">
                <p className="truncate text-xs font-semibold text-[#101A2C]">
                  {item.title}
                </p>
                <p className="truncate text-[11px] text-[#101A2C]/60">{item.category}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101A2C]/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Project Gallery Lightbox"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#101A2C] text-[#FAF8F3] transition-colors hover:border-[#C9A66B] hover:text-[#C9A66B]"
            aria-label="Close gallery lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative w-full max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#101A2C]">
              <img
                src={current.image}
                alt={current.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[#FAF8F3]">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#C9A66B]">
                  {current.category}
                </p>
                <p className="font-display text-2xl font-semibold">{current.title}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FAF8F3] hover:border-[#C9A66B] hover:text-[#C9A66B]"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="px-2 text-xs tabular-nums text-[#FAF8F3]/75">
                  0{activeIndex + 1} / 0{total}
                </span>
                <button
                  type="button"
                  onClick={next}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#FAF8F3] hover:border-[#C9A66B] hover:text-[#C9A66B]"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
