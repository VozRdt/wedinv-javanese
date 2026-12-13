import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CalendarHeart, Sparkles } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import {
  BatikDivider,
  GununganEmblem,
  GununganWayang,
  KeratonCard,
  MelatiGarland,
} from './JavaneseOrnaments';

const ENTER_ANIMATION_MS = 1500;

interface CoverGateProps {
  initialGuestName?: string;
  onStartAudio?: () => void;
  onEnter: (guestName: string) => void;
}

/**
 * Halaman awal (gerbang undangan) bertema Adat Jawa:
 * Menampilkan nama kedua mempelai, tanggal pernikahan, kolom pengisian nama tamu,
 * serta tombol "Hadir" di bawahnya untuk masuk ke isi undangan.
 */
export function CoverGate({ initialGuestName = '', onStartAudio, onEnter }: CoverGateProps) {
  const [name, setName] = useState(initialGuestName);
  const [error, setError] = useState('');
  const [isEntering, setIsEntering] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isEntering) return;
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Mohon masukkan nama Anda terlebih dahulu sebelum menekan tombol Hadir.');
      inputRef.current?.focus();
      return;
    }
    setError('');
    // Mulai audio langsung dalam gestur klik agar tidak diblokir autoplay di iPhone/iOS Safari
    onStartAudio?.();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsEntering(true);
    timerRef.current = window.setTimeout(() => onEnter(trimmed), reduced ? 0 : ENTER_ANIMATION_MS);
  };

  return (
    <main className="relative z-[1] overflow-hidden">
      <div className="grain-overlay" aria-hidden="true" />
      <div className={`gate-scene bg-kawung-pattern relative${isEntering ? ' is-entering' : ''}`}>
      <div className="section-px relative flex min-h-dvh overflow-x-hidden pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:py-4">
      {/* Cahaya radial hangat & sinar pendopo di belakang Gunungan */}
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14)_0%,rgba(26,18,11,0.2)_55%,rgba(18,12,7,0.58)_100%)]"
        aria-hidden="true"
      />
      <div className="hero-rays pointer-events-none fixed inset-0" aria-hidden="true" />

      {/* Sepasang Gunungan muncul dari kiri & kanan layar, bergoyang, lalu masuk ke tengah */}
      <div className={`gunungan-slot gunungan-slot--left${isEntering ? ' is-entering' : ''}`} aria-hidden="true">
        <div className="gunungan-sway">
          <GununganWayang className="h-full w-full" />
        </div>
      </div>
      <div className={`gunungan-slot gunungan-slot--right${isEntering ? ' is-entering' : ''}`} aria-hidden="true">
        <div className="gunungan-sway">
          <GununganWayang className="h-full w-full" />
        </div>
      </div>

      {/* Lapisan blur latar belakang agar kartu undangan lebih fokus */}
      <div
        className={`gate-bg-blur pointer-events-none fixed inset-0 z-[5] transition-opacity duration-700${isEntering ? ' opacity-0' : ' opacity-100'}`}
        aria-hidden="true"
      />

      {/* Roncen melati menjuntai di kedua sudut atas layar */}
      <MelatiGarland className="garland-sway pointer-events-none fixed top-0 left-0 z-[6] h-28 w-auto min-[390px]:h-36 sm:h-52 lg:h-60" />
      <MelatiGarland className="garland-sway garland-sway--alt pointer-events-none fixed top-0 right-0 z-[6] h-28 w-auto -scale-x-100 min-[390px]:h-36 sm:h-52 lg:h-60" />

      <KeratonCard
        shape="arch"
        className={`gate-card${isEntering ? ' is-entering' : ''} animate-fade-up relative z-10 m-auto w-full max-w-[27.5rem] px-5 pt-10 pb-6 text-center min-[390px]:px-6 min-[390px]:pt-11 min-[390px]:pb-7 sm:px-9 sm:pt-[clamp(2rem,5.5dvh,4rem)] sm:pb-[clamp(1.25rem,3dvh,2.25rem)]`}
      >
        <div className="mx-auto flex flex-col items-center">
          <GununganEmblem className="animate-soft-glow mb-3 h-16 w-12 drop-shadow-[0_0_18px_rgba(212,175,55,0.35)] sm:mb-2 sm:h-[clamp(3rem,7.5dvh,5rem)] sm:w-auto" />

          <p className="flex items-center gap-2.5 text-[10.5px] font-semibold tracking-[0.32em] text-[#E5C366] uppercase sm:text-xs sm:tracking-[0.38em]">
            <span aria-hidden="true" className="h-px w-5 bg-[#D4AF37]/55 sm:w-8" />
            {WEDDING_CONFIG.openingLabel}
            <span aria-hidden="true" className="h-px w-5 bg-[#D4AF37]/55 sm:w-8" />
          </p>

          <h1 className="mt-3 flex flex-col items-center font-semibold sm:mt-2">
            <span className="text-foil-shimmer block text-[clamp(1.9rem,min(9vw,5dvh),3.1rem)] leading-[1.06] tracking-[0.06em]">
              {WEDDING_CONFIG.couple.groom.shortName}
            </span>
            <span className="block font-script text-[clamp(1.75rem,min(8vw,4.1dvh),2.7rem)] leading-[0.9] font-normal text-[#E5C366]">
              &amp;
            </span>
            <span className="text-foil-shimmer block text-[clamp(1.9rem,min(9vw,5dvh),3.1rem)] leading-[1.06] tracking-[0.06em]">
              {WEDDING_CONFIG.couple.bride.shortName}
            </span>
          </h1>

          <div className="mt-3 inline-flex max-w-full flex-wrap items-center justify-center gap-2 text-[#FAF4E8]/90 sm:mt-2.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]/70" />
            <CalendarHeart className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span className="font-serif text-[1.05rem] font-medium tracking-wide italic sm:text-lg">
              {WEDDING_CONFIG.displayDate}
            </span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]/70" />
          </div>
        </div>

        <BatikDivider className="my-3.5 !py-0.5 sm:my-[clamp(0.6rem,1.6dvh,1.25rem)]" />

        <form onSubmit={handleSubmit} className="space-y-4 text-left sm:space-y-3.5" noValidate>
          <div>
            <label
              htmlFor="guest-name-input"
              className="mb-2 block text-center font-serif text-[15px] leading-snug text-[#FAF4E8]/80 italic sm:text-base"
            >
              Kepada Yth. Bapak/Ibu/Saudara/i, silakan masukkan nama Anda:
            </label>
            <input
              ref={inputRef}
              id="guest-name-input"
              name="guestName"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Budi Santoso"
              className="min-h-[48px] w-full appearance-none rounded-none border-0 border-b border-[#D4AF37]/45 bg-transparent px-2 py-2.5 text-center font-serif text-lg text-[#FAF4E8] placeholder:text-[#FAF4E8]/30 transition focus:border-[#F3D98B] focus:shadow-[0_1px_0_0_#F3D98B] focus:outline-none"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'guest-name-error' : undefined}
            />
            {error && (
              <p
                id="guest-name-error"
                role="alert"
                className="mt-2 text-center text-xs font-medium text-[#F5A89A]"
              >
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="group relative flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#A87F1F] via-[#E2C062] to-[#A87F1F] px-6 py-3.5 font-display text-sm font-bold tracking-[0.32em] text-[#1A120B] uppercase shadow-[0_12px_30px_-8px_rgba(212,175,55,0.55)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] active:scale-[0.99]"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-[3px] rounded-full border border-[#1A120B]/25" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/35 opacity-0 blur-sm transition-all duration-700 group-hover:left-[110%] group-hover:opacity-100"
            />
            <Sparkles className="relative h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden="true" />
            <span className="relative">Hadir</span>
          </button>
        </form>

        <p className="mt-3.5 text-center font-serif text-sm text-[#FAF4E8]/55 italic sm:mt-3">
          Tekan tombol Hadir untuk membuka undangan &amp; memutar musik pengiring.
        </p>
      </KeratonCard>
      </div>
      </div>
    </main>
  );
}


