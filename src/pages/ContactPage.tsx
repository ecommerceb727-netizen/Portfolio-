import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  Settings2,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  buildFacebookHref,
  buildMailtoHref,
  buildWhatsAppHref,
  isValidHttpUrl,
  type StudioConfig,
} from '../config/portfolioConfig';
import { SERVICES } from '../data/portfolioData';

interface ContactPageProps {
  preselectedWebsiteType?: string;
  studioConfig: StudioConfig;
  onOpenConfig: () => void;
}

const WEBSITE_TYPE_OPTIONS = [
  ...SERVICES.map((s) => s.websiteTypeValue),
  'Custom / Other Website Project',
];

export function ContactPage({
  preselectedWebsiteType,
  studioConfig,
  onOpenConfig,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [websiteType, setWebsiteType] = useState(
    preselectedWebsiteType || WEBSITE_TYPE_OPTIONS[0]
  );
  const [message, setMessage] = useState('');

  const [backendStatus, setBackendStatus] = useState<{
    checked: boolean;
    configured: boolean;
    provider: string | null;
  }>({ checked: false, configured: false, provider: null });

  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'idle' | 'success' | 'error' | 'setup_required';
    text: string;
  }>({ type: 'idle', text: '' });

  useEffect(() => {
    if (preselectedWebsiteType) {
      setWebsiteType(preselectedWebsiteType);
    }
  }, [preselectedWebsiteType]);

  useEffect(() => {
    let active = true;
    fetch('/api/contact/status')
      .then((res) => res.json())
      .then((data: { configured?: boolean; provider?: string | null }) => {
        if (!active) return;
        setBackendStatus({
          checked: true,
          configured: Boolean(data.configured),
          provider: data.provider ?? null,
        });
      })
      .catch(() => {
        if (!active) return;
        setBackendStatus({ checked: true, configured: false, provider: null });
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState({ type: 'idle', text: '' });

    if (name.trim().length < 2) {
      setSubmitState({
        type: 'error',
        text: 'Please enter your full name (at least 2 characters).',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubmitState({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    if (message.trim().length < 10) {
      setSubmitState({
        type: 'error',
        text: 'Please share a brief overview of your project (at least 10 characters).',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          businessName: businessName.trim(),
          websiteType,
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        setupRequired?: boolean;
        message?: string;
      };

      if (response.ok && data.ok) {
        setSubmitState({
          type: 'success',
          text:
            data.message ||
            'Thank you. Your project inquiry has been delivered to Maham.',
        });
        setName('');
        setEmail('');
        setBusinessName('');
        setMessage('');
      } else if (data.setupRequired) {
        setSubmitState({
          type: 'setup_required',
          text:
            data.message ||
            'Email delivery is not configured on the backend yet.',
        });
      } else {
        setSubmitState({
          type: 'error',
          text:
            data.message ||
            'Unable to send your message right now. Please try again or use a direct contact channel.',
        });
      }
    } catch {
      setSubmitState({
        type: 'error',
        text: 'Could not reach the server. Please check your connection or use a direct channel below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildWhatsAppHref(studioConfig.whatsappNumber);
  const mailtoHref = buildMailtoHref(studioConfig.email);
  const facebookProfileName = studioConfig.facebookProfileName.trim() || 'Anna Chris';
  const hasDirectFacebookUrl = isValidHttpUrl(studioConfig.facebookUrl);
  const facebookHref = buildFacebookHref(studioConfig.facebookUrl, facebookProfileName);
  const hasFiverr = isValidHttpUrl(studioConfig.fiverrUrl);
  const hasLinkedin = isValidHttpUrl(studioConfig.linkedinUrl);
  const hasInstagram = isValidHttpUrl(studioConfig.instagramUrl);
  const hasBehance = isValidHttpUrl(studioConfig.behanceUrl);

  return (
    <div className="bg-gradient-to-br from-[#101A2C] via-[#172848] to-[#3157A4] text-[#FAF8F3]">
      {/* 1. CONTACT HEADER & FORM GRID */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A66B]">
              Contact Me · Project Inquiries
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-[#FAF8F3] sm:text-5xl lg:text-6xl text-balance">
              Let&apos;s Create Something Extraordinary Together.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#FAF8F3]/85 sm:text-lg">
              Have a business idea or need a professional website? Let&apos;s discuss your project and turn your vision into a beautiful digital experience.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            {/* Contact Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="rounded-3xl border border-white/15 bg-[#FAF8F3] p-6 text-[#101A2C] shadow-2xl sm:p-10 lg:col-span-7"
            >
              <div className="border-b border-[#101A2C]/10 pb-5">
                <h2 className="font-display text-3xl font-semibold text-[#101A2C]">
                  Send a Project Inquiry
                </h2>
                <p className="mt-1.5 text-sm text-[#101A2C]/70">
                  Share your business details and website goals below.
                </p>
              </div>

              {/* Honest Backend Delivery Setup Notice when unconfigured */}
              {backendStatus.checked && !backendStatus.configured && (
                <div
                  className="mt-6 rounded-xl border border-amber-700/25 bg-amber-50 p-4 text-sm text-amber-950"
                  role="status"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Backend Email Delivery Setup Required
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-amber-900/90">
                        To deliver form submissions directly to your inbox, configure{' '}
                        <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                          RESEND_API_KEY
                        </code>{' '}
                        and{' '}
                        <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                          CONTACT_TO_EMAIL
                        </code>{' '}
                        (or{' '}
                        <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                          CONTACT_WEBHOOK_URL
                        </code>
                        ) in environment secrets. Until then, visitors can also reach you via the direct channels alongside this form.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
                    >
                      Your Name <span className="text-[#3157A4]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Smith"
                      className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-4 py-3 text-sm text-[#101A2C] placeholder:text-[#101A2C]/40 focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
                    >
                      Email Address <span className="text-[#3157A4]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-4 py-3 text-sm text-[#101A2C] placeholder:text-[#101A2C]/40 focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
                    >
                      Business Name
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Company or Studio Name"
                      className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-4 py-3 text-sm text-[#101A2C] placeholder:text-[#101A2C]/40 focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
                    >
                      Website Type <span className="text-[#3157A4]">*</span>
                    </label>
                    <select
                      id="contact-type"
                      value={websiteType}
                      onChange={(e) => setWebsiteType(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-4 py-3 text-sm text-[#101A2C] focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
                    >
                      {WEBSITE_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101A2C]/80"
                  >
                    Project Details <span className="text-[#3157A4]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your business, pages needed, preferred design style, or timeline..."
                    className="mt-1.5 w-full rounded-lg border border-[#101A2C]/20 bg-white px-4 py-3 text-sm text-[#101A2C] placeholder:text-[#101A2C]/40 focus:border-[#3157A4] focus:outline-none focus:ring-2 focus:ring-[#3157A4]/20"
                  />
                </div>

                {submitState.type !== 'idle' && (
                  <div
                    role="alert"
                    className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      submitState.type === 'success'
                        ? 'border-emerald-700/25 bg-emerald-50 text-emerald-950'
                        : submitState.type === 'setup_required'
                        ? 'border-amber-700/25 bg-amber-50 text-amber-950'
                        : 'border-red-700/25 bg-red-50 text-red-950'
                    }`}
                  >
                    {submitState.type === 'success' ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          submitState.type === 'setup_required'
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <p>{submitState.text}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#101A2C] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#3157A4] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Direct Contact Channels & Socials */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="flex flex-col justify-between gap-6 lg:col-span-5"
            >
              <div className="rounded-3xl border border-white/15 bg-[#101A2C]/65 p-7 backdrop-blur-md sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A66B]">
                      Direct Contact Channels
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#FAF8F3]">
                      Connect Directly
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenConfig}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#C9A66B] transition-colors hover:bg-[#C9A66B] hover:text-[#101A2C]"
                  >
                    <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit Links</span>
                  </button>
                </div>

                <div className="mt-6 space-y-3.5">
                  {/* WhatsApp Contact Button */}
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#C9A66B]/40 bg-[#C9A66B] px-5 py-4 text-[#101A2C] transition-colors hover:bg-[#FAF8F3]"
                    >
                      <div className="flex items-center gap-3">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold">Chat on WhatsApp</p>
                          <p className="text-xs opacity-80">
                            {studioConfig.whatsappNumber}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenConfig}
                      className="flex w-full items-center justify-between rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-left text-[#FAF8F3] transition-colors hover:border-[#C9A66B]"
                    >
                      <div className="flex items-center gap-3">
                        <MessageCircle className="h-5 w-5 text-[#C9A66B]" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold">WhatsApp Contact</p>
                          <p className="text-xs text-[#FAF8F3]/65">
                            Pending setup — click to add WhatsApp number
                          </p>
                        </div>
                      </div>
                      <Settings2 className="h-4 w-4 text-[#C9A66B]" aria-hidden="true" />
                    </button>
                  )}

                  {/* Email Contact Button */}
                  {mailtoHref ? (
                    <a
                      href={mailtoHref}
                      className="flex items-center justify-between rounded-xl border border-white/25 bg-white/10 px-5 py-4 text-[#FAF8F3] transition-colors hover:border-[#C9A66B] hover:bg-white/15"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Mail className="h-5 w-5 shrink-0 text-[#C9A66B]" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold">Send Direct Email</p>
                          <p className="truncate text-xs text-[#FAF8F3]/75">
                            {studioConfig.email}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenConfig}
                      className="flex w-full items-center justify-between rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-left text-[#FAF8F3] transition-colors hover:border-[#C9A66B]"
                    >
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-[#C9A66B]" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold">Email Contact</p>
                          <p className="text-xs text-[#FAF8F3]/65">
                            Pending setup — click to add business email
                          </p>
                        </div>
                      </div>
                      <Settings2 className="h-4 w-4 text-[#C9A66B]" aria-hidden="true" />
                    </button>
                  )}

                  {/* Fiverr Profile Button */}
                  {hasFiverr ? (
                    <a
                      href={studioConfig.fiverrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-white/25 bg-white/10 px-5 py-4 text-[#FAF8F3] transition-colors hover:border-[#C9A66B] hover:bg-white/15"
                    >
                      <div className="flex items-center gap-3">
                        <ExternalLink className="h-5 w-5 text-[#C9A66B]" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold">Hire via Fiverr Profile</p>
                          <p className="text-xs text-[#FAF8F3]/75">
                            View Fiverr profile &amp; packages
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenConfig}
                      className="flex w-full items-center justify-between rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-left text-[#FAF8F3] transition-colors hover:border-[#C9A66B]"
                    >
                      <div className="flex items-center gap-3">
                        <ExternalLink className="h-5 w-5 text-[#C9A66B]" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold">Fiverr Profile</p>
                          <p className="text-xs text-[#FAF8F3]/65">
                            Pending setup — click to add Fiverr profile URL
                          </p>
                        </div>
                      </div>
                      <Settings2 className="h-4 w-4 text-[#C9A66B]" aria-hidden="true" />
                    </button>
                  )}
                  {/* Facebook Profile Button */}
                  <a
                    href={facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/25 bg-[#3157A4]/45 px-5 py-4 text-[#FAF8F3] transition-colors hover:border-[#C9A66B] hover:bg-[#3157A4]/75"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 shrink-0 text-[#C9A66B]"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
                      </svg>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">
                          Contact on Facebook · {facebookProfileName}
                        </p>
                        <p className="truncate text-xs text-[#FAF8F3]/75">
                          {hasDirectFacebookUrl
                            ? studioConfig.facebookUrl
                            : `Open Facebook for ${facebookProfileName} (set exact link in Edit Links)`}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {/* Social Media Links */}
                <div className="mt-7 border-t border-white/15 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A66B]">
                    Social &amp; Creative Profiles
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {hasLinkedin ? (
                      <a
                        href={studioConfig.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-medium text-[#FAF8F3] hover:border-[#C9A66B] hover:text-[#C9A66B]"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenConfig}
                        className="rounded-lg border border-white/15 px-3.5 py-2 text-xs text-[#FAF8F3]/60 hover:border-[#C9A66B] hover:text-[#C9A66B]"
                      >
                        + LinkedIn
                      </button>
                    )}

                    {hasInstagram ? (
                      <a
                        href={studioConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-medium text-[#FAF8F3] hover:border-[#C9A66B] hover:text-[#C9A66B]"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenConfig}
                        className="rounded-lg border border-white/15 px-3.5 py-2 text-xs text-[#FAF8F3]/60 hover:border-[#C9A66B] hover:text-[#C9A66B]"
                      >
                        + Instagram
                      </button>
                    )}

                    {hasBehance ? (
                      <a
                        href={studioConfig.behanceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-medium text-[#FAF8F3] hover:border-[#C9A66B] hover:text-[#C9A66B]"
                      >
                        <span>Behance</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenConfig}
                        className="rounded-lg border border-white/15 px-3.5 py-2 text-xs text-[#FAF8F3]/60 hover:border-[#C9A66B] hover:text-[#C9A66B]"
                      >
                        + Behance
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Final Attractive Call-to-Action */}
              <div className="rounded-3xl border border-[#C9A66B]/35 bg-[#101A2C]/80 p-7 text-center backdrop-blur-md sm:p-8">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A66B]">
                  International Web Design
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF8F3] text-balance">
                  Your Business Deserves a Beautiful Online Presence.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FAF8F3]/75">
                  Serving businesses in the United States, United Kingdom, Canada, Australia, and worldwide.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
