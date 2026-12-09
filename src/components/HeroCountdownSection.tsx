import { useEffect, useState } from 'react';
import { CalendarHeart, ChevronDown, UserCheck } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { getCountdownParts } from '../utils/weddingHelpers';
import { BatikDivider, GununganEmblem } from './JavaneseOrnaments';

interface HeroCountdownSectionProps {
  guestName: string;
}

/**
 * Bagian pembuka halaman utama undangan: sapaan tamu personal,
 * filosofi Jawa, dan hitung mundur (Countdown Timer) menuju hari pernikahan.
 */
export function HeroCountdownSection({ guestName }: HeroCountdownSectionProps) {
  const [countdown, setCountdown] = useState(() =>
    getCountdownParts(WEDDING_CONFIG.weddingDateISO),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(WEDDING_CONFIG.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Hari', value: countdown.days },
    { label: 'Jam', value: countdown.hours },
    { label: 'Menit', value: countdown.minutes },
    { label: 'Detik', value: countdown.seconds },
  ];

  return (
    <section
      id="beranda"
      className="bg-kawung-pattern scroll-mt-20 relative overflow-hidden border-b border-[#D4AF37]/25 px-4 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:py-24"
    >
      <div
        data-parallax="14"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.16)_0%,rgba(26,18,11,0.5)_55%,rgba(18,12,7,0.96)_100%)]"
        aria-hidden="true"
      />

      <div className="animate-fade-up relative z-10 mx-auto max-w-3xl text-center">
        {/* Sapaan Personal Tamu */}
        <div className="mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#23170E]/90 px-3.5 py-1.5 text-xs sm:mb-6 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
          <UserCheck className="h-4 w-4 shrink-0 text-[#E5C366]" aria-hidden="true" />
          <span className="text-[#FAF4E8]/80">Sugeng Rawuh,</span>
          <strong className="max-w-[min(210px,55vw)] truncate font-semibold text-[#F3D98B] sm:max-w-xs">
            {guestName}
          </strong>
        </div>

        <GununganEmblem className="mx-auto mb-3 h-16 w-12 sm:h-24 sm:w-18" />

        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#E5C366] uppercase sm:text-xs sm:tracking-[0.35em]">
          {WEDDING_CONFIG.openingLabel}
        </p>

        <h1 className="mt-3 bg-gradient-to-b from-[#FAF4E8] via-[#F3D98B] to-[#C59B27] bg-clip-text text-[clamp(1.95rem,6.5vw,3.75rem)] leading-tight font-semibold tracking-wide text-transparent">
          {WEDDING_CONFIG.couple.groom.shortName}
          <span className="mx-2 font-serif text-[clamp(1.45rem,4.5vw,3rem)] italic text-[#D4AF37] sm:mx-3">
            &amp;
          </span>
          {WEDDING_CONFIG.couple.bride.shortName}
        </h1>

        <div className="mt-3.5 inline-flex items-center gap-2 text-sm text-[#FAF4E8]/90 sm:mt-4 sm:text-base">
          <CalendarHeart className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
          <span className="font-serif text-base tracking-wide sm:text-lg">
            {WEDDING_CONFIG.displayDate}
          </span>
        </div>

        <BatikDivider className="my-5 sm:my-6" />

        <blockquote className="mx-auto max-w-2xl space-y-2 px-1">
          <p className="font-serif text-base italic leading-relaxed text-[#F3D98B] sm:text-xl">
            &ldquo;{WEDDING_CONFIG.quote.javanese}&rdquo;
          </p>
          <p className="text-xs leading-relaxed text-[#FAF4E8]/75 sm:text-sm">
            {WEDDING_CONFIG.quote.translation}
          </p>
        </blockquote>

        {/* Countdown Timer */}
        <div className="mt-8 sm:mt-10">
          <p className="mb-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#D4AF37] uppercase sm:mb-4 sm:text-xs sm:tracking-[0.28em]">
            {countdown.isFinished ? 'Hari Bahagia Telah Tiba' : 'Menuju Hari Bahagia'}
          </p>
          <div
            data-reveal="stagger"
            className="mx-auto grid max-w-lg grid-cols-4 gap-2 sm:gap-4"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                data-reveal-item
                className="rounded-xl border border-[#D4AF37]/35 bg-[#23170E]/90 px-1 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.4)] sm:px-3 sm:py-4"
              >
                <div className="font-display text-[clamp(1.25rem,4.5vw,2.35rem)] font-semibold tabular-nums text-[#F3D98B]">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="mt-1 text-[10px] font-medium tracking-[0.08em] text-[#FAF4E8]/65 uppercase sm:text-[11px] sm:tracking-[0.2em]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <a
          href="#mempelai"
          aria-label="Gulir ke profil mempelai"
          className="mt-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 text-[#D4AF37] transition hover:border-[#E5C366] hover:bg-[#D4AF37]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:mt-10"
        >
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
