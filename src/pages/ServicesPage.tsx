import {
  ArrowRight,
  Building2,
  Check,
  Layout,
  Palette,
  RefreshCw,
  ShoppingBag,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SERVICES,
  WEBSITE_BENEFITS,
  WHY_CHOOSE_MY_WORK,
  type PageId,
  type ServiceItem,
} from '../data/portfolioData';

interface ServicesPageProps {
  onNavigate: (page: PageId, preselectedWebsiteType?: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'building':
      return <Building2 className="h-5 w-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case 'utensils':
      return <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />;
    case 'shoppingBag':
      return <ShoppingBag className="h-5 w-5" aria-hidden="true" />;
    case 'layout':
      return <Layout className="h-5 w-5" aria-hidden="true" />;
    case 'palette':
      return <Palette className="h-5 w-5" aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className="h-5 w-5" aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* 1. SERVICES HERO (Deep Midnight Navy) */}
      <section className="bg-pattern-navy border-b border-[#C9A66B]/20 py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A66B]">
              My Services · Web Design &amp; Development
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-[#FAF8F3] sm:text-5xl lg:text-6xl text-balance">
              Beautiful Websites. Meaningful Experiences. Real Business Impact.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#FAF8F3]/80 sm:text-lg">
              Every service is tailored around clarity, refined visual presentation, and responsive usability—helping international businesses present their work with confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. EIGHT PREMIUM SERVICE CARDS (Warm Ivory) */}
      <section className="bg-pattern-ivory border-b border-[#101A2C]/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
              Eight Core Offerings
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl">
              Specialized Website Solutions for Every Stage of Growth
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#101A2C]/10 bg-white p-6 shadow-sm transition-shadow duration-200 hover:border-[#3157A4]/40 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101A2C] text-[#C9A66B] transition-colors duration-200 group-hover:bg-[#3157A4] group-hover:text-white">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-[#101A2C]/45">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#101A2C]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#101A2C]/75">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-[#101A2C]/10 pt-4 text-xs text-[#101A2C]/65">
                    {service.deliverables.join(' · ')}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact', service.websiteTypeValue)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#FAF8F3] border border-[#101A2C]/15 px-4 py-2.5 text-sm font-semibold text-[#101A2C] transition-colors duration-200 group-hover:border-[#101A2C] group-hover:bg-[#101A2C] group-hover:text-[#FAF8F3]"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BENEFITS OF HAVING A PROFESSIONAL WEBSITE (Pure White) */}
      <section className="border-b border-[#101A2C]/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
                Business Value
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl text-balance">
                How a Well-Crafted Website Supports Your Business
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#101A2C]/75 sm:text-base">
                Your website is often the very first interaction an international client has with your brand. A thoughtful design helps visitors understand your services, trust your professionalism, and contact you effortlessly.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {WEBSITE_BENEFITS.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-5 rounded-2xl border border-[#101A2C]/10 bg-[#FAF8F3] p-6"
                >
                  <span className="font-display text-2xl font-semibold tabular-nums text-[#C9A66B]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#101A2C]">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#101A2C]/75">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY BUSINESSES CHOOSE MY WORK (Soft Lavender) */}
      <section className="bg-pattern-lavender py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3157A4]">
              Design Standards
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#101A2C] sm:text-4xl lg:text-5xl">
              Why Businesses Choose My Work
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_MY_WORK.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#101A2C]/10 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3157A4] text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#101A2C]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#101A2C]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#101A2C] p-8 text-[#FAF8F3] sm:flex-row sm:p-10">
            <div className="max-w-xl">
              <h3 className="font-display text-3xl font-semibold">
                Need a Custom Website Quote?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF8F3]/80">
                Tell me about your business industry, desired pages, and timeline—I will review your requirements carefully.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#C9A66B] px-6 py-3.5 text-sm font-semibold text-[#101A2C] transition-colors hover:bg-[#FAF8F3]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
