import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Clock, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { getCountdownParts } from '../utils/weddingHelpers';
import { BatikDivider, GununganEmblem, MelatiGarland, SulurCorner } from './JavaneseOrnaments';

interface HeroCountdownSectionProps {
  guestName: string;
}

/**
 * Bagian pembuka halaman utama undangan: sapaan tamu personal, nama mempelai
 * tersusun atas-bawah di dalam bingkai gapura, ringkasan jadwal & lokasi,
 * doa bahasa Jawa, dan hitung mundur.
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

  const primaryEvent = WEDDING_CONFIG.events[0];

  const units = [
    { label: 'Hari', value: countdown.days },
    { label: 'Jam', value: countdown.hours },
    { label: 'Menit', value: countdown.minutes },
    { label: 'Detik', value: countdown.seconds },
  ];

  return (
    <section
      id="beranda"
      className="bg-kawung-pattern section-px scroll-mt-20 relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-hidden border-b border-[#D4AF37]/20 bg-[#160E08]/25 py-5 sm:py-10 lg:py-14"
    >
      {/* Cahaya hangat & sinar pendopo */}
      <div
        data-parallax="14"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.18)_0%,rgba(20,13,8,0.25)_55%,rgba(16,10,6,0.58)_100%)]"
        aria-hidden="true"
      />
      <div className="hero-rays pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Roncen melati di kedua sudut atas */}
      <MelatiGarland className="garland-sway pointer-events-none absolute -top-1 left-0 h-36 w-auto opacity-90 sm:h-52 lg:left-6 lg:h-64" />
      <MelatiGarland className="garland-sway garland-sway--alt pointer-events-none absolute -top-1 right-0 h-36 w-auto -scale-x-100 opacity-90 sm:h-52 lg:right-6 lg:h-64" />

      <div className="animate-fade-up relative z-10 mx-auto w-full max-w-3xl text-center">
        {/* Bingkai gapura melengkung dengan sulur di kedua sudut bawah */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[4.25rem] -bottom-2 rounded-tl-[50%_5.5rem] rounded-tr-[50%_5.5rem] rounded-b-[1.25rem] border border-[#D4AF37]/30 bg-[#140D08]/32 backdrop-blur-[1.5px] sm:-inset-x-4 sm:top-[5.75rem] sm:rounded-tl-[50%_8.5rem] sm:rounded-tr-[50%_8.5rem] lg:top-[6.25rem]"
        >
          <div className="absolute inset-[6px] rounded-[inherit] border border-[#D4AF37]/12" />
          <SulurCorner className="absolute -bottom-px -left-px h-12 w-12 -rotate-90 sm:h-20 sm:w-20" />
          <SulurCorner className="absolute -right-px -bottom-px h-12 w-12 rotate-180 sm:h-20 sm:w-20" />
        </div>

        {/* Sapaan Personal Tamu */}
        <div className="mb-3.5 flex items-center justify-center gap-2.5 sm:mb-5 sm:gap-3">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-r from-transparent to-[#D4AF37]/60 sm:w-12"
          />
          <p className="inline-flex max-w-[82%] items-baseline gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#1E140C]/80 px-3.5 py-1.5 text-[11px] tracking-[0.12em] text-[#FAF4E8]/70 uppercase backdrop-blur-sm sm:px-4 sm:text-xs">
            <span className="shrink-0">Sugeng Rawuh,</span>
            <strong className="min-w-0 truncate font-serif text-[15px] font-semibold tracking-normal text-[#F3D98B] normal-case italic sm:text-base">
              {guestName}
            </strong>
          </p>
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-l from-transparent to-[#D4AF37]/60 sm:w-12"
          />
        </div>

        <GununganEmblem className="relative z-[1] mx-auto mb-2 h-12 w-9 drop-shadow-[0_0_18px_rgba(212,175,55,0.35)] sm:mb-3.5 sm:h-20 sm:w-14 lg:h-24 lg:w-18" />

        <p className="text-[10.5px] font-semibold tracking-[0.32em] text-[#E5C366] uppercase sm:text-xs sm:tracking-[0.4em]">
          {WEDDING_CONFIG.openingLabel}
        </p>

        {/* Nama Mempelai Atas-Bawah dengan "&" di Tengah */}
        <h1 className="mt-2.5 flex flex-col items-center font-semibold sm:mt-4">
          <span className="text-foil-shimmer block text-[clamp(2rem,9vw,3.9rem)] leading-[1.06] tracking-[0.06em]">
            {WEDDING_CONFIG.couple.groom.shortName}
          </span>
          <span className="my-0.5 flex items-center justify-center gap-3 sm:gap-5">
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/70 sm:w-16"
            />
            <span className="font-script text-[clamp(2rem,8vw,3.4rem)] leading-[0.95] font-normal text-[#E5C366]">
              &amp;
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/70 sm:w-16"
            />
          </span>
          <span className="text-foil-shimmer block text-[clamp(2rem,9vw,3.9rem)] leading-[1.06] tracking-[0.06em]">
            {WEDDING_CONFIG.couple.bride.shortName}
          </span>
        </h1>

        {/* Ringkasan Informasi Penting: Tanggal, Jam, & Lokasi (pita bergaris emas) */}
        <div className="relative mx-auto mt-3.5 w-[calc(100%-1.5rem)] max-w-sm border-y border-[#D4AF37]/35 bg-gradient-to-r from-transparent via-[#24180E]/85 to-transparent px-3 py-2.5 sm:mt-5 sm:max-w-md sm:py-3.5">
          <span
            aria-hidden="true"
            className="absolute -top-[4.5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-[#D4AF37]/70 bg-[#1A120B]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-[4.5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-[#D4AF37]/70 bg-[#1A120B]"
          />
          <p className="font-serif text-[1.2rem] leading-tight font-semibold tracking-wide text-[#F3D98B] italic sm:text-[1.35rem]">
            {primaryEvent?.dateText ?? WEDDING_CONFIG.displayDate}
          </p>
          {primaryEvent?.timeText && (
            <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-[11px] tracking-[0.14em] text-[#FAF4E8]/80 uppercase sm:text-xs">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <span>{primaryEvent.timeText}</span>
            </p>
          )}
          {primaryEvent && (
            <div>
              <Link
                to="/undangan/akad-nikah"
                className="mt-1.5 inline-flex max-w-full items-center justify-center gap-1.5 text-xs text-[#FAF4E8]/75 underline decoration-[#D4AF37]/40 decoration-dotted underline-offset-4 transition hover:text-[#F3D98B] sm:text-sm"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E5C366]" aria-hidden="true" />
                <span className="truncate">
                  {primaryEvent.venueName}, {primaryEvent.address}
                </span>
              </Link>
            </div>
          )}
        </div>

        <BatikDivider className="my-2 sm:my-4" />

        <blockquote className="mx-auto max-w-xl px-3">
          <p className="font-serif text-[16px] leading-relaxed text-balance text-[#F3D98B]/95 italic sm:text-xl">
            &ldquo;{WEDDING_CONFIG.quote.javanese}&rdquo;
          </p>
        </blockquote>

        {/* Countdown Timer: jendela gapura mini (langsung tampil tanpa menunggu scroll) */}
        <div className="mt-4 sm:mt-6">
          <p className="mb-2.5 flex items-center justify-center gap-2 text-[10.5px] font-semibold tracking-[0.28em] text-[#D4AF37] uppercase sm:mb-3.5 sm:text-xs sm:tracking-[0.3em]">
            <span aria-hidden="true" className="h-px w-5 bg-[#D4AF37]/50" />
            {countdown.isFinished ? 'Hari Bahagia Telah Tiba' : 'Menuju Hari Bahagia'}
            <span aria-hidden="true" className="h-px w-5 bg-[#D4AF37]/50" />
          </p>
          <div
            data-reveal="hero-stagger"
            className="mx-auto grid w-[calc(100%-1.5rem)] max-w-sm grid-cols-4 gap-2 sm:w-full sm:max-w-md sm:gap-3.5"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                data-reveal-item
                className="relative rounded-t-full rounded-b-lg border border-[#D4AF37]/40 bg-gradient-to-b from-[#2C1E11] to-[#160E08] px-1 pt-4 pb-2 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(243,217,139,0.12)] sm:pt-6 sm:pb-3"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-[#D4AF37]/80 sm:top-2.5 sm:h-1.5 sm:w-1.5"
                />
                <div className="text-foil font-display text-[clamp(1.25rem,5vw,2.25rem)] leading-tight font-semibold tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="mt-0.5 text-[9.5px] font-medium tracking-[0.14em] text-[#FAF4E8]/60 uppercase sm:text-[11px] sm:tracking-[0.22em]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Link
          to="/undangan/pernikahan"
          aria-label="Gulir ke profil mempelai"
          className="group mt-5 inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C366] sm:mt-7"
        >
          <span className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#D4AF37]/45 bg-[#1A120B]/60 text-[#D4AF37] transition group-hover:border-[#E5C366] group-hover:bg-[#D4AF37]/10">
            <ChevronDown className="h-4 w-4 -rotate-45 animate-bounce" />
          </span>
        </Link>
      </div>
    </section>
  );
}
