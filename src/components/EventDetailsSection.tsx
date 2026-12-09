import { CalendarPlus, Clock, MapPin, Shirt } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { buildGoogleCalendarUrl } from '../utils/weddingHelpers';
import { BatikDivider, KeratonCard } from './JavaneseOrnaments';

/**
 * Menampilkan detail rangkaian acara (Akad/Panggih & Resepsi), lokasi,
 * dress code, tautan Google Maps, dan Google Calendar.
 */
export function EventDetailsSection() {
  const coupleNames = `${WEDDING_CONFIG.couple.groom.shortName} & ${WEDDING_CONFIG.couple.bride.shortName}`;

  return (
    <section id="detail-acara" className="bg-kawung-pattern scroll-mt-20 px-4 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div data-reveal="royal-header" className="text-center">
          <p
            data-header-eyebrow
            className="text-[11px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase sm:text-xs sm:tracking-[0.3em]"
          >
            Wekdal &amp; Papan
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Akad Nikah
          </h2>
          <p
            data-header-subtitle
            className="mx-auto mt-3 max-w-xl text-sm text-[#FAF4E8]/75 sm:text-base"
          >
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i
            berkenan hadir memberikan doa restu pada acara akad nikah kami.
          </p>
          <BatikDivider className="mt-4" />
        </div>

        <div
          data-reveal="stagger"
          className={`mt-10 ${
            WEDDING_CONFIG.events.length === 1 ? 'mx-auto max-w-xl' : 'grid gap-6 md:grid-cols-2'
          }`}
        >
          {WEDDING_CONFIG.events.map((ev) => (
            <KeratonCard key={ev.id} data-reveal-item className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
                  {ev.javaneseSubtitle}
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-[#FAF4E8]">{ev.title}</h3>

                <div className="my-5 h-px w-full bg-gradient-to-r from-[#D4AF37]/50 via-[#D4AF37]/20 to-transparent" />

                <ul className="space-y-3.5 text-sm text-[#FAF4E8]/85">
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C366]" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#FAF4E8]">{ev.dateText}</div>
                      <div className="text-[#FAF4E8]/75">{ev.timeText}</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C366]" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="break-words font-semibold text-[#FAF4E8]">{ev.venueName}</div>
                      <div className="break-words text-[#FAF4E8]/75">{ev.address}</div>
                    </div>
                  </li>
                  {ev.dressCode && (
                    <li className="flex items-start gap-3">
                      <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C366]" aria-hidden="true" />
                      <div className="min-w-0">
                        <span className="font-medium text-[#E5C366]">Dress Code: </span>
                        <span className="break-words text-[#FAF4E8]/80">{ev.dressCode}</span>
                      </div>
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={ev.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#B68D23] to-[#D4AF37] px-4 py-2.5 text-xs font-bold tracking-wider whitespace-nowrap text-[#1A120B] uppercase transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={buildGoogleCalendarUrl(ev, coupleNames)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#1A120B]/80 px-4 py-2.5 text-xs font-semibold tracking-wider whitespace-nowrap text-[#F3D98B] uppercase transition hover:border-[#E5C366] hover:bg-[#2E2015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
                >
                  <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Simpan Kalender</span>
                </a>
              </div>
            </KeratonCard>
          ))}
        </div>
      </div>
    </section>
  );
}
