import { WEDDING_CONFIG } from '../config/weddingConfig';
import { KeratonCard, SectionHeading } from './JavaneseOrnaments';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

/**
 * Menampilkan rangkaian kata-kata mutiara & pitutur luhur Jawa untuk kedua mempelai.
 */
export function WordsSection() {
  return (
    <section
      id="kata-kata"
      className="section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#1A110A]/36 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(4.75rem,calc(env(safe-area-inset-bottom)+4rem))] sm:pt-10 sm:pb-24"
    >
      <div className="bg-parang-subtle pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.1),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <SectionHeading
          compact
          index="IV"
          eyebrow="Pitutur Luhur & Donga"
          watermark="Pitutur"
          subtitle="Untaian pitutur adat Jawa dan doa suci sebagai bekal mengarungi bahtera rumah tangga."
        />

        <div
          data-reveal="stagger"
          className="mt-4 grid gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {WEDDING_CONFIG.wordsList.map((item, index) => (
            <KeratonCard
              key={item.id}
              data-reveal-item
              className="flex flex-col px-4 py-3 text-center sm:px-6 sm:py-6 sm:last:col-span-2 sm:last:mx-auto sm:last:w-full sm:last:max-w-md lg:last:col-span-1 lg:last:max-w-none"
            >
              <div className="flex items-center justify-center gap-2 sm:flex-col sm:gap-1">
                <span
                  aria-hidden="true"
                  className="text-outline-gold font-display text-lg leading-none font-semibold sm:text-4xl"
                >
                  {ROMAN_NUMERALS[index] ?? index + 1}
                </span>
                <p className="text-[9.5px] font-semibold tracking-[0.22em] text-[#D4AF37] uppercase sm:mt-2 sm:text-[10.5px] sm:tracking-[0.28em]">
                  {item.title}
                </p>
              </div>
              <blockquote className="mt-1.5 font-serif text-[13.5px] leading-snug text-[#F3D98B] italic sm:mt-3 sm:text-[1.15rem] sm:leading-relaxed">
                &ldquo;{item.javanese}&rdquo;
              </blockquote>
              <div className="mt-auto pt-2 sm:pt-4">
                <div aria-hidden="true" className="mx-auto mb-1.5 flex items-center justify-center gap-1.5 sm:mb-3 sm:gap-2">
                  <span className="h-px w-6 bg-[#D4AF37]/40 sm:w-8" />
                  <span className="h-1 w-1 rotate-45 bg-[#D4AF37]/60 sm:h-1.5 sm:w-1.5" />
                  <span className="h-px w-6 bg-[#D4AF37]/40 sm:w-8" />
                </div>
                <p className="text-[11px] leading-snug text-[#FAF4E8]/72 sm:text-[13.5px] sm:leading-relaxed">
                  {item.translation}
                </p>
              </div>
            </KeratonCard>
          ))}
        </div>
      </div>
    </section>
  );
}
