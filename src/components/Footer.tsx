import { ArrowUpRight, Mail, MessageCircle, Settings2 } from 'lucide-react';
import {
  buildFacebookHref,
  buildMailtoHref,
  buildWhatsAppHref,
  isValidHttpUrl,
  type StudioConfig,
} from '../config/portfolioConfig';
import { type PageId } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  studioConfig: StudioConfig;
  onOpenConfig: () => void;
}

export function Footer({
  onNavigate,
  studioConfig,
  onOpenConfig,
}: FooterProps) {
  const whatsappHref = buildWhatsAppHref(studioConfig.whatsappNumber);
  const mailtoHref = buildMailtoHref(studioConfig.email);
  const facebookProfileName = studioConfig.facebookProfileName.trim() || 'Anna Chris';
  const facebookHref = buildFacebookHref(studioConfig.facebookUrl, facebookProfileName);
  const hasFiverr = isValidHttpUrl(studioConfig.fiverrUrl);
  const hasLinkedin = isValidHttpUrl(studioConfig.linkedinUrl);
  const hasInstagram = isValidHttpUrl(studioConfig.instagramUrl);
  const hasBehance = isValidHttpUrl(studioConfig.behanceUrl);

  return (
    <footer className="border-t border-[#C9A66B]/20 bg-[#101A2C] text-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo variant="dark" onClick={() => onNavigate('home')} />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#FAF8F3]/75">
              Professional Web Designer &amp; Developer creating modern, responsive, and high-performing digital experiences for businesses across the USA, UK, Canada, and Australia.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenConfig}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#C9A66B]/40 bg-white/5 px-4 py-2 text-xs font-medium text-[#C9A66B] transition-colors hover:bg-[#C9A66B] hover:text-[#101A2C]"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                Configure Real Links &amp; URLs
              </button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#C9A66B]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/80">
                {(
                  [
                    ['home', 'Home'],
                    ['about', 'About Me'],
                    ['portfolio', 'My Portfolio'],
                    ['services', 'My Services'],
                    ['contact', 'Contact Me'],
                  ] as [PageId, string][]
                ).map(([id, label]) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(id)}
                      className="transition-colors hover:text-[#C9A66B]"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#C9A66B]">
                Specialties
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/75">
                <li>Business Websites</li>
                <li>Beauty Salon &amp; Spa Sites</li>
                <li>Restaurant &amp; Cafe Sites</li>
                <li>E-commerce Storefronts</li>
                <li>Landing &amp; Portfolio Pages</li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#C9A66B]">
                Direct Channels
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#FAF8F3]/85 transition-colors hover:text-[#C9A66B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C9A66B]" aria-hidden="true" />
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenConfig}
                    className="flex items-center gap-2 text-left text-[#FAF8F3]/55 transition-colors hover:text-[#C9A66B]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Add WhatsApp Number</span>
                  </button>
                )}

                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="flex items-center gap-2 text-[#FAF8F3]/85 transition-colors hover:text-[#C9A66B]"
                  >
                    <Mail className="h-4 w-4 text-[#C9A66B]" aria-hidden="true" />
                    <span className="truncate">{studioConfig.email}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenConfig}
                    className="flex items-center gap-2 text-left text-[#FAF8F3]/55 transition-colors hover:text-[#C9A66B]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Add Business Email</span>
                  </button>
                )}

                {hasFiverr ? (
                  <a
                    href={studioConfig.fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#FAF8F3]/85 transition-colors hover:text-[#C9A66B]"
                  >
                    <span>Fiverr Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenConfig}
                    className="block text-left text-[#FAF8F3]/55 transition-colors hover:text-[#C9A66B]"
                  >
                    Add Fiverr Profile URL
                  </button>
                )}

                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#FAF8F3]/85 transition-colors hover:text-[#C9A66B]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 text-[#C9A66B]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
                  </svg>
                  <span>Facebook · {facebookProfileName}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {(hasLinkedin || hasInstagram || hasBehance) && (
                  <div className="flex flex-wrap gap-3 pt-1 text-xs text-[#FAF8F3]/75">
                    {hasLinkedin && (
                      <a
                        href={studioConfig.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#C9A66B]/50 underline-offset-4 hover:text-[#C9A66B]"
                      >
                        LinkedIn
                      </a>
                    )}
                    {hasInstagram && (
                      <a
                        href={studioConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#C9A66B]/50 underline-offset-4 hover:text-[#C9A66B]"
                      >
                        Instagram
                      </a>
                    )}
                    {hasBehance && (
                      <a
                        href={studioConfig.behanceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#C9A66B]/50 underline-offset-4 hover:text-[#C9A66B]"
                      >
                        Behance
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#FAF8F3]/60 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} MAHAM · Professional Web Designer &amp; Developer.</p>
          <p>maham web designer 24-j · Crafted for International Businesses</p>
        </div>
      </div>
    </footer>
  );
}
