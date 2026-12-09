import type { EventDetail, WishEntry } from '../types/wedding';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
}

/**
 * Menghitung sisa waktu menuju tanggal pernikahan.
 */
export function getCountdownParts(targetDateISO: string, nowMs: number = Date.now()): CountdownParts {
  const targetMs = new Date(targetDateISO).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true };
  }

  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isFinished: false };
}

/**
 * Mengurutkan ucapan berdasarkan waktu kirim terbaru (descending)
 * dan mengambil paling banyak `limit` item (default Top 5 untuk leaderboard).
 */
export function getLatestWishesLeaderboard(wishes: WishEntry[], limit: number = 5): WishEntry[] {
  return [...wishes]
    .sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return timeB - timeA;
    })
    .slice(0, limit);
}

/**
 * Memformat timestamp ISO menjadi label waktu relatif dalam Bahasa Indonesia.
 */
export function formatRelativeTimeID(isoDate: string, nowMs: number = Date.now()): string {
  const targetMs = new Date(isoDate).getTime();
  if (Number.isNaN(targetMs)) return 'Baru saja';

  const diffSeconds = Math.max(0, Math.floor((nowMs - targetMs) / 1000));
  if (diffSeconds < 45) return 'Baru saja';

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes} menit lalu`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} jam lalu`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} hari lalu`;

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(targetMs));
}

/**
 * Membuat tautan Google Calendar untuk detail acara.
 */
export function buildGoogleCalendarUrl(event: EventDetail, coupleNames: string): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — ${coupleNames}`,
    dates: `${event.calendarStartISO}/${event.calendarEndISO}`,
    details: `${event.javaneseSubtitle}. ${event.dressCode ? `Dress code: ${event.dressCode}` : ''}`,
    location: `${event.venueName}, ${event.address}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
