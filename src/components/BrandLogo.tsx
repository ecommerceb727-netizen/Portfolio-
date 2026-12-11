import { motion } from 'motion/react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  onClick?: () => void;
}

export function BrandLogo({ variant = 'dark', onClick }: BrandLogoProps) {
  const textColor = variant === 'dark' ? 'text-[#FAF8F3]' : 'text-[#101A2C]';
  const borderColor = variant === 'dark' ? 'border-[#C9A66B]/60' : 'border-[#101A2C]/30';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded-sm py-1 ${textColor}`}
      aria-label="MAHAM — Return to Home"
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex h-9 w-9 items-center justify-center border ${borderColor} transition-colors duration-200 group-hover:border-[#C9A66B]`}
      >
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 text-[#C9A66B] transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 22V6L14 15.5L23 6V22"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M10 22H18"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeOpacity="0.65"
          />
        </svg>
      </motion.span>
      <motion.span
        initial={{ opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-2xl font-semibold tracking-[0.18em] uppercase transition-colors duration-200 group-hover:text-[#C9A66B]"
      >
        MAHAM
      </motion.span>
    </button>
  );
}
