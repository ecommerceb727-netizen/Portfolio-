import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Monitor,
  Settings2,
  Smartphone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { isValidHttpUrl, type StudioConfig } from '../config/portfolioConfig';
import { PROJECTS, type PageId, type ProjectItem } from '../data/portfolioData';
import { ProjectGallerySlider } from '../components/ProjectGallerySlider';

interface PortfolioPageProps {
  onNavigate: (page: PageId, preselectedWebsiteType?: string) => void;
  studioConfig: StudioConfig;
  onOpenConfig: () => void;
}

export function PortfolioPage({
  onNavigate,
  studioConfig,
  onOpenConfig,
}: PortfolioPageProps) {
  const [viewModeById, setViewModeById] = useState<
    Record<ProjectItem['id'], 'desktop' | 'mobile'>
  >({
    evergreen: 'desktop',
    luxurySalon: 'desktop',
    restaurant: 'desktop',
  });

  const toggleViewMode = (id: ProjectItem['id'], mode: 'desktop' | 'mobile') => {
    setViewModeById((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <div>
      {/* 1. PORTFOLIO HEADER (Deep Midnight Navy) */}
      <section className="bg-pattern-navy border-b border-[#C9A66B]/20 py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A66B]">
              My Portfolio · Case Studies
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-[#FAF8F3] sm:text-5xl lg:text-6xl text-balance">
              Crafted Websites Tailored to Distinct Industries
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#FAF8F3]/80 sm:text-lg">
              Explore my existing web design and development projects—from outdoor residential architecture and luxury beauty hospitality to fine dining experiences. Switch between desktop and mobile previews on any project below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. PROJECT GALLERY SLIDER SECTION (Warm Ivory) */}
      <section className="bg-pattern-ivory border-b border-[#101A2C]/10 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
                Project Gallery Slider
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl">
                Visual Presentation Highlights
              </h2>
            </div>
            <p className="text-xs text-[#101A2C]/65">
              Click any thumbnail or expand to inspect in full screen
            </p>
          </div>

          <ProjectGallerySlider />
        </div>
      </section>

      {/* 3. THREE EXISTING SIGNATURE PROJECTS */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {PROJECTS.map((project, index) => {
            const viewMode = viewModeById[project.id];
            const liveUrl = studioConfig.projectUrls[project.id];
            const hasLiveUrl = isValidHttpUrl(liveUrl);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
                className={`overflow-hidden rounded-3xl border border-[#101A2C]/12 shadow-xl ${project.palette.surfaceClass} ${project.palette.textClass}`}
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Interactive Responsive Mockup Stage */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold tracking-[0.18em] uppercase ${project.palette.accentClass}`}
                      >
                        {project.indexLabel} · {project.industry}
                      </span>

                      {/* Desktop / Mobile Mockup Switcher */}
                      <div
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/25 p-1"
                        role="group"
                        aria-label={`Responsive mockup view toggle for ${project.title}`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleViewMode(project.id, 'desktop')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                            viewMode === 'desktop'
                              ? 'bg-white text-[#101A2C]'
                              : 'text-white/75 hover:text-white'
                          }`}
                        >
                          <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Desktop</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleViewMode(project.id, 'mobile')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                            viewMode === 'mobile'
                              ? 'bg-white text-[#101A2C]'
                              : 'text-white/75 hover:text-white'
                          }`}
                        >
                          <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Mobile</span>
                        </button>
                      </div>
                    </div>

                    {/* Interactive Device Frame */}
                    <div className="flex flex-1 items-center justify-center">
                      {viewMode === 'desktop' ? (
                        <div className="w-full overflow-hidden rounded-2xl border border-white/20 bg-[#101A2C] shadow-2xl">
                          {/* Browser Chrome */}
                          <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-2.5">
                            <div className="flex items-center gap-1.5" aria-hidden="true">
                              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                            </div>
                            <span className="truncate px-3 text-[11px] text-white/60">
                              {hasLiveUrl
                                ? liveUrl
                                : `${project.mockupContent.brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.preview`}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-white/45">
                              1440px
                            </span>
                          </div>

                          {/* In-browser Website Mockup */}
                          <div className="relative">
                            <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-5 py-3 text-xs">
                              <span className="font-display text-sm font-semibold tracking-[0.16em] text-white">
                                {project.mockupContent.brandName}
                              </span>
                              <div className="hidden items-center gap-4 text-[11px] text-white/75 sm:flex">
                                {project.mockupContent.navItems.map((nav) => (
                                  <span key={nav}>{nav}</span>
                                ))}
                              </div>
                            </div>

                            <div className="relative aspect-[16/9] w-full overflow-hidden">
                              <img
                                src={project.image}
                                alt={project.imageAlt}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover"
                              />
                              <div
                                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                                aria-hidden="true"
                              />
                              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                                <p className="text-[11px] uppercase tracking-wider text-[#C9A66B]">
                                  {project.mockupContent.tagline}
                                </p>
                                <p className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                                  {project.mockupContent.heroHeading}
                                </p>
                                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                  {project.mockupContent.cards.map((card) => (
                                    <div
                                      key={card.title}
                                      className="rounded-lg border border-white/15 bg-black/45 px-3 py-2 backdrop-blur-sm"
                                    >
                                      <p className="text-xs font-semibold text-white">
                                        {card.title}
                                      </p>
                                      <p className="text-[11px] text-white/75">
                                        {card.detail}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Mobile Device Frame */
                        <div className="w-[270px] overflow-hidden rounded-[28px] border-4 border-white/25 bg-[#101A2C] shadow-2xl">
                          <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-2 text-[10px] text-white/70">
                            <span>{project.mockupContent.brandName}</span>
                            <span>Menu</span>
                          </div>
                          <div className="relative aspect-[4/5] w-full overflow-hidden">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                            <div
                              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                              aria-hidden="true"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-4">
                              <p className="text-[10px] uppercase tracking-wider text-[#C9A66B]">
                                {project.mockupContent.tagline}
                              </p>
                              <p className="mt-1 font-display text-lg font-semibold leading-snug text-white">
                                {project.mockupContent.heroHeading}
                              </p>
                              <span className="mt-3 inline-block rounded-md bg-[#C9A66B] px-3 py-1.5 text-[11px] font-semibold text-[#101A2C]">
                                {project.mockupContent.heroCta}
                              </span>
                            </div>
                          </div>
                          <div className="space-y-2 bg-black/35 p-3">
                            {project.mockupContent.cards.map((card) => (
                              <div
                                key={card.title}
                                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                              >
                                <p className="text-xs font-semibold text-white">
                                  {card.title}
                                </p>
                                <p className="text-[11px] text-white/70">{card.detail}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Project Description, Highlights & Real Configurable Live Link */}
                  <div
                    className={`flex flex-col justify-between border-t border-white/10 bg-black/20 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:p-10 ${
                      index % 2 === 1
                        ? 'lg:order-1 lg:border-r lg:border-white/10'
                        : 'lg:border-l lg:border-white/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className="h-4 w-4 rounded-full border border-white/30"
                          style={{ backgroundColor: project.palette.primary }}
                          title={`Primary palette ${project.palette.primary}`}
                        />
                        <span
                          className="h-4 w-4 rounded-full border border-white/30"
                          style={{ backgroundColor: project.palette.secondary }}
                          title={`Secondary palette ${project.palette.secondary}`}
                        />
                        <span
                          className="h-4 w-4 rounded-full border border-white/30"
                          style={{ backgroundColor: project.palette.accent }}
                          title={`Accent palette ${project.palette.accent}`}
                        />
                        <span className="text-xs text-white/65">Brand Color System</span>
                      </div>

                      <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                        {project.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                        {project.description}
                      </p>

                      <div className="mt-6">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C9A66B]">
                          Key Design &amp; Functional Highlights
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm text-white/85"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A66B]"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-white/15 pt-4 text-xs text-white/70">
                        <span className="font-semibold text-white/90">Features: </span>
                        {project.capabilities.join(' · ')}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6">
                      {hasLiveUrl ? (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C9A66B] px-5 py-3 text-sm font-semibold text-[#101A2C] transition-colors hover:bg-[#FAF8F3]"
                        >
                          <span>View Live Website</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <div className="space-y-2.5">
                          <button
                            type="button"
                            onClick={onOpenConfig}
                            className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#C9A66B]/60 bg-white/10 px-5 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#C9A66B] hover:text-[#101A2C]"
                          >
                            <Settings2 className="h-4 w-4" aria-hidden="true" />
                            <span>View Live Website — Add Real Project URL</span>
                          </button>
                          <p className="text-center text-xs text-white/60">
                            Live URL is configurable in Portfolio Owner Settings once provided.
                          </p>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => onNavigate('contact', project.industry)}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-white hover:text-white"
                      >
                        <span>Request a Similar Website</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
