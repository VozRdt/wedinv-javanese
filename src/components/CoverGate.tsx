import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CalendarHeart, Sparkles } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { BatikDivider, GununganEmblem, GununganWayang, KeratonCard } from './JavaneseOrnaments';

const ENTER_ANIMATION_MS = 1500;

interface CoverGateProps {
  initialGuestName?: string;
  onEnter: (guestName: string) => void;
}

/**
 * Halaman awal (gerbang undangan) bertema Adat Jawa:
 * Menampilkan nama kedua mempelai, tanggal pernikahan, kolom pengisian nama tamu,
 * serta tombol "Hadir" di bawahnya untuk masuk ke isi undangan.
 */
export function CoverGate({ initialGuestName = '', onEnter }: CoverGateProps) {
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
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsEntering(true);
    timerRef.current = window.setTimeout(() => onEnter(trimmed), reduced ? 0 : ENTER_ANIMATION_MS);
  };

  return (
    <main className="relative overflow-hidden bg-[#120C07]">
      <div className={`gate-scene bg-kawung-pattern relative${isEntering ? ' is-entering' : ''}`}>
      <div className="relative flex min-h-dvh overflow-x-hidden px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-10">
      {/* Cahaya radial hangat di belakang Gunungan */}
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16)_0%,rgba(26,18,11,0.4)_52%,rgba(18,12,7,0.95)_100%)]"
        aria-hidden="true"
      />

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

      <KeratonCard className={`gate-card${isEntering ? ' is-entering' : ''} animate-fade-up relative z-10 m-auto w-full max-w-lg px-5 py-7 text-center sm:px-10 sm:py-12`}>
        <div className="mx-auto flex flex-col items-center">
          <GununganEmblem className="animate-soft-glow mb-2.5 h-16 w-12 sm:mb-4 sm:h-28 sm:w-20" />

          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#E5C366] uppercase sm:text-xs sm:tracking-[0.35em]">
            {WEDDING_CONFIG.openingLabel}
          </p>

          <h1 className="mt-2.5 bg-gradient-to-b from-[#FAF4E8] via-[#F3D98B] to-[#C59B27] bg-clip-text flex flex-col items-center text-[clamp(2rem,9vw,3.25rem)] leading-[1.1] font-semibold tracking-wide text-transparent sm:mt-4">
            <span className="block">{WEDDING_CONFIG.couple.groom.shortName}</span>
            <span className="block py-0.5 font-serif text-[clamp(1.4rem,5.5vw,2.25rem)] italic text-[#D4AF37]">
              &amp;
            </span>
            <span className="block">{WEDDING_CONFIG.couple.bride.shortName}</span>
          </h1>

          <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#1A120B]/75 px-3.5 py-1.5 text-xs text-[#FAF4E8]/90 sm:mt-4 sm:px-4 sm:text-sm">
            <CalendarHeart className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span className="font-serif text-sm tracking-wide sm:text-base">{WEDDING_CONFIG.displayDate}</span>
          </div>
        </div>

        <BatikDivider className="my-4 sm:my-6" />

        <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
          <div>
            <label
              htmlFor="guest-name-input"
              className="mb-2 block text-center text-xs font-medium text-[#FAF4E8]/85 sm:text-sm"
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
              className="min-h-[46px] w-full rounded-lg border border-[#D4AF37]/40 bg-[#140D07]/90 px-4 py-3 text-center text-base text-[#FAF4E8] placeholder:text-[#FAF4E8]/35 transition focus:border-[#E5C366] focus:ring-2 focus:ring-[#D4AF37]/30 focus:outline-none"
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
            className="group relative flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#B68D23] via-[#D4AF37] to-[#E5C366] px-6 py-3.5 text-base font-bold tracking-[0.18em] text-[#1A120B] uppercase shadow-[0_8px_28px_rgba(212,175,55,0.3)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] active:scale-[0.99]"
          >
            <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden="true" />
            <span>Hadir</span>
          </button>
        </form>

        <p className="mt-5 font-serif text-sm italic text-[#FAF4E8]/60">
          Tekan tombol Hadir untuk membuka undangan &amp; memutar alunan gamelan pengiring.
        </p>
      </KeratonCard>
      </div>
      </div>
    </main>
  );
}


