import { useState } from 'react';
import { Check, Copy, Gift } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { BatikDivider, KeratonCard } from './JavaneseOrnaments';

/**
 * Bagian Amplop Digital / Tanda Kasih dengan tombol salin nomor rekening.
 */
export function DigitalGiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      // Fallback jika clipboard API dibatasi browser non-HTTPS
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    }
  };

  return (
    <section
      id="amplop-digital"
      className="bg-parang-subtle scroll-mt-20 border-t border-[#D4AF37]/20 bg-[#1B120B]/38 px-4 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div data-reveal="royal-header" className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#23170E] text-[#E5C366]">
            <Gift className="h-5 w-5" aria-hidden="true" />
          </div>
          <p
            data-header-eyebrow
            className="text-xs font-semibold tracking-[0.3em] text-[#D4AF37] uppercase"
          >
            Tali Asih
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Amplop Digital
          </h2>
          <p
            data-header-subtitle
            className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#FAF4E8]/75 sm:text-base"
          >
            Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Apabila
            berkenan memberikan tanda kasih secara digital, dapat melalui rekening berikut:
          </p>
          <BatikDivider className="mt-4" />
        </div>

        <div data-reveal="stagger" className="mt-10 grid gap-5 sm:grid-cols-2">
          {(WEDDING_CONFIG.gifts ?? []).map((gift) => {
            const isCopied = copiedId === gift.id;
            return (
              <KeratonCard key={gift.id} data-reveal-item className="flex flex-col justify-between p-6 text-center">
                <div>
                  <span className="inline-block rounded-full border border-[#D4AF37]/35 bg-[#1A120B] px-3 py-1 text-xs font-bold tracking-widest text-[#E5C366] uppercase">
                    {gift.bankName}
                  </span>
                  <p className="mt-4 font-display text-2xl font-semibold tracking-wider text-[#FAF4E8]">
                    {gift.accountNumber}
                  </p>
                  <p className="mt-1 text-sm text-[#FAF4E8]/75">a.n. {gift.accountHolder}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(gift.id, gift.accountNumber)}
                  className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#1A120B] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F3D98B] uppercase transition hover:border-[#E5C366] hover:bg-[#2F1F13]"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Nomor Rekening Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Salin Nomor Rekening</span>
                    </>
                  )}
                </button>
              </KeratonCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
