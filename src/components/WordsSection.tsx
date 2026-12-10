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
      className="section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#1A110A]/36 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:pt-14 sm:pb-28 lg:pt-18"
    >
      <div className="bg-parang-subtle pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.1),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          index="IV"
          eyebrow="Pitutur Luhur & Donga"
          watermark="Pitutur"
          subtitle="Untaian pitutur adat Jawa dan doa suci sebagai bekal mengarungi bahtera rumah tangga yang sakinah, mawaddah, warahmah."
        />

        <div
          data-reveal="stagger"
          className="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
        >
          {WEDDING_CONFIG.wordsList.map((item, index) => (
            <KeratonCard
              key={item.id}
              data-reveal-item
              className={`flex flex-col px-6 pt-7 pb-7 text-center sm:px-7 sm:pt-8 sm:pb-8 sm:last:col-span-2 sm:last:mx-auto sm:last:w-full sm:last:max-w-md lg:last:col-span-1 lg:last:max-w-none ${
                index % 3 === 1 ? 'lg:translate-y-6' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="text-outline-gold font-display text-5xl leading-none font-semibold"
              >
                {ROMAN_NUMERALS[index] ?? index + 1}
              </span>
              <p className="mt-4 text-[10.5px] font-semibold tracking-[0.28em] text-[#D4AF37] uppercase">
                {item.title}
              </p>
              <span
                aria-hidden="true"
                className="mt-4 block h-6 font-script text-6xl leading-[0.9] text-[#D4AF37]/45"
              >
                &ldquo;
              </span>
              <blockquote className="mt-1 font-serif text-[1.15rem] leading-relaxed text-[#F3D98B] italic sm:text-[1.22rem]">
                {item.javanese}
              </blockquote>
              <div className="mt-auto pt-6">
                <div aria-hidden="true" className="mx-auto mb-4 flex items-center justify-center gap-2">
                  <span className="h-px w-8 bg-[#D4AF37]/40" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]/60" />
                  <span className="h-px w-8 bg-[#D4AF37]/40" />
                </div>
                <p className="text-[13px] leading-relaxed text-[#FAF4E8]/68 sm:text-sm">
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
