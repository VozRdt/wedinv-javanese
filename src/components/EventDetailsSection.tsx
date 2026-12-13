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
      className="bg-kawung-pattern section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#1A120B]/30 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(4.75rem,calc(env(safe-area-inset-bottom)+4rem))] sm:pt-4 sm:pb-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(212,175,55,0.1),transparent_65%)]"
        aria-hidden="true"
      />
      <SulurCorner className="pointer-events-none absolute top-3 left-3 h-14 w-14 opacity-55 sm:top-5 sm:left-5 sm:h-24 sm:w-24" />
      <SulurCorner className="pointer-events-none absolute top-3 right-3 h-14 w-14 rotate-90 opacity-55 sm:top-5 sm:right-5 sm:h-24 sm:w-24" />

      <div className="relative mx-auto w-full max-w-[34rem]">
        <SectionHeading
          compact
          index="II"
          eyebrow="Wekdal & Papan"
          title="Akad Nikah"
          watermark="Ijab Qobul"
          subtitle="Dados satunggaling kaurmatan saha kabingahan kagem kula sakulawarga, mbok bilih Bapak/Ibu/Sadherek kersa rawuh paring donga pangestu wonten ing adicara ijab kabul kula sakembaran."
        />

        <div
          data-reveal="stagger"
          className={`mt-4 sm:mt-4 ${
            WEDDING_CONFIG.events.length === 1 ? 'mx-auto max-w-[30rem]' : 'grid gap-5 lg:grid-cols-2'
          }`}
        >
          {WEDDING_CONFIG.events.map((ev) => {
            const dateParts = splitDateText(ev.dateText);
            return (
              <div key={ev.id} data-reveal-item className="drop-shadow-[0_28px_40px_rgba(0,0,0,0.55)]">
                <article className="ticket-notch relative grid overflow-hidden rounded-[1.4rem] border border-[#D4AF37]/40 bg-gradient-to-br from-[#2B1D11] via-[#20150C] to-[#160E08]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[6px] rounded-[1.1rem] border border-[#D4AF37]/12"
                  />

                  {/* Sobekan tiket: tanggal besar di atas seperti tampilan mobile */}
                  <div className="relative flex h-[5.75rem] flex-col items-center justify-center border-b border-dashed border-[#D4AF37]/40 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.14),transparent_70%)] sm:h-[6.5rem]">
                    {dateParts ? (
                      <>
                        <span className="text-[9.5px] font-semibold tracking-[0.3em] text-[#E5C366] uppercase sm:text-[10.5px]">
                          {dateParts.day}
                        </span>
                        <span className="text-foil font-display text-4xl leading-none font-semibold sm:text-[2.75rem]">
                          {dateParts.date}
                        </span>
                        <span className="mt-0.5 font-serif text-sm tracking-wide text-[#FAF4E8]/85 italic sm:text-base">
                          {dateParts.month} {dateParts.year}
                        </span>
                      </>
                    ) : (
                      <span className="px-4 text-center font-serif text-lg text-[#F3D98B] italic">
                        {ev.dateText}
                      </span>
                    )}
                    <KawungMark size={14} className="absolute top-3 right-3 opacity-70" />
                    <KawungMark size={14} className="absolute top-3 left-3 opacity-70" />
                  </div>

                  {/* Isi tiket */}
                  <div className="relative p-4 sm:px-7 sm:py-5">
                    <p className="text-[9.5px] font-semibold tracking-[0.24em] text-[#D4AF37] uppercase sm:text-[10.5px] sm:tracking-[0.28em]">
                      {ev.javaneseSubtitle}
                    </p>
                    <h3 className="mt-1 text-[1.4rem] leading-tight font-semibold text-[#FAF4E8] sm:mt-1 sm:text-2xl">
                      {ev.title}
                    </h3>

                    <div className="my-3 h-px w-full bg-gradient-to-r from-[#D4AF37]/55 via-[#D4AF37]/20 to-transparent sm:my-3" />

                    <ul className="space-y-2.5 text-xs text-[#FAF4E8]/85 sm:space-y-2.5 sm:text-sm">
                      <li className="flex items-start gap-2.5 sm:gap-3.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/[0.06] text-[#E5C366] sm:h-9 sm:w-9">
                          <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                        </span>
                        <div className="pt-0.5">
                          <div className="font-semibold text-[#FAF4E8]">{ev.dateText}</div>
                          <div className="font-serif text-sm text-[#FAF4E8]/70 italic sm:text-base">{ev.timeText}</div>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/[0.06] text-[#E5C366] sm:h-9 sm:w-9">
                          <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 pt-0.5">
                          <div className="font-semibold break-words text-[#FAF4E8]">{ev.venueName}</div>
                          <div className="font-serif text-sm break-words text-[#FAF4E8]/70 italic sm:text-base">
                            {ev.address}
                          </div>
                        </div>
                      </li>
                      {ev.dressCode && (
                        <li className="flex items-start gap-2.5 sm:gap-3.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/[0.06] text-[#E5C366] sm:h-9 sm:w-9">
                            <Shirt className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 pt-1.5 sm:pt-2">
                            <span className="font-medium text-[#E5C366]">Dress Code: </span>
                            <span className="break-words text-[#FAF4E8]/80">{ev.dressCode}</span>
                          </div>
                        </li>
                      )}
                    </ul>

                    <div className="mt-4 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:mt-5 sm:gap-3">
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#A87F1F] via-[#E2C062] to-[#A87F1F] px-2.5 py-2 text-[10px] font-bold tracking-[0.12em] whitespace-nowrap text-[#1A120B] uppercase shadow-[0_10px_24px_-10px_rgba(212,175,55,0.6)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:min-h-[46px] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-[0.18em]"
                      >
                        <span aria-hidden="true" className="pointer-events-none absolute inset-[3px] rounded-full border border-[#1A120B]/20" />
                        <MapPin className="relative h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                        <span className="relative">Google Maps</span>
                      </a>
                      <a
                        href={buildGoogleCalendarUrl(ev, coupleNames)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#1A120B]/70 px-2.5 py-2 text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#F3D98B] uppercase transition hover:border-[#E5C366] hover:bg-[#2E2015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:min-h-[46px] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-[0.18em]"
                      >
                        <CalendarPlus className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                        <span>Kalender</span>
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
