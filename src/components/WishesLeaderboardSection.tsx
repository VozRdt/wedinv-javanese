import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ConvexError } from 'convex/values';
import {
  CheckCircle2,
  Clock,
  Crown,
  Loader2,
  MessageSquareHeart,
  Send,
  Users,
  XCircle,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { AddWishPayload, AttendanceSummary } from '../hooks/useWeddingStorage';
import type { AttendanceStatus, WishEntry } from '../types/wedding';
import { formatRelativeTimeID } from '../utils/weddingHelpers';
import { KeratonCard, SectionHeading } from './JavaneseOrnaments';

interface WishesLeaderboardSectionProps {
  defaultGuestName: string;
  topFiveLatestWishes: WishEntry[];
  allWishes: WishEntry[];
  attendanceSummary: AttendanceSummary;
  isLoading?: boolean;
  onAddWish: (payload: AddWishPayload) => Promise<void> | void;
}

const PAPER_LABEL = 'mb-1.5 block text-[10.5px] font-semibold tracking-[0.2em] text-[#7A5A24] uppercase';

/**
 * Bagian Form Ucapan & RSVP disertai Leaderboard Top 5 Ucapan Terbaru
 * yang otomatis terurut real-time berdasarkan waktu kirim paling baru.
 */
export function WishesLeaderboardSection({
  defaultGuestName,
  topFiveLatestWishes,
  allWishes,
  attendanceSummary,
  isLoading = false,
  onAddWish,
}: WishesLeaderboardSectionProps) {
  const [guestName, setGuestName] = useState(defaultGuestName);
  const [status, setStatus] = useState<AttendanceStatus>('hadir');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [showAllModal, setShowAllModal] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const noticeTimerRef = useRef<number | undefined>(undefined);

  // Sinkronkan nama jika pengguna baru masuk dari CoverGate
  useEffect(() => {
    if (defaultGuestName) {
      setGuestName(defaultGuestName);
    }
  }, [defaultGuestName]);

  // Perbarui label waktu relatif ("Baru saja" -> "1 menit lalu", dst.) secara berkala
  useEffect(() => {
    const intervalId = window.setInterval(() => setNowMs(Date.now()), 30_000);
    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!guestName.trim()) {
      setFormError('Mohon isi nama Anda terlebih dahulu.');
      return;
    }
    if (!message.trim()) {
      setFormError('Mohon tuliskan ucapan atau doa restu untuk kedua mempelai.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    try {
      await onAddWish({
        guestName,
        status,
        guestCount,
        message,
      });

      setMessage('');
      setNowMs(Date.now());
      setSubmittedNotice(true);
      window.clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = window.setTimeout(() => setSubmittedNotice(false), 3600);
    } catch (err) {
      const errorMessage =
        err instanceof ConvexError && typeof err.data === 'string'
          ? err.data
          : 'Gagal mengirim ucapan. Mohon periksa koneksi internet Anda lalu coba lagi.';
      setFormError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const groomInitial = WEDDING_CONFIG.couple.groom.shortName.charAt(0).toUpperCase();
  const brideInitial = WEDDING_CONFIG.couple.bride.shortName.charAt(0).toUpperCase();

  return (
    <section
      id="ucapan-doa"
      className="bg-kawung-pattern section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#160E08]/38 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:pt-4 sm:pb-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(212,175,55,0.09),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <SectionHeading
          compact
          index="V"
          eyebrow="Donga Pangestu & Konfirmasi"
          title={
            <>
              Doa <span className="font-script font-normal text-[#E5C366]">&amp;</span> Ucapan Tamu
            </>
          }
          watermark="Pangestu"
          subtitle="Kirimkan doa restu terbaik Anda. Ucapan yang Anda kirim akan langsung tampil di posisi teratas."
        />

        <div className="mt-4 grid items-start gap-5 sm:mt-5 lg:mt-4 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Form Ucapan & RSVP: kertas surat dengan segel lilin */}
          <div
            data-reveal="royal-card"
            className="paper-texture relative order-2 rounded-[1.4rem] p-5 pt-9 text-[#3A2918] shadow-[0_40px_70px_-30px_rgba(0,0,0,0.9)] sm:p-7 sm:pt-9 lg:order-1 lg:col-span-5 lg:p-6 lg:pt-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[1.05rem] border border-[#9C7A2E]/35"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[15px] rounded-[0.85rem] border border-[#9C7A2E]/15"
            />
            <div
              aria-hidden="true"
              className="absolute -top-5 right-5 flex h-12 w-12 rotate-[-8deg] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#B5503F,#7E2C21_58%,#5A1C15)] shadow-[0_8px_16px_rgba(0,0,0,0.45),inset_0_-3px_6px_rgba(0,0,0,0.35)] sm:-top-5 sm:right-6 sm:h-12 sm:w-12"
            >
              <span className="absolute inset-1.5 rounded-full border border-[#F3D9C8]/25" />
              <span className="font-display text-sm font-semibold text-[#F6E3D3]/90">{groomInitial}</span>
              <span className="mx-px font-script text-base text-[#F6E3D3]/80">&amp;</span>
              <span className="font-display text-sm font-semibold text-[#F6E3D3]/90">{brideInitial}</span>
            </div>

            <div className="relative flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#9C7A2E]/40 text-[#8A6A1F]">
                <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-[#2E2013] sm:text-xl">
                Tulis Ucapan &amp; RSVP
              </h3>
            </div>
            <div className="relative mt-3 h-px bg-gradient-to-r from-[#9C7A2E]/50 via-[#9C7A2E]/20 to-transparent" />

            <form onSubmit={handleSubmit} className="relative mt-4 space-y-3.5 lg:mt-3.5 lg:space-y-3" noValidate>
              <div>
                <label htmlFor="wish-name" className={PAPER_LABEL}>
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
                  className="min-h-[40px] w-full appearance-none rounded-none border-0 border-b border-[#9C7A2E]/45 bg-transparent px-1 py-1.5 font-serif text-base text-[#2A1C10] placeholder:text-[#8B7354]/55 transition focus:border-[#6E5115] focus:shadow-[0_1px_0_0_#6E5115] focus:outline-none sm:text-[17px]"
                />
              </div>

              <div className="grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-2.5">
                <div className={status === 'hadir' ? 'lg:col-span-8' : 'lg:col-span-12'}>
                  <span className={PAPER_LABEL}>Konfirmasi Kehadiran</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setStatus('hadir')}
                      className={`flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-2 py-2 text-[11px] font-semibold tracking-wide transition min-[375px]:px-2.5 min-[375px]:text-xs ${
                        status === 'hadir'
                          ? 'border-emerald-700/60 bg-emerald-700/12 text-emerald-900 shadow-[inset_0_0_0_1px_rgba(4,120,87,0.25)]'
                          : 'border-[#9C7A2E]/35 bg-white/30 text-[#5C4428] hover:border-[#9C7A2E]/60 hover:bg-white/50'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Hadir</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus('berhalangan')}
                      className={`flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-2 py-2 text-[11px] font-semibold tracking-wide transition min-[375px]:px-2.5 min-[375px]:text-xs ${
                        status === 'berhalangan'
                          ? 'border-amber-700/60 bg-amber-600/12 text-amber-900 shadow-[inset_0_0_0_1px_rgba(180,83,9,0.25)]'
                          : 'border-[#9C7A2E]/35 bg-white/30 text-[#5C4428] hover:border-[#9C7A2E]/60 hover:bg-white/50'
                      }`}
                    >
                      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Berhalangan</span>
                    </button>
                  </div>
                </div>

                {status === 'hadir' && (
                  <div className="lg:col-span-4">
                    <label htmlFor="wish-guest-count" className={PAPER_LABEL}>
                      Jumlah Tamu
                    </label>
                    <select
                      id="wish-guest-count"
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="min-h-[40px] w-full rounded-xl border border-[#9C7A2E]/40 bg-white/45 px-3 py-2 text-sm text-[#2A1C10] focus:border-[#6E5115] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5].map((count) => (
                        <option key={count} value={count}>
                          {count} Orang
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="wish-message" className={PAPER_LABEL}>
                  Ucapan &amp; Doa Restu
                </label>
                <textarea
                  id="wish-message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Tuliskan doa dan harapan terbaik untuk Widodo & Wilujeng..."
                  className="lined-paper w-full appearance-none resize-none rounded-none border-0 bg-transparent px-1 py-0 font-serif text-[16px] text-[#2A1C10] placeholder:text-[#8B7354]/55 transition focus:bg-white/20 focus:outline-none lg:h-[5.25rem]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#A33A27]">
                  {formError}
                </p>
              )}

              {submittedNotice && (
                <p
                  role="status"
                  className="rounded-xl border border-emerald-700/30 bg-emerald-700/10 px-3 py-1.5 text-xs text-emerald-900"
                >
                  Matur nuwun! Ucapan Anda telah ditambahkan ke posisi #1 Ucapan Teratas.
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="relative flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#24170D] px-5 py-2.5 font-display text-xs font-bold tracking-[0.24em] text-[#F3D98B] uppercase shadow-[0_14px_28px_-12px_rgba(36,23,13,0.8)] transition hover:bg-[#2F1F12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E5115] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[3px] rounded-full border border-[#D4AF37]/40"
                />
                {isSubmitting ? (
                  <>
                    <Loader2 className="relative h-4 w-4 animate-spin" aria-hidden="true" />
                    <span className="relative">Mengirim...</span>
                  </>
                ) : (
                  <>
                    <Send className="relative h-4 w-4" aria-hidden="true" />
                    <span className="relative">Kirim Ucapan</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Kolom Kanan: Ringkasan Kehadiran + Ucapan Teratas */}
          <div className="order-1 flex flex-col gap-3.5 lg:order-2 lg:col-span-7">
            {/* Ringkasan Kehadiran */}
            <div
              data-reveal="stagger"
              className="grid grid-cols-3 overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#1C130B]/92 text-center shadow-[0_20px_40px_-28px_rgba(0,0,0,0.9)]"
            >
              <div data-reveal-item className="px-1 py-2.5 min-[375px]:px-1.5 sm:px-2 sm:py-3">
                <div className="text-foil font-display text-xl font-semibold tabular-nums sm:text-2xl">
                  {attendanceSummary.totalWishes}
                </div>
                <div className="mt-0.5 text-[8.5px] tracking-[0.04em] whitespace-nowrap text-[#FAF4E8]/65 uppercase min-[375px]:text-[9.5px] min-[375px]:tracking-[0.08em] sm:text-[10.5px] sm:tracking-[0.16em]">
                  Total Ucapan
                </div>
              </div>
              <div data-reveal-item className="border-x border-[#D4AF37]/20 px-1 py-2.5 min-[375px]:px-1.5 sm:px-2 sm:py-3">
                <div className="font-display text-xl font-semibold tabular-nums text-emerald-300 sm:text-2xl">
                  {attendanceSummary.totalHeadcount}
                </div>
                <div className="mt-0.5 inline-flex items-center gap-1 text-[8.5px] tracking-[0.04em] whitespace-nowrap text-[#FAF4E8]/65 uppercase min-[375px]:text-[9.5px] min-[375px]:tracking-[0.08em] sm:gap-1.5 sm:text-[10.5px] sm:tracking-[0.16em]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  Tamu Hadir
                </div>
              </div>
              <div data-reveal-item className="px-1 py-2.5 min-[375px]:px-1.5 sm:px-2 sm:py-3">
                <div className="font-display text-xl font-semibold tabular-nums text-[#E5C366] sm:text-2xl">
                  {attendanceSummary.absentCount}
                </div>
                <div className="mt-0.5 inline-flex items-center gap-1 text-[8.5px] tracking-[0.04em] whitespace-nowrap text-[#FAF4E8]/65 uppercase min-[375px]:text-[9.5px] min-[375px]:tracking-[0.08em] sm:gap-1.5 sm:text-[10.5px] sm:tracking-[0.16em]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  Berhalangan
                </div>
              </div>
            </div>

            {/* Ucapan Teratas */}
            <KeratonCard data-reveal="royal-card" className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#D4AF37]/20 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/[0.06] text-[#E5C366]">
                    <Crown className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-[#FAF4E8] sm:text-xl">Ucapan Teratas</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#140D08] px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#E5C366] uppercase">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>Live Teratas</span>
                </span>
              </div>

              {isLoading && topFiveLatestWishes.length === 0 ? (
                <div className="mt-4 space-y-3" aria-busy="true" aria-label="Memuat ucapan terbaru">
                  {[0, 1, 2].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="h-20 animate-pulse rounded-2xl border border-[#D4AF37]/15 bg-[#19110A]/75"
                    />
                  ))}
                </div>
              ) : topFiveLatestWishes.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-[#D4AF37]/30 bg-[#19110A]/70 px-5 py-8 text-center">
                  <p className="font-serif text-lg text-[#F3D98B] italic">Belum ada ucapan tamu.</p>
                  <p className="mt-1.5 text-xs text-[#FAF4E8]/65">
                    Jadilah yang pertama mengirimkan doa restu untuk kedua mempelai dan tampil di posisi #1.
                  </p>
                </div>
              ) : (
                <ol
                  data-lenis-prevent
                  className="mt-3.5 space-y-2.5 lg:max-h-[clamp(14rem,37dvh,26rem)] lg:overflow-y-auto lg:pr-1"
                  aria-label="5 ucapan teratas"
                >
                  {topFiveLatestWishes.map((wish, index) => {
                    const isFirst = index === 0;
                    return (
                      <li
                        key={wish.id}
                        className={`relative rounded-2xl border p-3.5 transition sm:p-4 ${
                          isFirst
                            ? 'border-[#E5C366]/70 bg-[linear-gradient(120deg,#33230F_0%,#24180D_45%,#1A110A_100%)] shadow-[0_18px_40px_-20px_rgba(212,175,55,0.35)]'
                            : 'border-[#D4AF37]/20 bg-[#170F09]/80'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center">
                              <span
                                aria-hidden="true"
                                className={`absolute inset-1 rotate-45 rounded-[4px] ${
                                  isFirst
                                    ? 'bg-gradient-to-br from-[#F3D98B] to-[#B68D23]'
                                    : 'border border-[#D4AF37]/45 bg-[#23170E]'
                                }`}
                              />
                              <span
                                className={`relative font-display text-[10.5px] font-bold ${
                                  isFirst ? 'text-[#1A120B]' : 'text-[#E5C366]'
                                }`}
                              >
                                #{index + 1}
                              </span>
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold [overflow-wrap:anywhere] text-[#FAF4E8] sm:text-[15px]">
                                  {wish.guestName}
                                </span>
                                {isFirst && (
                                  <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[9.5px] font-bold tracking-wider text-[#F3D98B] uppercase">
                                    Terbaru
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#FAF4E8]/55">
                                <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>{formatRelativeTimeID(wish.createdAt, nowMs)}</span>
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

                        <p className="mt-2 pl-0 font-serif text-[15px] leading-snug [overflow-wrap:anywhere] text-[#FAF4E8]/85 italic sm:pl-[2.75rem] sm:text-[15.5px]">
                          &ldquo;{wish.message}&rdquo;
                        </p>
                      </li>
                    );
                  })}
                </ol>
              )}

              {allWishes.length > 5 && (
                <div className="mt-3.5 border-t border-[#D4AF37]/15 pt-3 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllModal((prev) => !prev)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/25 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#E5C366] uppercase transition hover:border-[#D4AF37]/50 hover:bg-[#2B1D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366]"
                  >
                    {showAllModal
                      ? 'Sembunyikan daftar ucapan lainnya'
                      : `Lihat seluruh ${allWishes.length} ucapan tamu`}
                  </button>

                  {showAllModal && (
                    <div
                      data-lenis-prevent
                      className="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1 text-left"
                    >
                      {allWishes.slice(5).map((wish) => (
                        <div
                          key={wish.id}
                          className="rounded-xl border border-[#D4AF37]/15 bg-[#140D07]/80 p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <strong className="[overflow-wrap:anywhere] text-[#F3D98B]">{wish.guestName}</strong>
                            <span className="shrink-0 text-[#FAF4E8]/50">
                              {formatRelativeTimeID(wish.createdAt, nowMs)}
                            </span>
                          </div>
                          <p className="mt-1 font-serif text-sm leading-relaxed [overflow-wrap:anywhere] text-[#FAF4E8]/80 italic">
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
      </div>
    </section>
  );
}
