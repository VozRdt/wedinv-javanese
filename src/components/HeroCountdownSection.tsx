import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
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
      className="bg-kawung-pattern section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#160E08]/25 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(4.75rem,calc(env(safe-area-inset-bottom)+4rem))] sm:pt-8 sm:pb-24"
    >
      {/* Cahaya hangat & sinar pendopo */}
      <div
        data-parallax="14"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.18)_0%,rgba(20,13,8,0.25)_55%,rgba(16,10,6,0.58)_100%)]"
        aria-hidden="true"
      />
      <div className="hero-rays pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Roncen melati di kedua sudut atas */}
      <MelatiGarland className="garland-sway pointer-events-none absolute -top-1 left-0 h-32 w-auto opacity-90 sm:h-48 lg:left-6 lg:h-60" />
      <MelatiGarland className="garland-sway garland-sway--alt pointer-events-none absolute -top-1 right-0 h-32 w-auto -scale-x-100 opacity-90 sm:h-48 lg:right-6 lg:h-60" />

      <div className="animate-fade-up relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* Sapaan Personal Tamu */}
        <div className="mb-2.5 flex items-center justify-center gap-2 sm:mb-4 sm:gap-3">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-r from-transparent to-[#D4AF37]/60 sm:w-12"
          />
          <p className="inline-flex max-w-[90%] items-baseline gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#1E140C]/88 px-3 py-1 text-[10.5px] tracking-[0.12em] text-[#FAF4E8]/70 uppercase sm:max-w-[82%] sm:px-4 sm:py-1.5 sm:text-xs">
            <span className="shrink-0">Sugeng Rawuh,</span>
            <strong className="min-w-0 truncate font-serif text-[14px] font-semibold tracking-normal text-[#F3D98B] normal-case italic sm:text-base">
              {guestName}
            </strong>
          </p>
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-l from-transparent to-[#D4AF37]/60 sm:w-12"
          />
        </div>

        {/* Bingkai gapura tengah dengan ruang kosong lega di bagian atas dan bawah */}
        <div className="relative rounded-tl-[50%_5rem] rounded-tr-[50%_5rem] rounded-b-[1.25rem] border border-[#D4AF37]/35 bg-[#140D08]/45 px-3.5 pt-8 pb-8 min-[390px]:px-4 min-[390px]:pt-9 min-[390px]:pb-10 sm:rounded-tl-[50%_8rem] sm:rounded-tr-[50%_8rem] sm:px-9 sm:pt-14 sm:pb-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-[inherit] border border-[#D4AF37]/15"
          />
          <SulurCorner className="pointer-events-none absolute -bottom-px -left-px h-11 w-11 -rotate-90 sm:h-16 sm:w-16" />
          <SulurCorner className="pointer-events-none absolute -right-px -bottom-px h-11 w-11 rotate-180 sm:h-16 sm:w-16" />

          <GununganEmblem className="relative z-[1] mx-auto mb-1.5 h-10 w-8 drop-shadow-[0_0_18px_rgba(212,175,55,0.35)] sm:mb-3 sm:h-16 sm:w-12" />

          <p className="text-[10px] font-semibold tracking-[0.3em] text-[#E5C366] uppercase sm:text-xs sm:tracking-[0.38em]">
            {WEDDING_CONFIG.openingLabel}
          </p>

          {/* Nama Mempelai Atas-Bawah dengan "&" di Tengah */}
          <h1 className="mt-1.5 flex flex-col items-center font-semibold sm:mt-3">
            <span className="text-foil-shimmer block text-[clamp(1.75rem,8vw,3.4rem)] leading-[1.05] tracking-[0.06em]">
              {WEDDING_CONFIG.couple.groom.shortName}
            </span>
            <span className="my-0.5 flex items-center justify-center gap-3 sm:gap-5">
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/70 sm:w-16"
              />
              <span className="font-script text-[clamp(1.65rem,7vw,3rem)] leading-[0.95] font-normal text-[#E5C366]">
                &amp;
              </span>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/70 sm:w-16"
              />
            </span>
            <span className="text-foil-shimmer block text-[clamp(1.75rem,8vw,3.4rem)] leading-[1.05] tracking-[0.06em]">
              {WEDDING_CONFIG.couple.bride.shortName}
            </span>
          </h1>

          {/* Ringkasan Informasi Penting: Tanggal, Jam, & Lokasi (pita bergaris emas) */}
          <div className="relative mx-auto mt-2.5 w-full max-w-sm border-y border-[#D4AF37]/35 bg-gradient-to-r from-transparent via-[#24180E]/85 to-transparent px-3 py-2 sm:mt-4 sm:max-w-md sm:py-3">
            <span
              aria-hidden="true"
              className="absolute -top-[4.5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-[#D4AF37]/70 bg-[#1A120B]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-[4.5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-[#D4AF37]/70 bg-[#1A120B]"
            />
            <p className="font-serif text-[1.1rem] leading-tight font-semibold tracking-wide text-[#F3D98B] italic sm:text-[1.3rem]">
              {primaryEvent?.dateText ?? WEDDING_CONFIG.displayDate}
            </p>
            {primaryEvent?.timeText && (
              <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-[10.5px] tracking-[0.14em] text-[#FAF4E8]/80 uppercase sm:text-xs">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>{primaryEvent.timeText}</span>
              </p>
            )}
            {primaryEvent && (
              <div>
                <Link
                  to="/undangan/akad-nikah"
                  className="mt-1 inline-flex max-w-full items-center justify-center gap-1.5 text-[11.5px] text-[#FAF4E8]/75 underline decoration-[#D4AF37]/40 decoration-dotted underline-offset-4 transition hover:text-[#F3D98B] sm:text-sm"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E5C366]" aria-hidden="true" />
                  <span className="truncate">
                    {primaryEvent.venueName}, {primaryEvent.address}
                  </span>
                </Link>
              </div>
            )}
          </div>

          <BatikDivider className="my-1.5 !py-1 sm:my-3" />

          <blockquote className="mx-auto max-w-lg px-2">
            <p className="font-serif text-[14px] leading-snug text-balance text-[#F3D98B]/95 italic sm:text-lg sm:leading-relaxed">
              &ldquo;{WEDDING_CONFIG.quote.javanese}&rdquo;
            </p>
          </blockquote>

          {/* Countdown Timer */}
          <div className="mt-3 sm:mt-5">
            <p className="mb-2 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase sm:mb-3 sm:text-xs sm:tracking-[0.3em]">
              <span aria-hidden="true" className="h-px w-5 bg-[#D4AF37]/50" />
              {countdown.isFinished ? 'Hari Bahagia Telah Tiba' : 'Menuju Hari Bahagia'}
              <span aria-hidden="true" className="h-px w-5 bg-[#D4AF37]/50" />
            </p>
            <div
              data-reveal="hero-stagger"
              className="mx-auto grid w-full max-w-sm grid-cols-4 gap-1.5 min-[390px]:gap-2 sm:max-w-md sm:gap-3"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  data-reveal-item
                  className="relative rounded-t-full rounded-b-lg border border-[#D4AF37]/40 bg-gradient-to-b from-[#2C1E11] to-[#160E08] px-1 pt-3 pb-1.5 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(243,217,139,0.12)] sm:pt-5 sm:pb-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-[#D4AF37]/80 sm:top-2 sm:h-1.5 sm:w-1.5"
                  />
                  <div className="text-foil font-display text-[clamp(1.15rem,4.5vw,2rem)] leading-tight font-semibold tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 text-[9px] font-medium tracking-[0.12em] text-[#FAF4E8]/60 uppercase sm:text-[10.5px] sm:tracking-[0.2em]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
