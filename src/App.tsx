import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { CoverGate } from './components/CoverGate';
import { HeroCountdownSection } from './components/HeroCountdownSection';
import {
  BatikDivider,
  GununganEmblem,
  KeratonCard,
  MelatiGarland,
} from './components/JavaneseOrnaments';
import {
  MenuDoorTransition,
  type DoorTransitionRequest,
} from './components/MenuDoorTransition';
import { MuteFloatingButton } from './components/MuteFloatingButton';
import { PageBottomNav, type NavLinkItem } from './components/PageBottomNav';
import { WEDDING_CONFIG } from './config/weddingConfig';
import { useBackgroundAudio } from './hooks/useBackgroundAudio';
import { useLenisGsapReveal } from './hooks/useLenisGsapReveal';
import {
  useWeddingStorage,
  type AddWishPayload,
  type AttendanceSummary,
} from './hooks/useWeddingStorage';
import type { WishEntry } from './types/wedding';

const loadCoupleProfileSection = () =>
  import('./components/CoupleProfileSection').then((m) => ({ default: m.CoupleProfileSection }));
const loadEventDetailsSection = () =>
  import('./components/EventDetailsSection').then((m) => ({ default: m.EventDetailsSection }));
const loadPreweddGallerySection = () =>
  import('./components/PreweddGallerySection').then((m) => ({ default: m.PreweddGallerySection }));
const loadWordsSection = () =>
  import('./components/WordsSection').then((m) => ({ default: m.WordsSection }));
const loadWishesLeaderboardSection = () =>
  import('./components/WishesLeaderboardSection').then((m) => ({
    default: m.WishesLeaderboardSection,
  }));

const CoupleProfileSection = lazy(loadCoupleProfileSection);
const EventDetailsSection = lazy(loadEventDetailsSection);
const PreweddGallerySection = lazy(loadPreweddGallerySection);
const WordsSection = lazy(loadWordsSection);
const WishesLeaderboardSection = lazy(loadWishesLeaderboardSection);

const NAV_LINKS: readonly NavLinkItem[] = [
  { slug: '', path: '/undangan', sectionId: 'beranda', label: 'Opening' },
  { slug: 'pernikahan', path: '/undangan/pernikahan', sectionId: 'mempelai', label: 'Pernikahan' },
  { slug: 'akad-nikah', path: '/undangan/akad-nikah', sectionId: 'detail-acara', label: 'Akad Nikah' },
  { slug: 'galeri', path: '/undangan/galeri', sectionId: 'galeri-prewedd', label: 'Gallery' },
  { slug: 'kata-kata', path: '/undangan/kata-kata', sectionId: 'kata-kata', label: 'Kata-Kata' },
  { slug: 'ucapan', path: '/undangan/ucapan', sectionId: 'ucapan-doa', label: 'Doa & Ucapan' },
  { slug: 'terima-kasih', path: '/undangan/terima-kasih', sectionId: 'terima-kasih', label: 'Terima Kasih' },
];

const SECTION_SLUG_TO_ID: Record<string, string> = {
  opening: 'beranda',
  ...Object.fromEntries(NAV_LINKS.filter((item) => item.slug).map((item) => [item.slug, item.sectionId])),
};

const SECTION_ID_TO_LABEL: Record<string, string> = Object.fromEntries(
  NAV_LINKS.map((item) => [item.sectionId, item.label]),
);

function decodeGuestSlug(slug?: string): string {
  if (!slug) return '';
  try {
    return decodeURIComponent(slug).replace(/[-_+]+/g, ' ').trim();
  } catch {
    return slug.replace(/[-_+]+/g, ' ').trim();
  }
}

interface CoverGateRouteProps {
  savedGuestName: string;
  onStartAudio: () => void;
  onEnter: (guestName: string) => void;
}

function CoverGateRoute({ savedGuestName, onStartAudio, onEnter }: CoverGateRouteProps) {
  const { guestSlug } = useParams<{ guestSlug?: string }>();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const guestFromUrl =
    searchParams.get('to')?.trim() || decodeGuestSlug(guestSlug) || savedGuestName;

  return (
    <CoverGate
      key={`${location.pathname}${location.search}`}
      initialGuestName={guestFromUrl}
      onStartAudio={onStartAudio}
      onEnter={onEnter}
    />
  );
}

interface InvitationPageProps {
  guestName: string;
  saveGuestName: (name: string) => void;
  wishes: WishEntry[];
  topFiveLatestWishes: WishEntry[];
  attendanceSummary: AttendanceSummary;
  isLoadingWishes: boolean;
  addWish: (payload: AddWishPayload) => Promise<void>;
  isMuted: boolean;
  toggleMute: () => void;
}

function InvitationPage({
  guestName,
  saveGuestName,
  wishes,
  topFiveLatestWishes,
  attendanceSummary,
  isLoadingWishes,
  addWish,
  isMuted,
  toggleMute,
}: InvitationPageProps) {
  const { section } = useParams<{ section?: string }>();
  const [searchParams] = useSearchParams();
  const queryGuestName = searchParams.get('to')?.trim() ?? '';
  const effectiveGuestName = queryGuestName || guestName;

  const isInvalidSection = Boolean(section && !SECTION_SLUG_TO_ID[section]);
  const targetSectionId = section ? SECTION_SLUG_TO_ID[section] ?? 'beranda' : 'beranda';

  const [displayedSectionId, setDisplayedSectionId] = useState(targetSectionId);
  const [doorRequest, setDoorRequest] = useState<DoorTransitionRequest | null>(null);

  const pageStageRef = useRef<HTMLDivElement | null>(null);
  const mainContainerRef = useRef<HTMLDivElement | null>(null);
  const transitionIdRef = useRef(0);
  const pendingSectionRef = useRef(targetSectionId);
  const isTransitionActiveRef = useRef(false);
  const hasSwappedRef = useRef(true);

  const canRenderInvitation = Boolean(effectiveGuestName) && !isInvalidSection;
  useLenisGsapReveal(canRenderInvitation, mainContainerRef, displayedSectionId);

  useEffect(() => {
    if (queryGuestName && queryGuestName !== guestName) {
      saveGuestName(queryGuestName);
    }
  }, [queryGuestName, guestName, saveGuestName]);

  // Prefetch ringan halaman menu lainnya saat idle agar perpindahan menu selalu instan
  useEffect(() => {
    if (!canRenderInvitation) return;
    const timer = window.setTimeout(() => {
      void loadCoupleProfileSection();
      void loadEventDetailsSection();
      void loadPreweddGallerySection();
      void loadWordsSection();
      void loadWishesLeaderboardSection();
    }, 800);
    return () => window.clearTimeout(timer);
  }, [canRenderInvitation]);

  useEffect(() => {
    if (!canRenderInvitation) return;
    if (
      targetSectionId === pendingSectionRef.current &&
      (isTransitionActiveRef.current || targetSectionId === displayedSectionId)
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      pendingSectionRef.current = targetSectionId;
      isTransitionActiveRef.current = false;
      hasSwappedRef.current = true;
      setDoorRequest(null);
      setDisplayedSectionId(targetSectionId);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const nextLabel = SECTION_ID_TO_LABEL[targetSectionId] ?? 'Undangan';
    pendingSectionRef.current = targetSectionId;

    // Jika pintu masih dalam fase menutup, cukup perbarui tujuan tanpa mengulang fase tutup
    if (isTransitionActiveRef.current && !hasSwappedRef.current) {
      setDoorRequest((prev) =>
        prev && prev.label !== nextLabel ? { ...prev, label: nextLabel } : prev,
      );
      return;
    }

    hasSwappedRef.current = false;
    isTransitionActiveRef.current = true;
    transitionIdRef.current += 1;
    setDoorRequest({ id: transitionIdRef.current, label: nextLabel });
  }, [canRenderInvitation, targetSectionId, displayedSectionId]);

  const handleDoorSwap = useCallback(() => {
    hasSwappedRef.current = true;
    const nextSectionId = pendingSectionRef.current;
    setDisplayedSectionId(nextSectionId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleDoorComplete = useCallback(() => {
    isTransitionActiveRef.current = false;
    setDoorRequest(null);
  }, []);

  if (!effectiveGuestName) {
    return <Navigate to="/" replace />;
  }

  if (isInvalidSection) {
    return <Navigate to="/undangan" replace />;
  }

  const renderActiveSection = () => {
    switch (displayedSectionId) {
      case 'mempelai':
        return <CoupleProfileSection />;
      case 'detail-acara':
        return <EventDetailsSection />;
      case 'galeri-prewedd':
        return <PreweddGallerySection />;
      case 'kata-kata':
        return <WordsSection />;
      case 'ucapan-doa':
        return (
          <WishesLeaderboardSection
            defaultGuestName={effectiveGuestName}
            topFiveLatestWishes={topFiveLatestWishes}
            allWishes={wishes}
            attendanceSummary={attendanceSummary}
            isLoading={isLoadingWishes}
            onAddWish={addWish}
          />
        );
      case 'terima-kasih':
        return (
          <footer
            id="terima-kasih"
            className="bg-kawung-pattern section-px relative flex min-h-dvh flex-1 flex-col justify-center overflow-hidden bg-[#120B06]/40 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(4.75rem,calc(env(safe-area-inset-bottom)+4rem))] text-center sm:pt-4 sm:pb-20"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.14),transparent_62%)]"
              aria-hidden="true"
            />
            <MelatiGarland className="garland-sway pointer-events-none absolute top-0 left-0 h-24 w-auto opacity-80 sm:h-36" />
            <MelatiGarland className="garland-sway garland-sway--alt pointer-events-none absolute top-0 right-0 h-24 w-auto -scale-x-100 opacity-80 sm:h-36" />
            <div className="relative mx-auto w-full max-w-[31rem]">
              <KeratonCard
                shape="arch"
                data-reveal="royal-card"
                className="px-5 pt-9 pb-6 sm:px-10 sm:pt-[clamp(1.75rem,4.5dvh,3.25rem)] sm:pb-[clamp(1.25rem,3dvh,2.25rem)]"
              >
                <GununganEmblem className="mx-auto mb-2.5 h-12 w-9 opacity-90 sm:mb-2 sm:h-[clamp(2.5rem,6dvh,3.75rem)] sm:w-auto" />
                <p className="text-[10px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase sm:text-xs sm:tracking-[0.3em]">
                  {WEDDING_CONFIG.thankYou.eyebrow}
                </p>
                <h2 className="mt-1.5 text-[clamp(1.35rem,min(5vw,3.6dvh),2.25rem)] font-semibold tracking-[0.03em] text-balance text-[#FAF4E8]">
                  {WEDDING_CONFIG.thankYou.title}
                </h2>
                <p className="text-foil mt-1 px-2 pb-0.5 font-script text-3xl leading-tight sm:mt-1 sm:text-[clamp(2rem,4.8dvh,3rem)]">
                  {WEDDING_CONFIG.thankYou.javaneseGreeting}
                </p>
                <BatikDivider className="my-2 !py-0.5 sm:my-2.5" />
                <p className="text-[13px] leading-relaxed text-balance text-[#FAF4E8]/85 sm:text-[clamp(0.875rem,1.8dvh,0.975rem)] sm:leading-relaxed">
                  {WEDDING_CONFIG.thankYou.message}
                </p>
                <div className="mt-4 border-t border-[#D4AF37]/20 pt-3.5 sm:mt-4 sm:pt-4">
                  <p className="text-foil font-display text-base font-semibold tracking-[0.05em] min-[390px]:text-lg sm:text-2xl sm:tracking-[0.06em]">
                    {WEDDING_CONFIG.couple.groom.fullName}{' '}
                    <span className="font-script text-2xl font-normal sm:text-3xl">&amp;</span>{' '}
                    {WEDDING_CONFIG.couple.bride.fullName}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed tracking-wider text-balance text-[#FAF4E8]/70 uppercase sm:mt-2 sm:text-xs">
                    {WEDDING_CONFIG.thankYou.familyNote.split(/(\(alm\.\))/i).map((part, idx) =>
                      /^\(alm\.\)$/i.test(part) ? (
                        <span key={idx} className="tracking-normal lowercase">
                          (alm.)
                        </span>
                      ) : (
                        <span key={idx}>{part}</span>
                      ),
                    )}
                  </p>
                  <p className="mt-1 text-[11px] text-[#FAF4E8]/55 sm:text-xs">{WEDDING_CONFIG.displayDate}</p>
                </div>
              </KeratonCard>
            </div>
          </footer>
        );
      case 'beranda':
      default:
        return <HeroCountdownSection guestName={effectiveGuestName} />;
    }
  };

  return (
    <div className="relative z-[1] flex min-h-dvh flex-col text-[#FAF4E8]">
      <div className="grain-overlay" aria-hidden="true" />

      <div ref={pageStageRef} className="flex flex-1 flex-col">
        <div
          ref={mainContainerRef}
          key={displayedSectionId}
          className="flex flex-1 flex-col"
        >
          <main className="flex flex-1 flex-col">
            <Suspense fallback={null}>{renderActiveSection()}</Suspense>
          </main>
        </div>
      </div>

      <MenuDoorTransition
        request={doorRequest}
        pageStageRef={pageStageRef}
        onSwapContent={handleDoorSwap}
        onComplete={handleDoorComplete}
      />

      <PageBottomNav
        links={NAV_LINKS}
        currentSectionId={targetSectionId}
        rightSlot={
          <MuteFloatingButton
            inline
            isMuted={isMuted}
            audioTitle={WEDDING_CONFIG.audio.title}
            audioArtist={WEDDING_CONFIG.audio.artist}
            onToggleMute={toggleMute}
          />
        }
      />
    </div>
  );
}

export function App() {
  const navigate = useNavigate();
  const {
    guestName,
    saveGuestName,
    wishes,
    topFiveLatestWishes,
    attendanceSummary,
    isLoadingWishes,
    addWish,
  } = useWeddingStorage();

  const { isMuted, startAudio, toggleMute } = useBackgroundAudio(WEDDING_CONFIG.audio.src);

  const handleEnterInvitation = (enteredName: string) => {
    saveGuestName(enteredName);
    startAudio();
    navigate('/undangan');
  };

  return (
    <>
      {/* Background foto utama untuk seluruh halaman */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#140D08]"
      >
        <img
          src={WEDDING_CONFIG.backgroundImage}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="h-full w-full scale-[1.02] object-cover object-[50%_28%]"
        />
        <div className="absolute inset-0 bg-[#140D08]/58" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(26,18,11,0.12)_0%,rgba(16,10,6,0.56)_100%)]" />
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <CoverGateRoute
              savedGuestName={guestName}
              onStartAudio={startAudio}
              onEnter={handleEnterInvitation}
            />
          }
        />
        <Route
          path="/tamu/:guestSlug"
          element={
            <CoverGateRoute
              savedGuestName={guestName}
              onStartAudio={startAudio}
              onEnter={handleEnterInvitation}
            />
          }
        />
        <Route
          path="/undangan/:section?"
          element={
            <InvitationPage
              guestName={guestName}
              saveGuestName={saveGuestName}
              wishes={wishes}
              topFiveLatestWishes={topFiveLatestWishes}
              attendanceSummary={attendanceSummary}
              isLoadingWishes={isLoadingWishes}
              addWish={addWish}
              isMuted={isMuted}
              toggleMute={toggleMute}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
