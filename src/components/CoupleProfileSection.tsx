import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { PersonProfile } from '../types/wedding';
import { GununganEmblem, KawungMark, SectionHeading } from './JavaneseOrnaments';

/**
 * Jendela potret berbentuk gapura melengkung berisi foto mempelai (atau inisial sebagai fallback).
 */
function ArchPortrait({
  initial,
  photoSrc,
  photoAlt,
}: {
  initial: string;
  photoSrc?: string;
  photoAlt?: string;
}) {
  return (
    <div className="relative mx-auto w-[11.5rem] sm:w-[13.5rem]">
      <div className="relative aspect-[3/4] rounded-t-full rounded-b-2xl border border-[#D4AF37]/55 bg-[#1A110A]/90 p-[7px] shadow-[0_30px_50px_-25px_rgba(0,0,0,0.9)]">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-t-full rounded-b-xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2E1F12] via-[#20150C] to-[#140C07]">
          {photoSrc ? (
            <>
              <img
                src={photoSrc}
                alt={photoAlt ?? `Potret ${initial}`}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_20%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140C07]/55 via-transparent to-[#140C07]/15"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-t-full rounded-b-lg border border-[#F3D98B]/25"
              />
            </>
          ) : (
            <>
              <div className="bg-songket pointer-events-none absolute inset-0" aria-hidden="true" />
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(243,217,139,0.18),transparent_62%)]"
                aria-hidden="true"
              />
              <GununganEmblem className="pointer-events-none absolute -bottom-[10%] left-1/2 h-[68%] w-auto -translate-x-1/2 opacity-[0.12]" />
              <span className="text-foil relative font-display text-[5.5rem] leading-none font-semibold sm:text-[6.25rem]">
                {initial}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-6 bottom-5 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent"
              />
            </>
          )}
        </div>
      </div>
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#160F09] p-1"
      >
        <KawungMark size={18} />
      </span>
    </div>
  );
}

function ProfileCard({
  person,
  roleLabel,
  className = '',
}: {
  person: PersonProfile;
  roleLabel: string;
  className?: string;
}) {
  const initial = person.fullName.charAt(0).toUpperCase();

  return (
    <div data-reveal-item className={`flex flex-col items-center text-center ${className}`}>
      <ArchPortrait
        initial={initial}
        photoSrc={person.photoSrc}
        photoAlt={person.photoAlt ?? `Potret ${person.fullName}`}
      />

      <p className="mt-5 inline-flex items-center gap-2.5 text-[10.5px] font-semibold tracking-[0.3em] text-[#D4AF37] uppercase sm:mt-6 sm:tracking-[0.32em]">
        <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/70" />
        {roleLabel}
        <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/70" />
      </p>

      <h3 className="text-foil mt-1.5 px-4 pb-1 font-script text-[2.75rem] leading-[1.15] font-normal break-words sm:text-[3.3rem]">
        {person.fullName}
      </h3>

      <div aria-hidden="true" className="my-3.5 flex items-center gap-2 sm:my-4">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/55" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]/70" />
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/55" />
      </div>

      <p className="font-serif text-[15px] text-[#FAF4E8]/60 italic sm:text-base">{person.childOrder}</p>
      <p className="mt-1 font-display text-[15px] tracking-[0.06em] break-words text-[#F3D98B] sm:text-base">
        {person.fatherName}
      </p>
      {person.motherName && (
        <p className="font-display text-[15px] tracking-[0.06em] break-words text-[#F3D98B] sm:text-base">
          &amp; {person.motherName}
        </p>
      )}

      {person.instagram && (
        <span className="mt-4 inline-block rounded-full border border-[#D4AF37]/30 bg-[#1A120B]/80 px-3.5 py-1 text-xs tracking-wide text-[#E5C366]">
          {person.instagram}
        </span>
      )}
    </div>
  );
}

/**
 * Menampilkan informasi lengkap kedua mempelai dan orang tua.
 */
export function CoupleProfileSection() {
  return (
    <section
      id="mempelai"
      className="section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#160F09]/38 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:pt-14 sm:pb-28 lg:pt-18"
    >
      <div className="bg-songket pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#120B06]/45 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#120B06]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          index="I"
          eyebrow="Mempelai Berbahagia"
          watermark="Pambagya"
          title={
            <>
              Atur Pambagya <span className="font-script font-normal text-[#E5C366]">&amp;</span>{' '}
              Mempelai
            </>
          }
          subtitle="Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan pernikahan putra-putri kami:"
        />

        <div
          data-reveal="stagger"
          className="mt-9 grid items-start gap-7 sm:mt-12 sm:gap-9 md:grid-cols-[1fr_auto_1fr] md:gap-8"
        >
          <ProfileCard person={WEDDING_CONFIG.couple.groom} roleLabel="Mempelai Pria" />

          <div
            data-reveal-item
            className="flex items-center justify-center gap-4 md:mt-32 md:flex-col"
            aria-hidden="true"
          >
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D4AF37]/60 md:h-16 md:w-px md:bg-gradient-to-b" />
            <span className="font-script text-5xl leading-none text-[#E5C366] sm:text-6xl md:text-7xl">&amp;</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D4AF37]/60 md:h-16 md:w-px md:bg-gradient-to-t" />
          </div>

          <ProfileCard
            person={WEDDING_CONFIG.couple.bride}
            roleLabel="Mempelai Wanita"
            className="md:mt-12"
          />
        </div>
      </div>
    </section>
  );
}
