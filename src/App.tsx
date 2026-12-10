import { useEffect, useRef, useState } from 'react';
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { CoverGate } from './components/CoverGate';
import { CoupleProfileSection } from './components/CoupleProfileSection';
import { EventDetailsSection } from './components/EventDetailsSection';
import { HeroCountdownSection } from './components/HeroCountdownSection';
import {
  BatikDivider,
  GununganEmblem,
  KeratonCard,
  MelatiGarland,
} from './components/JavaneseOrnaments';
import { MuteFloatingButton } from './components/MuteFloatingButton';
import { PreweddGallerySection } from './components/PreweddGallerySection';
import { WishesLeaderboardSection } from './components/WishesLeaderboardSection';
import { WordsSection } from './components/WordsSection';
import { WEDDING_CONFIG } from './config/weddingConfig';
import { useBackgroundAudio } from './hooks/useBackgroundAudio';
import { useLenisGsapReveal } from './hooks/useLenisGsapReveal';
import {
  useWeddingStorage,
  type AddWishPayload,
  type AttendanceSummary,
} from './hooks/useWeddingStorage';
import type { WishEntry } from './types/wedding';

interface NavLinkItem {
  slug: string;
  path: string;
  sectionId: string;
  label: string;
}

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
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryGuestName = searchParams.get('to')?.trim() ?? '';
  const effectiveGuestName = queryGuestName || guestName;

  const isInvalidSection = Boolean(section && !SECTION_SLUG_TO_ID[section]);
  const targetSectionId = section ? SECTION_SLUG_TO_ID[section] ?? 'beranda' : 'beranda';

  const [activeSection, setActiveSection] = useState(targetSectionId);
  const mainContainerRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const hasMountedRef = useRef(false);

  const canRenderInvitation = Boolean(effectiveGuestName) && !isInvalidSection;
  const { scrollToSection } = useLenisGsapReveal(canRenderInvitation, mainContainerRef);

  useEffect(() => {
    if (queryGuestName && queryGuestName !== guestName) {
      saveGuestName(queryGuestName);
    }
  }, [queryGuestName, guestName, saveGuestName]);

  useEffect(() => {
    if (!canRenderInvitation) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (!section || targetSectionId === 'beranda') {
        window.scrollTo({ top: 0, behavior: 'instant' });
        setActiveSection('beranda');
        return;
      }
      const rafId = window.requestAnimationFrame(() => {
        setActiveSection(targetSectionId);
        scrollToSection(targetSectionId);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    setActiveSection(targetSectionId);
    scrollToSection(targetSectionId);
  }, [canRenderInvitation, section, targetSectionId, location.key, scrollToSection]);

  useEffect(() => {
    if (!canRenderInvitation) return;

    const elements = NAV_LINKS.map((link) => document.getElementById(link.sectionId)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [canRenderInvitation]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || window.innerWidth >= 768) return;

    const activeLink = nav.querySelector<HTMLAnchorElement>(
      `a[data-section-id="${activeSection}"]`,
    );
    if (!activeLink) return;

    const targetLeft =
      activeLink.offsetLeft - nav.clientWidth / 2 + activeLink.offsetWidth / 2;
    nav.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeSection]);

  if (!effectiveGuestName) {
    return <Navigate to="/" replace />;
  }

  if (isInvalidSection) {
    return <Navigate to="/undangan" replace />;
  }

  return (
    <div ref={mainContainerRef} className="relative z-[1] min-h-dvh text-[#FAF4E8]">
      <div className="grain-overlay" aria-hidden="true" />
      {/* Navigasi Responsif (Horizontal Scroll di HP dengan fade mask, Terpusat di Tablet/Desktop) */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/25 bg-[#140D08]/88 pt-[env(safe-area-inset-top)] shadow-[0_10px_30px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <nav
          ref={navRef}
          aria-label="Navigasi Undangan"
          className="no-scrollbar nav-scroll-mask mx-auto flex max-w-5xl snap-x snap-mandatory items-center gap-1.5 overflow-x-auto pl-[max(1.375rem,env(safe-area-inset-left))] pr-[max(1.375rem,env(safe-area-inset-right))] py-2 sm:gap-2 md:flex-wrap md:justify-center md:overflow-visible md:px-6 md:py-2.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <Link
                key={link.path}
                to={link.path}
                data-section-id={link.sectionId}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[40px] shrink-0 snap-center items-center gap-1.5 rounded-full border px-4 py-1.5 font-display text-[11px] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] md:min-h-[36px] ${
                  isActive
                    ? 'border-[#E5C366]/80 bg-gradient-to-b from-[#3A2814] to-[#26190D] text-[#F3D98B] shadow-[0_0_18px_rgba(212,175,55,0.22)]'
                    : 'border-transparent text-[#FAF4E8]/70 hover:border-[#D4AF37]/35 hover:text-[#E5C366]'
                }`}
              >
                {isActive && (
                  <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-[#E5C366]" />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main>
        {/* 1. Opening: Widodo & Wilujeng */}
        <HeroCountdownSection guestName={effectiveGuestName} />

        {/* 2. Pernikahan: Heni Widodo putra Bapak Sanidjo & Wilujeng putri Bapak Keman (Alm.) */}
        <CoupleProfileSection />

        {/* 3. Akad Nikah: 1 Januari 2027 jam 10.00 WIB, Jl. Karang Pucang No. 14 Sidorejo Tuban */}
        <EventDetailsSection />

        {/* 4. Gallery Foto */}
        <PreweddGallerySection />

        {/* 5. Kata-Kata */}
        <WordsSection />

        {/* Doa & Ucapan Tamu */}
        <WishesLeaderboardSection
          defaultGuestName={effectiveGuestName}
          topFiveLatestWishes={topFiveLatestWishes}
          allWishes={wishes}
          attendanceSummary={attendanceSummary}
          isLoading={isLoadingWishes}
          onAddWish={addWish}
        />
      </main>

      {/* 6. Ucapan Terima Kasih */}
      <footer
        id="terima-kasih"
        className="bg-kawung-pattern section-px relative scroll-mt-20 overflow-hidden border-t border-[#D4AF37]/25 bg-[#120B06]/40 pt-12 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.25rem))] text-center sm:pt-20 sm:pb-24"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.14),transparent_62%)]"
          aria-hidden="true"
        />
        <MelatiGarland className="garland-sway pointer-events-none absolute top-0 left-0 h-28 w-auto opacity-80 sm:h-44" />
        <MelatiGarland className="garland-sway garland-sway--alt pointer-events-none absolute top-0 right-0 h-28 w-auto -scale-x-100 opacity-80 sm:h-44" />
        <div className="relative mx-auto max-w-2xl">
          <KeratonCard
            shape="arch"
            data-reveal="royal-card"
            className="px-6 pt-12 pb-8 sm:px-12 sm:pt-20 sm:pb-12"
          >
            <GununganEmblem className="mx-auto mb-3.5 h-16 w-12 opacity-90 sm:mb-4 sm:h-20 sm:w-14" />
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D4AF37] uppercase sm:text-xs sm:tracking-[0.3em]">
              {WEDDING_CONFIG.thankYou.eyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.7rem,6vw,2.6rem)] font-semibold tracking-[0.03em] text-[#FAF4E8]">
              {WEDDING_CONFIG.thankYou.title}
            </h2>
            <p className="text-foil mt-2 px-2 pb-1 font-script text-4xl leading-tight sm:text-5xl">
              {WEDDING_CONFIG.thankYou.javaneseGreeting}
            </p>
            <BatikDivider className="my-4 sm:my-5" />
            <p className="text-sm leading-relaxed text-[#FAF4E8]/85 sm:text-base">
              {WEDDING_CONFIG.thankYou.message}
            </p>
            <div className="mt-6 border-t border-[#D4AF37]/20 pt-5 sm:mt-7 sm:pt-6">
              <p className="text-foil font-display text-xl font-semibold tracking-[0.06em] sm:text-2xl">
                {WEDDING_CONFIG.couple.groom.fullName}{' '}
                <span className="font-script text-3xl font-normal">&amp;</span>{' '}
                {WEDDING_CONFIG.couple.bride.fullName}
              </p>
              <p className="mt-2 text-xs tracking-wider text-[#FAF4E8]/70 uppercase">
                {WEDDING_CONFIG.thankYou.familyNote}
              </p>
              <p className="mt-1 text-xs text-[#FAF4E8]/55">{WEDDING_CONFIG.displayDate}</p>
            </div>
          </KeratonCard>
        </div>
      </footer>

      <MuteFloatingButton
        isMuted={isMuted}
        audioTitle={WEDDING_CONFIG.audio.title}
        audioArtist={WEDDING_CONFIG.audio.artist}
        onToggleMute={toggleMute}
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
