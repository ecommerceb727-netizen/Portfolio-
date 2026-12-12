export interface StudioConfig {
  whatsappNumber: string;
  email: string;
  fiverrUrl: string;
  facebookProfileName: string;
  facebookUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  behanceUrl: string;
  projectUrls: {
    evergreen: string;
    luxurySalon: string;
    restaurant: string;
  };
}

/**
 * Default configurable links for Maham's portfolio.
 * Leave empty until real URLs/contact details are supplied,
 * or update them directly here or via the in-app "Configure Links" drawer.
 */
export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  whatsappNumber: '',
  email: '',
  fiverrUrl: '',
  facebookProfileName: 'Anna Chris',
  facebookUrl: '',
  linkedinUrl: '',
  instagramUrl: '',
  behanceUrl: '',
  projectUrls: {
    evergreen: '',
    luxurySalon: '',
    restaurant: '',
  },
};

export const CONFIG_STORAGE_KEY = 'maham_portfolio_studio_config_v1';
export const PORTRAIT_STORAGE_KEY = 'maham_portfolio_portrait_v1';

export function loadStudioConfig(): StudioConfig {
  if (typeof window === 'undefined') return DEFAULT_STUDIO_CONFIG;
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_STUDIO_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StudioConfig>;
    return {
      ...DEFAULT_STUDIO_CONFIG,
      ...parsed,
      projectUrls: {
        ...DEFAULT_STUDIO_CONFIG.projectUrls,
        ...(parsed.projectUrls ?? {}),
      },
    };
  } catch {
    return DEFAULT_STUDIO_CONFIG;
  }
}

export function saveStudioConfig(config: StudioConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadStoredPortrait(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(PORTRAIT_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveStoredPortrait(dataUrl: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (dataUrl) {
      window.localStorage.setItem(PORTRAIT_STORAGE_KEY, dataUrl);
    } else {
      window.localStorage.removeItem(PORTRAIT_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function isValidHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function buildWhatsAppHref(rawNumber: string): string | null {
  const digits = rawNumber.replace(/[^\d]/g, '');
  if (digits.length < 7) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(
    "Hello Maham, I visited your portfolio and would like to discuss a website project."
  )}`;
}

export function buildMailtoHref(email: string): string | null {
  const trimmed = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null;
  return `mailto:${trimmed}?subject=${encodeURIComponent(
    'Website Design & Development Inquiry'
  )}`;
}

export function buildFacebookHref(facebookUrl: string, profileName: string): string {
  if (isValidHttpUrl(facebookUrl)) {
    return facebookUrl.trim();
  }
  const cleanName = profileName.trim();
  if (cleanName) {
    return `https://www.facebook.com/search/people/?q=${encodeURIComponent(cleanName)}`;
  }
  return 'https://www.facebook.com/';
}
