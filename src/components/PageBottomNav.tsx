import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Compass, RotateCcw, X } from 'lucide-react';

export interface NavLinkItem {
  slug: string;
  path: string;
  sectionId: string;
  label: string;
}

interface PageBottomNavProps {
  links: readonly NavLinkItem[];
  currentSectionId: string;
}

/**
 * Navigasi antar halaman di bagian bawah setiap menu undangan:
 * menyediakan tombol Sebelumnya, Daftar Menu cepat, dan Selanjutnya.
 */
export function PageBottomNav({ links, currentSectionId }: PageBottomNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const currentIndex = Math.max(
    0,
    links.findIndex((item) => item.sectionId === currentSectionId),
  );
  const prevItem = currentIndex > 0 ? links[currentIndex - 1] : null;
  const nextItem = currentIndex < links.length - 1 ? links[currentIndex + 1] : null;
  const firstItem = links[0];

  return (
    <nav
      aria-label="Navigasi Halaman Undangan"
      className="section-px relative z-20 mx-auto w-full max-w-3xl pt-4 pb-[max(5.75rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:pt-6 sm:pb-24"
    >
      {/* Panel pilihan semua menu jika tombol Menu dibuka */}
      {menuOpen && (
        <div
          className="mb-3 rounded-2xl border border-[#D4AF37]/40 bg-[#18100A]/95 p-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          role="region"
          aria-label="Daftar Semua Halaman"
        >
          <div className="mb-2 flex items-center justify-between border-b border-[#D4AF37]/20 px-1 pb-2">
            <span className="font-display text-[11px] font-semibold tracking-[0.22em] text-[#E5C366] uppercase">
              Pilih Halaman ({currentIndex + 1}/{links.length})
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup daftar halaman"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#FAF4E8]/75 transition hover:border-[#E5C366] hover:text-[#E5C366]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {links.map((item, idx) => {
              const isCurrent = item.sectionId === currentSectionId;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-center font-display text-[10.5px] font-medium tracking-[0.12em] uppercase transition ${
                    isCurrent
                      ? 'border-[#E5C366]/80 bg-gradient-to-b from-[#3A2814] to-[#26190D] text-[#F3D98B] shadow-[0_0_16px_rgba(212,175,55,0.2)]'
                      : 'border-[#D4AF37]/20 bg-[#140D08]/70 text-[#FAF4E8]/75 hover:border-[#D4AF37]/50 hover:text-[#F3D98B]'
                  }`}
                >
                  <span className="text-[9px] text-[#D4AF37]/75">{idx + 1}.</span>
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Bar tombol pindah halaman utama */}
      <div className="flex items-center justify-between gap-2 rounded-full border border-[#D4AF37]/35 bg-[#140D08]/88 p-1.5 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.88)] backdrop-blur-xl sm:gap-3 sm:p-2">
        {prevItem ? (
          <Link
            to={prevItem.path}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#1E140B]/90 px-3 py-2 font-display text-[11px] font-semibold tracking-[0.12em] text-[#FAF4E8]/85 uppercase transition hover:border-[#E5C366]/70 hover:text-[#F3D98B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:px-4"
          >
            <ChevronLeft className="h-4 w-4 shrink-0 text-[#E5C366]" aria-hidden="true" />
            <span className="truncate">{prevItem.label}</span>
          </Link>
        ) : (
          <div className="hidden flex-1 sm:block" aria-hidden="true" />
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Buka daftar menu halaman"
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#24180D]/95 px-3.5 py-2 font-display text-[10.5px] font-semibold tracking-[0.16em] text-[#E5C366] uppercase transition hover:border-[#E5C366] hover:bg-[#322112] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
        >
          <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">
            {currentIndex + 1}/{links.length}
          </span>
        </button>

        {nextItem ? (
          <Link
            to={nextItem.path}
            onClick={() => setMenuOpen(false)}
            className="relative inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-[#A87F1F] via-[#E2C062] to-[#A87F1F] px-3 py-2 font-display text-[11px] font-bold tracking-[0.12em] text-[#1A120B] uppercase shadow-[0_8px_20px_-8px_rgba(212,175,55,0.65)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:px-4"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2px] rounded-full border border-[#1A120B]/20"
            />
            <span className="relative truncate">{nextItem.label}</span>
            <ChevronRight className="relative h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            to={firstItem.path}
            onClick={() => setMenuOpen(false)}
            className="relative inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-[#A87F1F] via-[#E2C062] to-[#A87F1F] px-3 py-2 font-display text-[11px] font-bold tracking-[0.12em] text-[#1A120B] uppercase shadow-[0_8px_20px_-8px_rgba(212,175,55,0.65)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:px-4"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2px] rounded-full border border-[#1A120B]/20"
            />
            <RotateCcw className="relative h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="relative truncate">{firstItem.label}</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
