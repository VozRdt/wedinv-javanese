import { CalendarPlus, Clock, MapPin, Shirt } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { buildGoogleCalendarUrl } from '../utils/weddingHelpers';
import { KawungMark, SectionHeading, SulurCorner } from './JavaneseOrnaments';

/** Memecah "Jumat, 1 Januari 2027" menjadi bagian-bagian untuk sobekan tiket. */
function splitDateText(dateText: string) {
  const [day, rest] = dateText.split(', ');
  const parts = rest?.split(' ') ?? [];
  if (!day || parts.length < 3) return null;
  return {
    day,
    date: parts[0].padStart(2, '0'),
    month: parts[1],
    year: parts.slice(2).join(' '),
  };
}

/**
 * Menampilkan detail rangkaian acara (Akad Nikah), lokasi,
 * dress code, tautan Google Maps, dan Google Calendar dalam bentuk kartu tiket.
 */
export function EventDetailsSection() {
  const coupleNames = `${WEDDING_CONFIG.couple.groom.shortName} & ${WEDDING_CONFIG.couple.bride.shortName}`;

  return (
    <section
      id="detail-acara"
      className="bg-kawung-pattern section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#1A120B]/30 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:pt-14 sm:pb-28 lg:pt-18"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(212,175,55,0.1),transparent_65%)]"
        aria-hidden="true"
      />
      <SulurCorner className="pointer-events-none absolute top-3 left-3 h-16 w-16 opacity-55 sm:top-5 sm:left-5 sm:h-28 sm:w-28" />
      <SulurCorner className="pointer-events-none absolute top-3 right-3 h-16 w-16 rotate-90 opacity-55 sm:top-5 sm:right-5 sm:h-28 sm:w-28" />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          index="II"
          eyebrow="Wekdal & Papan"
          title="Akad Nikah"
          watermark="Ijab Qobul"
          subtitle="Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir memberikan doa restu pada acara akad nikah kami."
        />

        <div
          data-reveal="stagger"
          className={`mt-8 sm:mt-12 ${
            WEDDING_CONFIG.events.length === 1 ? 'mx-auto max-w-3xl' : 'grid gap-7 lg:grid-cols-2'
          }`}
        >
          {WEDDING_CONFIG.events.map((ev) => {
            const dateParts = splitDateText(ev.dateText);
            return (
              <div key={ev.id} data-reveal-item className="drop-shadow-[0_28px_40px_rgba(0,0,0,0.55)]">
                <article className="ticket-notch relative grid overflow-hidden rounded-[1.4rem] border border-[#D4AF37]/40 bg-gradient-to-br from-[#2B1D11] via-[#20150C] to-[#160E08] md:grid-cols-[13rem_1fr]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[6px] rounded-[1.1rem] border border-[#D4AF37]/12"
                  />

                  {/* Sobekan tiket: tanggal besar */}
                  <div className="relative flex h-[8.25rem] flex-col items-center justify-center border-b border-dashed border-[#D4AF37]/40 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.14),transparent_70%)] md:h-auto md:border-r md:border-b-0 md:py-10">
                    {dateParts ? (
                      <>
                        <span className="text-[10.5px] font-semibold tracking-[0.34em] text-[#E5C366] uppercase">
                          {dateParts.day}
                        </span>
                        <span className="text-foil mt-0.5 font-display text-5xl leading-none font-semibold sm:text-6xl md:text-7xl">
                          {dateParts.date}
                        </span>
                        <span className="mt-1 font-serif text-base tracking-wide text-[#FAF4E8]/85 italic sm:text-lg">
                          {dateParts.month} {dateParts.year}
                        </span>
                      </>
                    ) : (
                      <span className="px-4 text-center font-serif text-lg text-[#F3D98B] italic">
                        {ev.dateText}
                      </span>
                    )}
                    <KawungMark size={16} className="mt-4 hidden md:block" />
                  </div>

                  {/* Isi tiket */}
                  <div className="relative p-5 sm:p-8 md:p-9">
                    <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#D4AF37] uppercase">
                      {ev.javaneseSubtitle}
                    </p>
                    <h3 className="mt-2 text-[1.75rem] leading-tight font-semibold text-[#FAF4E8] sm:text-3xl">
                      {ev.title}
                    </h3>

                    <div className="my-5 h-px w-full bg-gradient-to-r from-[#D4AF37]/55 via-[#D4AF37]/20 to-transparent" />

                    <ul className="space-y-4 text-sm text-[#FAF4E8]/85">
                      <li className="flex items-start gap-3.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/[0.06] text-[#E5C366]">
                          <Clock className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="pt-0.5">
                          <div className="font-semibold text-[#FAF4E8]">{ev.dateText}</div>
                          <div className="font-serif text-base text-[#FAF4E8]/70 italic">{ev.timeText}</div>
                        </div>
                      </li>
                      <li className="flex items-start gap-3.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/[0.06] text-[#E5C366]">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 pt-0.5">
                          <div className="font-semibold break-words text-[#FAF4E8]">{ev.venueName}</div>
                          <div className="font-serif text-base break-words text-[#FAF4E8]/70 italic">
                            {ev.address}
                          </div>
                        </div>
                      </li>
                      {ev.dressCode && (
                        <li className="flex items-start gap-3.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/[0.06] text-[#E5C366]">
                            <Shirt className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 pt-2">
                            <span className="font-medium text-[#E5C366]">Dress Code: </span>
                            <span className="break-words text-[#FAF4E8]/80">{ev.dressCode}</span>
                          </div>
                        </li>
                      )}
                    </ul>

                    <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-7 sm:grid-cols-2 sm:gap-3">
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A87F1F] via-[#E2C062] to-[#A87F1F] px-4 py-2.5 text-xs font-bold tracking-[0.18em] whitespace-nowrap text-[#1A120B] uppercase shadow-[0_10px_24px_-10px_rgba(212,175,55,0.6)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
                      >
                        <span aria-hidden="true" className="pointer-events-none absolute inset-[3px] rounded-full border border-[#1A120B]/20" />
                        <MapPin className="relative h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="relative">Google Maps</span>
                      </a>
                      <a
                        href={buildGoogleCalendarUrl(ev, coupleNames)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#1A120B]/70 px-4 py-2.5 text-xs font-semibold tracking-[0.18em] whitespace-nowrap text-[#F3D98B] uppercase transition hover:border-[#E5C366] hover:bg-[#2E2015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
                      >
                        <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Simpan Kalender</span>
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
