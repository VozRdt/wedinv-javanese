import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { PersonProfile } from '../types/wedding';
import { GununganEmblem, KawungMark, SectionHeading } from './JavaneseOrnaments';

/**
 * Menampilkan nama orang tua dengan mempertahankan "(alm.)" dalam huruf kecil penuh
 * meskipun teks induk menggunakan font display Cinzel yang berhuruf kapital.
 */
function renderParentName(name: string) {
  return name.split(/(\(alm\.\))/i).map((part, index) =>
    /^\(alm\.\)$/i.test(part) ? (
      <span
        key={index}
        className="font-serif text-[1.15em] font-medium tracking-normal lowercase"
      >
        (alm.)
      </span>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

/**
 * Jendela potret berbentuk gapura melengkung berisi foto mempelai (atau inisial sebagai fallback).
 */
function ArchPortrait({
  initial,
  photoSrc,
  photoAlt,
  photoPosition,
}: {
  initial: string;
  photoSrc?: string;
  photoAlt?: string;
  photoPosition?: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[6.75rem] min-[390px]:max-w-[8rem] sm:max-w-[clamp(7.5rem,20dvh,12.5rem)]">
      <div className="relative aspect-[3/4] rounded-t-full rounded-b-2xl border border-[#D4AF37]/55 bg-[#1A110A]/90 p-[5px] shadow-[0_30px_50px_-25px_rgba(0,0,0,0.9)] sm:p-[7px]">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-t-full rounded-b-xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2E1F12] via-[#20150C] to-[#140C07]">
          {photoSrc ? (
            <>
              <img
                src={photoSrc}
                alt={photoAlt ?? `Potret ${initial}`}
                loading="eager"
                decoding="async"
                style={{ objectPosition: photoPosition ?? '50% 24%' }}
                className="h-full w-full object-cover"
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
    <div data-reveal-item className={`flex min-w-0 flex-col items-center text-center ${className}`}>
      <ArchPortrait
        initial={initial}
        photoSrc={person.photoSrc}
        photoAlt={person.photoAlt ?? `Potret ${person.fullName}`}
        photoPosition={person.photoPosition}
      />

      <p className="mt-3 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 text-[8.5px] leading-tight font-semibold tracking-[0.14em] text-[#D4AF37] uppercase min-[390px]:tracking-[0.18em] sm:mt-3 sm:gap-2 sm:text-[10px] sm:tracking-[0.28em]">
        <span aria-hidden="true" className="hidden h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/70 sm:inline-block" />
        {roleLabel}
        <span aria-hidden="true" className="hidden h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/70 sm:inline-block" />
      </p>

      <h3 className="text-foil mt-1 max-w-full px-1 pb-0.5 font-script text-[clamp(1.45rem,min(6.5vw,4.6dvh),2.75rem)] leading-[1.1] font-normal break-words sm:mt-1 sm:px-4">
        {person.fullName}
      </h3>

      <div aria-hidden="true" className="my-2 flex items-center gap-1.5 sm:my-2 sm:gap-2">
        <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#D4AF37]/55 sm:w-10" />
        <span className="h-1 w-1 rotate-45 bg-[#D4AF37]/70 sm:h-1.5 sm:w-1.5" />
        <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#D4AF37]/55 sm:w-10" />
      </div>

      <p className="font-serif text-[12px] text-[#FAF4E8]/65 italic sm:text-[15px]">{person.childOrder}</p>
      <p className="mt-0.5 max-w-full font-display text-[11px] leading-snug tracking-[0.04em] text-balance break-words text-[#F3D98B] min-[390px]:text-[12.5px] sm:mt-0.5 sm:text-[15px] sm:tracking-[0.06em]">
        {renderParentName(person.fatherName)}
      </p>
      {person.motherName && (
        <p className="max-w-full font-display text-[11px] leading-snug tracking-[0.04em] text-balance break-words text-[#F3D98B] min-[390px]:text-[12.5px] sm:text-[15px] sm:tracking-[0.06em]">
          &amp; {renderParentName(person.motherName)}
        </p>
      )}

      {person.instagram && (
        <span className="mt-2.5 inline-block rounded-full border border-[#D4AF37]/30 bg-[#1A120B]/80 px-2.5 py-0.5 text-[10px] tracking-wide text-[#E5C366] sm:mt-4 sm:px-3.5 sm:py-1 sm:text-xs">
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
      className="section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#160F09]/38 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(4.75rem,calc(env(safe-area-inset-bottom)+4rem))] sm:pt-4 sm:pb-20"
    >
      <div className="bg-songket pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#120B06]/45 to-transparent sm:h-48"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#120B06]/45 to-transparent sm:h-48"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[42rem]">
        <SectionHeading
          compact
          index="I"
          eyebrow="Mempelai Berbahagia"
          watermark="Pambagya"
          title={
            <>
              Atur Pambagya <span className="font-script font-normal text-[#E5C366]">&amp;</span>{' '}
              Mempelai
            </>
          }
          subtitle={
            <>
              <span className="mb-1 block font-semibold text-[#F3D98B]/90">
                Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
              </span>
              Kanthi nyadong sihberkahing Gusti Allah SWT ingkang Maha Asih, ing pangangkah kawula
              sagotrah badhe anglaksanakaken pawiwahan kulo:
            </>
          }
        />

        <div
          data-reveal="stagger"
          className="mt-5 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 min-[390px]:gap-3 sm:mt-[clamp(0.85rem,2.2dvh,1.75rem)] sm:gap-6 md:gap-8"
        >
          <ProfileCard person={WEDDING_CONFIG.couple.groom} roleLabel="Mempelai Pria" />

          <div
            data-reveal-item
            className="mt-11 flex flex-col items-center justify-center gap-1.5 min-[390px]:mt-14 min-[390px]:gap-2 sm:mt-[clamp(3.25rem,9.5dvh,6.25rem)] sm:gap-2.5"
            aria-hidden="true"
          >
            <span className="h-7 w-px bg-gradient-to-b from-transparent to-[#D4AF37]/60 min-[390px]:h-8 sm:h-11" />
            <span className="font-script text-2xl leading-none text-[#E5C366] min-[390px]:text-3xl sm:text-5xl">&amp;</span>
            <span className="h-7 w-px bg-gradient-to-t from-transparent to-[#D4AF37]/60 min-[390px]:h-8 sm:h-11" />
          </div>

          <ProfileCard
            person={WEDDING_CONFIG.couple.bride}
            roleLabel="Mempelai Wanita"
          />
        </div>
      </div>
    </section>
  );
}
