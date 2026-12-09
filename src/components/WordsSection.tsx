import { Quote } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { BatikDivider, KeratonCard } from './JavaneseOrnaments';

/**
 * Menampilkan rangkaian kata-kata mutiara & pitutur luhur Jawa untuk kedua mempelai.
 */
export function WordsSection() {
  return (
    <section
      id="kata-kata"
      className="bg-parang-subtle scroll-mt-20 border-t border-[#D4AF37]/20 bg-[#1B120B] px-4 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div data-reveal="royal-header" className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#23170E] text-[#E5C366]">
            <Quote className="h-5 w-5" aria-hidden="true" />
          </div>
          <p
            data-header-eyebrow
            className="text-[11px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase sm:text-xs sm:tracking-[0.3em]"
          >
            Pitutur Luhur &amp; Donga
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Kata-Kata Mutiara
          </h2>
          <p
            data-header-subtitle
            className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF4E8]/75 sm:text-base"
          >
            Untaian pitutur adat Jawa dan doa suci sebagai bekal mengarungi bahtera rumah tangga
            yang sakinah, mawaddah, warahmah.
          </p>
          <BatikDivider className="mt-4" />
        </div>

        <div data-reveal="stagger" className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {WEDDING_CONFIG.wordsList.map((item) => (
            <KeratonCard
              key={item.id}
              data-reveal-item
              className="flex flex-col justify-between p-6 text-center sm:p-7 sm:last:col-span-2 sm:last:mx-auto sm:last:w-full sm:last:max-w-md lg:last:col-span-1 lg:last:max-w-none"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
                  {item.title}
                </p>
                <div className="mx-auto my-4 h-px w-12 bg-[#D4AF37]/40" />
                <blockquote className="font-serif text-base italic leading-relaxed text-[#F3D98B] sm:text-lg">
                  &ldquo;{item.javanese}&rdquo;
                </blockquote>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#FAF4E8]/75 sm:text-sm">
                {item.translation}
              </p>
            </KeratonCard>
          ))}
        </div>
      </div>
    </section>
  );
}
