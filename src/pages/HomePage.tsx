import { ArrowRight, Check, Layers, MonitorSmartphone, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { isValidHttpUrl, type StudioConfig } from '../config/portfolioConfig';
import {
  PROJECTS,
  SERVICES,
  WHY_CHOOSE_MY_WORK,
  type PageId,
} from '../data/portfolioData';
import { HeroSlider } from '../components/HeroSlider';
import { PortraitFrame } from '../components/PortraitFrame';

interface HomePageProps {
  onNavigate: (page: PageId, preselectedWebsiteType?: string) => void;
  portraitUrl: string | null;
  onPortraitChange: (dataUrl: string | null) => void;
  studioConfig: StudioConfig;
}

export function HomePage({
  onNavigate,
  portraitUrl,
  onPortraitChange,
  studioConfig,
}: HomePageProps) {
  return (
    <div>
      {/* 1. HERO SECTION (Deep Midnight Navy) */}
      <section className="bg-pattern-navy relative overflow-hidden border-b border-[#C9A66B]/20 text-[#FAF8F3]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Typography & Two Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A66B]">
                Maham · Web Designer &amp; Front-End Developer
              </p>

              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-[3.5rem] text-balance">
                I Don&apos;t Just Build Websites. I Build Digital Experiences That Grow Businesses.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80 sm:text-lg">
                Helping businesses stand out online with beautiful, modern, responsive and high-performing websites designed to turn visitors into customers.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-[#C9A66B] px-6 py-3.5 text-sm font-semibold text-[#101A2C] shadow-lg shadow-[#C9A66B]/15 transition-colors duration-200 hover:bg-[#FAF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg border border-[#FAF8F3]/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] backdrop-blur-sm transition-colors duration-200 hover:border-[#C9A66B] hover:bg-[#3157A4]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
                >
                  <span>Let&apos;s Build Your Website</span>
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-6 text-xs text-[#FAF8F3]/75">
                <span>Serving USA, UK, Canada &amp; Australia</span>
                <span aria-hidden="true">·</span>
                <span>Responsive Design Systems</span>
                <span aria-hidden="true">·</span>
                <span>Conversion-Focused Architecture</span>
              </div>
            </motion.div>

            {/* Right Column: Personal Photograph Space */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center lg:col-span-5"
            >
              <PortraitFrame
                portraitUrl={portraitUrl}
                onPortraitChange={onPortraitChange}
                variant="hero"
              />
            </motion.div>
          </div>

          {/* 2. AUTOMATIC HERO SHOWCASE SLIDER (5 Slides) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 lg:mt-18"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C9A66B]">
                Curated Industry Showcase
              </p>
              <p className="text-xs text-[#FAF8F3]/65">
                Automatic presentation · Hover to pause or navigate slides
              </p>
            </div>
            <HeroSlider onNavigate={(page) => onNavigate(page)} />
          </motion.div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS SECTION (Warm Ivory) */}
      <section className="bg-pattern-ivory border-b border-[#101A2C]/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
                Selected Portfolio
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl lg:text-5xl text-balance">
                Signature Website Projects Across Distinct Industries
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex w-fit items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#101A2C]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#101A2C] transition-colors hover:border-[#3157A4] hover:text-[#3157A4]"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {PROJECTS.map((project, index) => {
              const liveUrl = studioConfig.projectUrls[project.id];
              const hasLiveUrl = isValidHttpUrl(liveUrl);

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#101A2C]/12 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101A2C]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#101A2C]/70 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <p className="absolute bottom-3 left-4 text-xs font-medium tracking-wider uppercase text-[#FAF8F3]">
                      {project.indexLabel} · {project.industry}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-semibold text-[#101A2C]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#101A2C]/75">
                      {project.summary}
                    </p>

                    <div className="mt-5 border-t border-[#101A2C]/10 pt-4 text-xs text-[#101A2C]/65">
                      {project.capabilities.slice(0, 3).join(' · ')}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('portfolio')}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3157A4] transition-colors hover:text-[#101A2C]"
                      >
                        <span>Inspect Project</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {hasLiveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-[#101A2C]/70 underline decoration-[#C9A66B] underline-offset-4 hover:text-[#101A2C]"
                        >
                          Live Site
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SERVICES PREVIEW SECTION (Pure White) */}
      <section className="border-b border-[#101A2C]/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
                Capabilities &amp; Services
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl text-balance">
                Purpose-Built Websites for Ambitious Businesses
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#101A2C]/75 sm:text-base">
                Whether launching a new business website, refreshing a beauty salon presence, presenting a restaurant menu, or building a custom landing page, every build balances visual refinement with reliable usability.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#101A2C]/10 pt-6">
                <div className="flex items-start gap-3">
                  <MonitorSmartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#3157A4]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#101A2C]">
                      Responsive Across Every Screen
                    </p>
                    <p className="text-xs leading-relaxed text-[#101A2C]/70">
                      Designed for desktop monitors, laptops, tablets, and mobile phones.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#3157A4]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#101A2C]">
                      Tailored Industry Aesthetics
                    </p>
                    <p className="text-xs leading-relaxed text-[#101A2C]/70">
                      Color palettes, typography, and page structures shaped around your market.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#101A2C] px-6 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#3157A4]"
              >
                <span>Explore All 8 Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {SERVICES.slice(0, 4).map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#101A2C]/10 bg-[#FAF8F3] p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <p className="text-xs font-semibold tabular-nums text-[#C9A66B]">
                      {service.number}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#101A2C]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#101A2C]/75">
                      {service.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact', service.websiteTypeValue)}
                    className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3157A4] hover:text-[#101A2C]"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE ME SECTION (Soft Lavender) */}
      <section className="bg-pattern-lavender border-b border-[#101A2C]/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
              Working With Maham
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl text-balance">
              Why Businesses Choose My Web Design &amp; Development
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#101A2C]/75 sm:text-base">
              Every detail—from headline spacing and color harmony to mobile touch targets—is crafted so international clients feel confident presenting your brand online.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_MY_WORK.slice(0, 6).map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#101A2C]/10 bg-white/85 p-6 backdrop-blur-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#101A2C] text-[#C9A66B]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#101A2C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#101A2C]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION SECTION (Deep Midnight Navy + Champagne Gold) */}
      <section className="bg-pattern-navy py-20 text-[#FAF8F3] lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A66B]/40 bg-[#C9A66B]/10 text-[#C9A66B]">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-6 font-display text-3xl font-semibold text-[#FAF8F3] sm:text-5xl text-balance">
            Ready to Elevate Your Business Website?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80">
            Share your business goals, preferred aesthetic, and website requirements. Let&apos;s plan and build a clean, modern digital experience tailored to your clients.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#C9A66B] px-7 py-3.5 text-sm font-semibold text-[#101A2C] transition-colors hover:bg-[#FAF8F3]"
            >
              <span>Let&apos;s Build Your Website</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:border-[#C9A66B] hover:text-[#C9A66B]"
            >
              <span>Learn About My Process</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
