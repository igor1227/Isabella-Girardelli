import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getWhatsAppLink } from '../data/expertData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface LightboxImage {
  url: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const current = images[activeIndex];
  const handlePrev = () => onChangeIndex((activeIndex - 1 + images.length) % images.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % images.length);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#2B2320]/95 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada de resultado"
      onClick={onClose}
    >
      {/* Top bar inside lightbox */}
      <div
        className="flex items-center justify-between text-[#EDE8E2]"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs sm:text-sm font-medium tracking-wide text-[#C8B29A] tabular-nums">
          Resultado {activeIndex + 1} de {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDE8E2]/12 text-[#EDE8E2] transition-colors hover:bg-[#EDE8E2]/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B29A]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-3 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Resultado anterior"
            className="absolute left-0 sm:left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#2B2320]/75 border border-[#C8B29A]/40 text-[#EDE8E2] transition-colors hover:bg-[#2B2320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B29A]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="max-h-full max-w-4xl w-full flex flex-col items-center justify-center px-12 sm:px-16">
          <SafeImage
            src={current.url}
            alt={current.alt}
            loading="eager"
            className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-[#C8B29A]/25"
          />
          {current.caption && (
            <p className="mt-3 text-center text-sm text-[#EDE8E2]/90 max-w-md leading-relaxed">
              {current.caption}
            </p>
          )}
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo resultado"
            className="absolute right-0 sm:right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#2B2320]/75 border border-[#C8B29A]/40 text-[#EDE8E2] transition-colors hover:bg-[#2B2320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B29A]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom CTA inside lightbox */}
      <div
        className="flex flex-col items-center gap-2 pb-1"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex max-w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#168A41] px-5 py-3 text-sm font-semibold text-white text-center leading-snug shadow-lg transition-transform duration-150 hover:bg-[#137838] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
        >
          <WhatsAppIcon className="h-4 w-4 text-white shrink-0" />
          <span>Agendar primeira consulta gratuita</span>
        </a>
        <p className="text-[11px] text-[#C8B29A]/85">
          Resultados podem variar de pessoa para pessoa.
        </p>
      </div>
    </div>
  );
}
