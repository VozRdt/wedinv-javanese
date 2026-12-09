import { Heart } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { PersonProfile } from '../types/wedding';
import { BatikDivider, KeratonCard } from './JavaneseOrnaments';

function ProfileCard({ person, roleLabel }: { person: PersonProfile; roleLabel: string }) {
  const initial = person.shortName.charAt(0).toUpperCase();

  return (
    <KeratonCard data-reveal-item className="flex h-full flex-col items-center justify-center px-6 py-7 text-center sm:px-7 sm:py-8">
      {/* Medallion Inisial Mempelai */}
      <div className="relative mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#D4AF37]/70 bg-gradient-to-b from-[#2F1F13] to-[#160E08] shadow-[0_0_30px_rgba(212,175,55,0.2)] sm:mb-5 sm:h-24 sm:w-24">
        <span className="font-display text-2xl font-semibold text-[#F3D98B] sm:text-3xl">{initial}</span>
        <span className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-[#D4AF37]/35" />
      </div>

      <span className="text-[11px] font-semibold tracking-[0.25em] text-[#D4AF37] uppercase sm:tracking-[0.28em]">
        {roleLabel}
      </span>

      <h3 className="mt-2 break-words text-2xl font-semibold text-[#FAF4E8] sm:text-3xl">
        {person.shortName}
      </h3>
      <p className="mt-1 break-words font-serif text-base font-medium text-[#E5C366] sm:text-lg">{person.fullName}</p>

      <div className="my-4 h-px w-16 bg-[#D4AF37]/35" />

      <p className="text-xs tracking-wide text-[#FAF4E8]/65 uppercase">{person.childOrder}</p>
      <p className="mt-1.5 break-words text-sm font-medium text-[#FAF4E8]/90">{person.fatherName}</p>
      {person.motherName && (
        <p className="break-words text-sm font-medium text-[#FAF4E8]/90">&amp; {person.motherName}</p>
      )}

      {person.instagram && (
        <span className="mt-4 inline-block rounded-full border border-[#D4AF37]/25 bg-[#1A120B]/80 px-3 py-1 text-xs text-[#D4AF37]">
          {person.instagram}
        </span>
      )}
    </KeratonCard>
  );
}

/**
 * Menampilkan informasi lengkap kedua mempelai dan orang tua.
 */
export function CoupleProfileSection() {
  return (
    <section id="mempelai" className="scroll-mt-20 bg-[#1A120B] px-4 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div data-reveal="royal-header" className="text-center">
          <p
            data-header-eyebrow
            className="text-[11px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase sm:text-xs sm:tracking-[0.3em]"
          >
            Mempelai Berbahagia
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Atur Pambagya &amp; Mempelai
          </h2>
          <p
            data-header-subtitle
            className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF4E8]/75 sm:text-base"
          >
            Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan
            pernikahan putra-putri kami:
          </p>
          <BatikDivider className="mt-4" />
        </div>

        <div data-reveal="stagger" className="mt-8 grid items-stretch gap-5 sm:mt-10 md:grid-cols-[1fr_auto_1fr] md:gap-6">
          <ProfileCard person={WEDDING_CONFIG.couple.groom} roleLabel="Mempelai Pria" />

          <div data-reveal-item className="flex items-center justify-center" aria-hidden="true">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#23170E] text-[#E5C366] shadow-lg sm:h-12 sm:w-12">
              <Heart className="h-5 w-5 fill-[#D4AF37]/30" />
            </div>
          </div>

          <ProfileCard person={WEDDING_CONFIG.couple.bride} roleLabel="Mempelai Wanita" />
        </div>
      </div>
    </section>
  );
}
