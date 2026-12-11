import { ArrowRight, Code2, Compass, Layers, LayoutGrid, PenTool, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CORE_CAPABILITIES,
  SERVICES,
  WORKING_PROCESS,
  type PageId,
} from '../data/portfolioData';
import { PortraitFrame } from '../components/PortraitFrame';

interface AboutPageProps {
  onNavigate: (page: PageId, preselectedWebsiteType?: string) => void;
  portraitUrl: string | null;
  onPortraitChange: (dataUrl: string | null) => void;
}

const CAPABILITY_ICONS = [PenTool, Code2, Layers, Compass, LayoutGrid, Smartphone];

export function AboutPage({
  onNavigate,
  portraitUrl,
  onPortraitChange,
}: AboutPageProps) {
  return (
    <div>
      {/* 1. ABOUT HERO (Deep Midnight Navy) */}
      <section className="bg-pattern-navy border-b border-[#C9A66B]/20 py-16 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <PortraitFrame
                portraitUrl={portraitUrl}
                onPortraitChange={onPortraitChange}
                variant="about"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A66B]">
                About Me · Maham
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-[#FAF8F3] sm:text-5xl text-balance">
                Creative Vision. Smart Design. Powerful Digital Experiences.
              </h1>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#FAF8F3]/80">
                <p>
                  Hello, I&apos;m <strong className="font-semibold text-[#FAF8F3]">Maham</strong>—a Professional Web Designer &amp; Developer dedicated to crafting modern, refined, and purposeful websites for businesses that value strong visual presentation.
                </p>
                <p>
                  My passion lies in turning complex business offerings into clear, welcoming digital experiences. Whether designing for an outdoor landscaping studio, a luxury beauty salon, or a contemporary restaurant, I focus on creating websites that feel distinctive, trustworthy, and effortless to navigate.
                </p>
                <p>
                  My approach bridges creative visual direction with practical front-end engineering: balancing expressive typography, curated color palettes, responsive device layouts, and intuitive navigation so visitors immediately understand your brand and know how to connect with you.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#C9A66B] px-6 py-3 text-sm font-semibold text-[#101A2C] transition-colors hover:bg-[#FAF8F3]"
                >
                  <span>View My Portfolio</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:border-[#C9A66B] hover:text-[#C9A66B]"
                >
                  <span>Start a Conversation</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED SKILL CARDS & SERVICES SNAPSHOT (Warm Ivory) */}
      <section className="bg-pattern-ivory border-b border-[#101A2C]/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
                Skills &amp; Craft
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl text-balance">
                Combining Creativity, Functionality &amp; User-Friendly Design
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex w-fit items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#3157A4] hover:text-[#101A2C]"
            >
              <span>See All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_CAPABILITIES.map((capability, index) => {
              const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];
              return (
                <motion.div
                  key={capability.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-[#101A2C]/10 bg-white p-7 shadow-sm transition-shadow duration-200 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8E5F5] text-[#3157A4]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#101A2C]">
                    {capability.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#101A2C]/75">
                    {capability.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Focused Industry Services Strip */}
          <div className="mt-14 rounded-2xl border border-[#101A2C]/10 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#101A2C]">
                  Core Website Disciplines
                </h3>
                <p className="text-sm text-[#101A2C]/70">
                  Tailored web design &amp; development solutions available for international clients.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-lg bg-[#101A2C] px-4 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#3157A4]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onNavigate('contact', service.websiteTypeValue)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#101A2C]/10 bg-[#FAF8F3] px-4 py-3 text-left text-sm font-medium text-[#101A2C] transition-colors hover:border-[#3157A4] hover:bg-[#E8E5F5]/50"
                >
                  <span className="truncate">{service.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#3157A4]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WORKING PROCESS TIMELINE (Soft Lavender -> White Accent) */}
      <section className="bg-pattern-lavender py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
              My Working Process
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl lg:text-5xl text-balance">
              From Initial Idea to Polished Launch
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#101A2C]/75 sm:text-base">
              A clear, structured five-stage workflow keeps your project organized, transparent, and aligned with your business goals at every milestone.
            </p>
          </div>

          <div className="relative mt-14 space-y-6">
            {/* Vertical connector line on desktop */}
            <div
              className="absolute bottom-8 left-[27px] top-8 hidden w-px bg-[#3157A4]/25 sm:block"
              aria-hidden="true"
            />

            {WORKING_PROCESS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative flex flex-col gap-4 rounded-2xl border border-[#101A2C]/10 bg-white p-6 shadow-sm sm:flex-row sm:items-start sm:gap-6 sm:p-7"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#101A2C] font-display text-2xl font-semibold tabular-nums text-[#C9A66B]">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#101A2C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#101A2C]/75 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#101A2C] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#3157A4]"
            >
              <span>Discuss Your Project With Maham</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
