import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Crown,
  MessageSquareHeart,
  Send,
  Users,
  XCircle,
} from 'lucide-react';
import type { AddWishPayload } from '../hooks/useWeddingStorage';
import type { AttendanceStatus, WishEntry } from '../types/wedding';
import { formatRelativeTimeID } from '../utils/weddingHelpers';
import { BatikDivider, KeratonCard } from './JavaneseOrnaments';

interface WishesLeaderboardSectionProps {
  defaultGuestName: string;
  topFiveLatestWishes: WishEntry[];
  allWishes: WishEntry[];
  attendanceSummary: {
    totalWishes: number;
    attendingCount: number;
    totalHeadcount: number;
    absentCount: number;
  };
  onAddWish: (payload: AddWishPayload) => void;
}

/**
 * Bagian Form Ucapan & RSVP disertai Leaderboard Top 5 Ucapan Terbaru
 * yang otomatis terurut berdasarkan waktu kirim paling baru.
 */
export function WishesLeaderboardSection({
  defaultGuestName,
  topFiveLatestWishes,
  allWishes,
  attendanceSummary,
  onAddWish,
}: WishesLeaderboardSectionProps) {
  const [guestName, setGuestName] = useState(defaultGuestName);
  const [status, setStatus] = useState<AttendanceStatus>('hadir');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [showAllModal, setShowAllModal] = useState(false);

  // Sinkronkan nama jika pengguna baru masuk dari CoverGate
  useEffect(() => {
    if (defaultGuestName) {
      setGuestName(defaultGuestName);
    }
  }, [defaultGuestName]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!guestName.trim()) {
      setFormError('Mohon isi nama Anda terlebih dahulu.');
      return;
    }
    if (!message.trim()) {
      setFormError('Mohon tuliskan ucapan atau doa restu untuk kedua mempelai.');
      return;
    }

    onAddWish({
      guestName,
      status,
      guestCount,
      message,
    });

    setMessage('');
    setFormError('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3200);
  };

  return (
    <section id="ucapan-doa" className="bg-kawung-pattern scroll-mt-20 border-t border-[#D4AF37]/25 px-4 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div data-reveal="royal-header" className="text-center">
          <p
            data-header-eyebrow
            className="text-[11px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase sm:text-xs sm:tracking-[0.3em]"
          >
            Donga Pangestu &amp; Konfirmasi
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#FAF4E8] sm:text-4xl">
            Ucapan &amp; Leaderboard Tamu
          </h2>
          <p
            data-header-subtitle
            className="mx-auto mt-3 max-w-2xl text-sm text-[#FAF4E8]/75 sm:text-base"
          >
            Kirimkan doa restu terbaik Anda. Ucapan yang Anda kirim akan langsung tampil di posisi
            teratas Leaderboard 5 Ucapan Terbaru.
          </p>
          <BatikDivider className="mt-4" />
        </div>

        {/* Ringkasan Kehadiran */}
        <div data-reveal="stagger" className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-2 text-center sm:gap-4">
          <div data-reveal-item className="rounded-xl border border-[#D4AF37]/30 bg-[#23170E]/85 px-1.5 py-2.5 sm:px-3 sm:py-3.5">
            <div className="font-display text-xl font-semibold tabular-nums text-[#F3D98B] sm:text-2xl">
              {attendanceSummary.totalWishes}
            </div>
            <div className="mt-0.5 text-[10px] tracking-normal text-[#FAF4E8]/70 uppercase sm:text-[11px] sm:tracking-wider">
              Total Ucapan
            </div>
          </div>
          <div data-reveal-item className="rounded-xl border border-emerald-500/30 bg-[#1B2318]/80 px-1.5 py-2.5 sm:px-3 sm:py-3.5">
            <div className="font-display text-xl font-semibold tabular-nums text-emerald-300 sm:text-2xl">
              {attendanceSummary.totalHeadcount}
            </div>
            <div className="mt-0.5 text-[10px] tracking-normal text-[#FAF4E8]/70 uppercase sm:text-[11px] sm:tracking-wider">
              Tamu Hadir
            </div>
          </div>
          <div data-reveal-item className="rounded-xl border border-[#D4AF37]/25 bg-[#23170E]/75 px-1.5 py-2.5 sm:px-3 sm:py-3.5">
            <div className="font-display text-xl font-semibold tabular-nums text-[#E5C366] sm:text-2xl">
              {attendanceSummary.absentCount}
            </div>
            <div className="mt-0.5 text-[10px] tracking-normal text-[#FAF4E8]/70 uppercase sm:text-[11px] sm:tracking-wider">
              Berhalangan
            </div>
          </div>
        </div>

        <div className="mt-8 grid items-start gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          {/* Form Ucapan & RSVP */}
          <KeratonCard data-reveal="royal-card" className="p-5 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <MessageSquareHeart className="h-5 w-5 text-[#E5C366]" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-[#FAF4E8]">Tulis Ucapan &amp; RSVP</h3>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="wish-name" className="mb-1.5 block text-xs font-medium text-[#FAF4E8]/80">
                  Nama Lengkap
                </label>
                <input
                  id="wish-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Nama Anda"
                  className="min-h-[44px] w-full rounded-lg border border-[#D4AF37]/35 bg-[#140D07]/90 px-3.5 py-2.5 text-base text-[#FAF4E8] placeholder:text-[#FAF4E8]/35 focus:border-[#E5C366] focus:outline-none sm:text-sm"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-[#FAF4E8]/80">
                  Konfirmasi Kehadiran
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStatus('hadir')}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
                      status === 'hadir'
                        ? 'border-emerald-400/70 bg-emerald-950/60 text-emerald-200'
                        : 'border-[#D4AF37]/25 bg-[#140D07]/70 text-[#FAF4E8]/70 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Hadir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('berhalangan')}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
                      status === 'berhalangan'
                        ? 'border-amber-400/70 bg-amber-950/60 text-amber-200'
                        : 'border-[#D4AF37]/25 bg-[#140D07]/70 text-[#FAF4E8]/70 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Berhalangan</span>
                  </button>
                </div>
              </div>

              {status === 'hadir' && (
                <div>
                  <label
                    htmlFor="wish-guest-count"
                    className="mb-1.5 block text-xs font-medium text-[#FAF4E8]/80"
                  >
                    Jumlah Tamu yang Hadir
                  </label>
                  <select
                    id="wish-guest-count"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="min-h-[44px] w-full rounded-lg border border-[#D4AF37]/35 bg-[#140D07]/90 px-3.5 py-2.5 text-base text-[#FAF4E8] focus:border-[#E5C366] focus:outline-none sm:text-sm"
                  >
                    {[1, 2, 3, 4, 5].map((count) => (
                      <option key={count} value={count}>
                        {count} Orang
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label
                  htmlFor="wish-message"
                  className="mb-1.5 block text-xs font-medium text-[#FAF4E8]/80"
                >
                  Ucapan &amp; Doa Restu
                </label>
                <textarea
                  id="wish-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Tuliskan doa dan harapan terbaik untuk Widodo & Wilujeng..."
                  className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#140D07]/90 px-3.5 py-2.5 text-base text-[#FAF4E8] placeholder:text-[#FAF4E8]/35 focus:border-[#E5C366] focus:outline-none sm:text-sm"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#F5A89A]">
                  {formError}
                </p>
              )}

              {submittedNotice && (
                <p
                  role="status"
                  className="rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-3 py-2 text-xs text-emerald-200"
                >
                  Matur nuwun! Ucapan Anda telah ditambahkan ke posisi #1 Leaderboard Terbaru.
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#B68D23] via-[#D4AF37] to-[#E5C366] px-5 py-3 text-xs font-bold tracking-[0.16em] text-[#1A120B] uppercase shadow-lg transition hover:brightness-110"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Kirim Ucapan</span>
              </button>
            </form>
          </KeratonCard>

          {/* Leaderboard Top 5 Ucapan Terbaru */}
          <KeratonCard data-reveal="royal-card" className="p-5 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 pb-4">
              <div className="flex items-center gap-2.5">
                <Crown className="h-5 w-5 text-[#E5C366]" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-semibold text-[#FAF4E8]">
                    Leaderboard Top 5 Ucapan Terbaru
                  </h3>
                  <p className="text-xs text-[#FAF4E8]/65">
                    Diurutkan otomatis berdasarkan waktu pengiriman terbaru
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#D4AF37]/40 bg-[#1A120B] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#E5C366] uppercase">
                Live Top 5
              </span>
            </div>

            <ol className="mt-5 space-y-3.5" aria-label="Leaderboard 5 ucapan terbaru">
              {topFiveLatestWishes.map((wish, index) => {
                const isFirst = index === 0;
                return (
                  <li
                    key={wish.id}
                    className={`relative rounded-xl border p-4 transition ${
                      isFirst
                        ? 'border-[#E5C366]/75 bg-gradient-to-r from-[#2E2012] via-[#25190E] to-[#1C120A] shadow-[0_8px_25px_rgba(212,175,55,0.16)]'
                        : 'border-[#D4AF37]/25 bg-[#19110A]/90'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            isFirst
                              ? 'bg-gradient-to-br from-[#F3D98B] to-[#B68D23] text-[#1A120B]'
                              : 'border border-[#D4AF37]/40 bg-[#23170E] text-[#E5C366]'
                          }`}
                        >
                          #{index + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="[overflow-wrap:anywhere] font-semibold text-[#FAF4E8]">{wish.guestName}</span>
                            {isFirst && (
                              <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#F3D98B] uppercase">
                                Terbaru
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#FAF4E8]/55">
                            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>{formatRelativeTimeID(wish.createdAt)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {wish.status === 'hadir' ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-950/50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                            <Users className="h-3 w-3" aria-hidden="true" />
                            <span>Hadir ({wish.guestCount})</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-950/40 px-2.5 py-0.5 text-[11px] font-medium text-amber-200">
                            <span>Berhalangan</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 [overflow-wrap:anywhere] pl-0 text-sm leading-relaxed text-[#FAF4E8]/85 sm:pl-11">
                      &ldquo;{wish.message}&rdquo;
                    </p>
                  </li>
                );
              })}
            </ol>

            {allWishes.length > 5 && (
              <div className="mt-5 border-t border-[#D4AF37]/20 pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllModal((prev) => !prev)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold tracking-wider text-[#E5C366] underline-offset-4 transition hover:bg-[#2B1D12] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
                >
                  {showAllModal
                    ? 'Sembunyikan daftar ucapan lainnya'
                    : `Lihat seluruh ${allWishes.length} ucapan tamu`}
                </button>

                {showAllModal && (
                  <div
                    data-lenis-prevent
                    className="mt-4 max-h-72 space-y-2.5 overflow-y-auto pr-1 text-left"
                  >
                    {allWishes.slice(5).map((wish) => (
                      <div
                        key={wish.id}
                        className="rounded-lg border border-[#D4AF37]/20 bg-[#140D07]/80 p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <strong className="[overflow-wrap:anywhere] text-[#F3D98B]">{wish.guestName}</strong>
                          <span className="shrink-0 text-[#FAF4E8]/50">
                            {formatRelativeTimeID(wish.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1 [overflow-wrap:anywhere] text-xs leading-relaxed text-[#FAF4E8]/80">
                          {wish.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </KeratonCard>
        </div>
      </div>
    </section>
  );
}
