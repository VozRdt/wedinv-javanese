import { WEDDING_CONFIG } from '../config/weddingConfig';
import { BatikDivider, KeratonCard } from './JavaneseOrnaments';

/**
 * Timeline kisah perjalanan cinta kedua mempelai.
 */
export function LoveStorySection() {
  return (
    <section
      id="kisah-cinta"
      className="bg-parang-subtle scroll-mt-20 border-y border-[#D4AF37]/20 bg-[#150E09]/38 px-4 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div data-reveal="royal-header" className="text-center">
          <p
            data-header-eyebrow
            className="text-xs font-semibold tracking-[0.3em] text-[#D4AF37] uppercase"
          >
            Jejak Langkah
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Cerita Cinta Kami
          </h2>
          <BatikDivider className="mt-4" />
        </div>

        <div className="relative mt-12 space-y-8">
          {/* Benang emas timeline yang memanjang mengikuti guliran halaman */}
          <div
            data-timeline-track
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[#D4AF37]/25 via-[#E5C366]/85 to-[#D4AF37]/25 md:left-1/2 md:-translate-x-1/2"
          />
          {(WEDDING_CONFIG.loveStory ?? []).map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={item.id}
                data-timeline-row
                data-timeline-side={isEven ? 'left' : 'right'}
                className={`relative flex flex-col md:flex-row ${
                  isEven ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Titik penanda timeline */}
                <span
                  data-timeline-dot
                  aria-hidden="true"
                  className="absolute top-6 left-4 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#150E09] bg-[#E5C366] shadow-[0_0_12px_rgba(212,175,55,0.75)] md:left-1/2"
                />

                <div className={`pl-10 md:w-[46%] md:pl-0 ${isEven ? 'md:pr-6' : 'md:pl-6'}`}>
                  <KeratonCard data-timeline-card className="p-5 sm:p-6">
                    <span className="inline-block rounded-full border border-[#D4AF37]/40 bg-[#1A120B] px-3 py-0.5 text-xs font-semibold tracking-wider text-[#E5C366]">
                      {item.period}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-[#FAF4E8] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FAF4E8]/75">
                      {item.description}
                    </p>
                  </KeratonCard>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
