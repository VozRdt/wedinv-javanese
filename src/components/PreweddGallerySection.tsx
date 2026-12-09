import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { BatikDivider } from './JavaneseOrnaments';

/**
 * Galeri foto prewedding bernuansa Adat Jawa lengkap dengan modal lightbox.
 */
export function PreweddGallerySection() {
  const photos = WEDDING_CONFIG.gallery;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, photos.length]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  const goToPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length,
    );
  };

  const goToNext = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  };

  return (
    <section
      id="galeri-prewedd"
      className="scroll-mt-20 border-t border-[#D4AF37]/20 bg-[#160F09] px-4 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div data-reveal="royal-header" className="text-center">
          <p
            data-header-eyebrow
            className="text-[11px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase sm:text-xs sm:tracking-[0.3em]"
          >
            Potret Kenangan
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Gallery Foto
          </h2>
          <p
            data-header-subtitle
            className="mx-auto mt-3 max-w-xl text-sm text-[#FAF4E8]/75 sm:text-base"
          >
            Abadikan kehangatan tradisi dalam bingkai kebersamaan kami sebelum melangkah ke
            pelaminan.
          </p>
          <BatikDivider className="mt-4" />
        </div>

        <div data-reveal="gallery-grid" className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              data-reveal-item
              onClick={() => setSelectedIndex(index)}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#D4AF37]/35 bg-[#23170E] text-left shadow-lg transition hover:-translate-y-1 hover:border-[#E5C366] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#120B06] via-transparent to-transparent opacity-85" />
              <div className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#1A120B]/80 text-[#E5C366] opacity-85 transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:top-3 sm:right-3 sm:h-8 sm:w-8 sm:opacity-0">
                <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </div>
              <div className="absolute right-0 bottom-0 left-0 p-2.5 sm:p-4">
                <h3 className="text-xs font-semibold tracking-wider text-[#F3D98B] uppercase sm:text-sm">
                  {photo.title}
                </h3>
                <p className="mt-0.5 hidden min-[420px]:line-clamp-1 text-[11px] text-[#FAF4E8]/75 sm:mt-1 sm:line-clamp-2 sm:text-xs">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto prewedding: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#1A120B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              const touch = e.changedTouches[0];
              if (touch) {
                touchStartRef.current = { x: touch.clientX, y: touch.clientY };
              }
            }}
            onTouchEnd={(e) => {
              const start = touchStartRef.current;
              const touch = e.changedTouches[0];
              touchStartRef.current = null;
              if (!start || !touch) return;
              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                if (dx < 0) goToNext();
                else goToPrev();
              }
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Tutup foto"
              className="absolute top-2.5 right-2.5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#1A120B]/85 text-[#FAF4E8] transition hover:bg-[#2F1F13] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:top-3 sm:right-3"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex min-h-0 flex-1 items-center justify-center bg-[#120B06] p-2 sm:p-4">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[60dvh] w-auto max-w-full object-contain sm:max-h-[70dvh]"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-[#D4AF37]/25 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-sm font-semibold text-[#F3D98B] sm:text-base">
                    {activePhoto.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-[#D4AF37]/30 px-2 py-0.5 text-[10px] font-medium tabular-nums text-[#E5C366]/85">
                    {selectedIndex + 1} / {photos.length}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#FAF4E8]/75 sm:text-sm">{activePhoto.caption}</p>
              </div>
              <div className="flex shrink-0 items-center justify-end gap-2">
                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={goToPrev}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#E5C366] transition hover:bg-[#2E2015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={goToNext}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#E5C366] transition hover:bg-[#2E2015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
