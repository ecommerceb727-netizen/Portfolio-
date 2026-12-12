import { useEffect, useState } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import {
  DEFAULT_STUDIO_CONFIG,
  type StudioConfig,
} from '../config/portfolioConfig';

interface StudioConfigModalProps {
  isOpen: boolean;
  config: StudioConfig;
  onClose: () => void;
  onSave: (nextConfig: StudioConfig) => void;
}

export function StudioConfigModal({
  isOpen,
  config,
  onClose,
  onSave,
}: StudioConfigModalProps) {
  const [draft, setDraft] = useState<StudioConfig>(config);

  useEffect(() => {
    if (isOpen) {
      setDraft(config);
    }
  }, [isOpen, config]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101A2C]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-config-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C9A66B]/30 bg-[#FAF8F3] p-6 text-[#101A2C] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#101A2C]/10 pb-4">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#3157A4]">
              Portfolio Owner Settings
            </p>
            <h2
              id="studio-config-title"
              className="mt-1 font-display text-3xl font-semibold text-[#101A2C]"
            >
              Configure Real Contact &amp; Project Links
            </h2>
            <p className="mt-1 text-sm text-[#101A2C]/70">
              Add your real WhatsApp, email, Fiverr, social links, and live project URLs here. Saved locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#101A2C]/15 p-2 text-[#101A2C]/70 transition-colors hover:bg-[#101A2C] hover:text-[#FAF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3157A4]"
            aria-label="Close configuration modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cfg-whatsapp"
                className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
              >
                WhatsApp Number (with country code)
              </label>
              <input
                id="cfg-whatsapp"
                type="text"
                value={draft.whatsappNumber}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                }
                placeholder="e.g. +1 555 234 5678"
                className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2.5 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
              >
                Business Email Address
              </label>
              <input
                id="cfg-email"
                type="email"
                value={draft.email}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="e.g. hello@yourdomain.com"
                className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2.5 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-fiverr"
                className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
              >
                Fiverr Profile URL
              </label>
              <input
                id="cfg-fiverr"
                type="url"
                value={draft.fiverrUrl}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, fiverrUrl: e.target.value }))
                }
                placeholder="https://www.fiverr.com/yourprofile"
                className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2.5 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-facebook-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
              >
                Facebook Profile Name
              </label>
              <input
                id="cfg-facebook-name"
                type="text"
                value={draft.facebookProfileName}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, facebookProfileName: e.target.value }))
                }
                placeholder="Anna Chris"
                className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2.5 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-facebook-url"
                className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
              >
                Facebook Profile URL
              </label>
              <input
                id="cfg-facebook-url"
                type="url"
                value={draft.facebookUrl}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, facebookUrl: e.target.value }))
                }
                placeholder="https://www.facebook.com/your.exact.profile"
                className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2.5 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-linkedin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
              >
                LinkedIn Profile URL
              </label>
              <input
                id="cfg-linkedin"
                type="url"
                value={draft.linkedinUrl}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, linkedinUrl: e.target.value }))
                }
                placeholder="https://www.linkedin.com/in/yourprofile"
                className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2.5 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-instagram"
                className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
              >
                Instagram Profile URL
              </label>
              <input
                id="cfg-instagram"
                type="url"
                value={draft.instagramUrl}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, instagramUrl: e.target.value }))
                }
                placeholder="https://www.instagram.com/yourhandle"
                className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2.5 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-behance"
                className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
              >
                Behance / Dribbble URL
              </label>
              <input
                id="cfg-behance"
                type="url"
                value={draft.behanceUrl}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, behanceUrl: e.target.value }))
                }
                placeholder="https://www.behance.net/yourprofile"
                className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2.5 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
              />
            </div>
          </div>

          <div className="border-t border-[#101A2C]/10 pt-5">
            <h3 className="font-display text-xl font-semibold text-[#101A2C]">
              Live Project Website URLs
            </h3>
            <p className="mt-0.5 text-xs text-[#101A2C]/65">
              Once supplied, the &ldquo;View Live Website&rdquo; button for each project links directly to its live URL.
            </p>
            <div className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="cfg-evergreen"
                  className="block text-xs font-medium text-[#101A2C]/80"
                >
                  Project 01 — Evergreen Outdoor Living URL
                </label>
                <input
                  id="cfg-evergreen"
                  type="url"
                  value={draft.projectUrls.evergreen}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      projectUrls: { ...prev.projectUrls, evergreen: e.target.value },
                    }))
                  }
                  placeholder="https://evergreen-outdoor-living.example.com"
                  className="mt-1 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
                />
              </div>
              <div>
                <label
                  htmlFor="cfg-salon"
                  className="block text-xs font-medium text-[#101A2C]/80"
                >
                  Project 02 — Luxury Beauty Salon URL
                </label>
                <input
                  id="cfg-salon"
                  type="url"
                  value={draft.projectUrls.luxurySalon}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      projectUrls: { ...prev.projectUrls, luxurySalon: e.target.value },
                    }))
                  }
                  placeholder="https://luxury-beauty-salon.example.com"
                  className="mt-1 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
                />
              </div>
              <div>
                <label
                  htmlFor="cfg-restaurant"
                  className="block text-xs font-medium text-[#101A2C]/80"
                >
                  Project 03 — Restaurant Website URL
                </label>
                <input
                  id="cfg-restaurant"
                  type="url"
                  value={draft.projectUrls.restaurant}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      projectUrls: { ...prev.projectUrls, restaurant: e.target.value },
                    }))
                  }
                  placeholder="https://restaurant-showcase.example.com"
                  className="mt-1 w-full rounded-lg border border-[#101A2C]/20 bg-white px-3.5 py-2 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#101A2C]/10 pt-5">
            <button
              type="button"
              onClick={() => setDraft(DEFAULT_STUDIO_CONFIG)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#101A2C]/20 px-4 py-2 text-xs font-medium text-[#101A2C]/80 transition-colors hover:border-[#101A2C]/40 hover:text-[#101A2C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear All Fields
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium text-[#101A2C]/75 hover:text-[#101A2C]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#101A2C] px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#3157A4]"
              >
                <Save className="h-4 w-4" />
                Save Links
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
