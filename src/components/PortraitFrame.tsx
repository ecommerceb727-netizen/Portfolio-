import { useRef, useState } from 'react';
import { Camera, ImagePlus, RotateCcw, Upload } from 'lucide-react';
import { IMAGES } from '../data/portfolioData';

interface PortraitFrameProps {
  portraitUrl: string | null;
  onPortraitChange: (dataUrl: string | null) => void;
  variant?: 'hero' | 'about';
}

const PLACEHOLDER_SENTINEL = 'placeholder';

export function PortraitFrame({
  portraitUrl,
  onPortraitChange,
  variant = 'hero',
}: PortraitFrameProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const isPlaceholderMode = portraitUrl === PLACEHOLDER_SENTINEL;
  const isCustomUploaded =
    Boolean(portraitUrl) && portraitUrl !== PLACEHOLDER_SENTINEL;
  const displaySrc = isCustomUploaded ? portraitUrl! : IMAGES.attachedPortrait;

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setUploadError('Image is larger than 4 MB. Please select a smaller photograph.');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        onPortraitChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    processFile(file);
    event.target.value = '';
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const isHero = variant === 'hero';

  return (
    <div className="relative w-full">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload personal photograph of Maham"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative overflow-hidden rounded-2xl border transition-colors ${
          isDragging
            ? 'border-[#C9A66B] ring-2 ring-[#C9A66B]/40'
            : isHero
            ? 'border-[#C9A66B]/35 bg-[#16233B]'
            : 'border-[#101A2C]/15 bg-[#FAF8F3]'
        } aspect-[3/4] ${isHero ? 'max-h-[540px]' : ''} w-full`}
      >
        {isPlaceholderMode || imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101A2C] via-[#1B2B48] to-[#3157A4] p-8 text-center text-[#FAF8F3]">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#C9A66B]/55 bg-white/5 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A66B]/40 bg-[#101A2C]/80 text-[#C9A66B]">
                <Camera className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-medium tracking-[0.18em] uppercase text-[#C9A66B]">
                Dedicated Portrait Slot
              </p>
              <p className="mt-1.5 font-display text-2xl font-semibold">
                Add Your Personal Photograph
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#FAF8F3]/75">
                Drag and drop your photo here, or click below to upload from your device.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#C9A66B] px-4 py-2.5 text-xs font-semibold text-[#101A2C] transition-colors hover:bg-[#FAF8F3]"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upload Photograph</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setImgError(false);
                    onPortraitChange(null);
                  }}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/25 px-3.5 py-2.5 text-xs font-medium text-[#FAF8F3]/85 transition-colors hover:border-[#C9A66B] hover:text-[#C9A66B]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show Saved Portrait</span>
                </button>
              </div>

              {uploadError && (
                <p className="mt-4 rounded-md border border-red-400/30 bg-red-950/90 px-3 py-1.5 text-xs text-red-200">
                  {uploadError}
                </p>
              )}
            </div>
          </div>
        ) : (
          <>
            <img
              src={displaySrc}
              alt="Maham — Professional Web Designer & Developer"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500"
            />

            {/* Measured bottom scrim for crisp contrast */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#101A2C]/90 via-[#101A2C]/50 to-transparent"
              aria-hidden="true"
            />

            {/* Caption & Upload control */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#C9A66B]">
                    Maham · Web Designer &amp; Developer
                  </p>
                  <p className="mt-0.5 font-display text-xl font-semibold text-[#FAF8F3]">
                    Creative Vision &amp; Development
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#C9A66B]/60 bg-[#101A2C]/85 px-3.5 py-2 text-xs font-medium text-[#FAF8F3] backdrop-blur-md transition-colors duration-200 hover:bg-[#C9A66B] hover:text-[#101A2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Change Photo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onPortraitChange(PLACEHOLDER_SENTINEL)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/25 bg-[#101A2C]/75 px-3 py-2 text-xs font-medium text-[#FAF8F3]/90 backdrop-blur-md transition-colors duration-200 hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
                    title="Switch to empty upload placeholder"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Placeholder</span>
                  </button>

                  {isCustomUploaded && (
                    <button
                      type="button"
                      onClick={() => onPortraitChange(null)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/25 bg-[#101A2C]/75 px-3 py-2 text-xs font-medium text-[#FAF8F3]/90 backdrop-blur-md transition-colors duration-200 hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B]"
                      aria-label="Reset to original portrait"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {uploadError && (
                <p className="rounded-md border border-red-400/30 bg-red-950/90 px-3 py-1.5 text-xs text-red-200">
                  {uploadError}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
