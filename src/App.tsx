import { useEffect, useRef, useState } from 'react';
import { CoverGate } from './components/CoverGate';
import { CoupleProfileSection } from './components/CoupleProfileSection';
import { EventDetailsSection } from './components/EventDetailsSection';
import { HeroCountdownSection } from './components/HeroCountdownSection';
import { BatikDivider, GununganEmblem, KeratonCard } from './components/JavaneseOrnaments';
import { MuteFloatingButton } from './components/MuteFloatingButton';
import { PreweddGallerySection } from './components/PreweddGallerySection';
import { WishesLeaderboardSection } from './components/WishesLeaderboardSection';
import { WordsSection } from './components/WordsSection';
import { WEDDING_CONFIG } from './config/weddingConfig';
import { useBackgroundAudio } from './hooks/useBackgroundAudio';
import { useLenisGsapReveal } from './hooks/useLenisGsapReveal';
import { useWeddingStorage } from './hooks/useWeddingStorage';

const NAV_LINKS = [
  { href: '#beranda', label: 'Opening' },
  { href: '#mempelai', label: 'Pernikahan' },
  { href: '#detail-acara', label: 'Akad Nikah' },
  { href: '#galeri-prewedd', label: 'Gallery' },
  { href: '#kata-kata', label: 'Kata-Kata' },
  { href: '#ucapan-doa', label: 'Doa & Ucapan' },
  { href: '#terima-kasih', label: 'Terima Kasih' },
];

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeSection, setActiveSection] = useState('#beranda');
  const mainContainerRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const {
    guestName,
    saveGuestName,
    wishes,
    topFiveLatestWishes,
    attendanceSummary,
    addWish,
  } = useWeddingStorage();

  const { isMuted, startAudio, toggleMute } = useBackgroundAudio(WEDDING_CONFIG.audio.src);
  useLenisGsapReveal(hasEntered, mainContainerRef);

  useEffect(() => {
    if (!hasEntered) return;

    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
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
  }, [hasEntered]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || window.innerWidth >= 768) return;

    const activeLink = nav.querySelector<HTMLAnchorElement>(`a[href="${activeSection}"]`);
    if (!activeLink) return;

    const targetLeft =
      activeLink.offsetLeft - nav.clientWidth / 2 + activeLink.offsetWidth / 2;
    nav.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeSection]);

  const handleEnterInvitation = (enteredName: string) => {
    saveGuestName(enteredName);
    startAudio();
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (!hasEntered) {
    return <CoverGate initialGuestName={guestName} onEnter={handleEnterInvitation} />;
  }

  return (
    <div ref={mainContainerRef} className="min-h-dvh bg-[#1A120B] text-[#FAF4E8]">
      {/* Navigasi Responsif (Horizontal Scroll di HP dengan fade mask, Terpusat di Tablet/Desktop) */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/20 bg-[#1A120B]/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <nav
          ref={navRef}
          aria-label="Navigasi Undangan"
          className="no-scrollbar nav-scroll-mask mx-auto flex max-w-5xl snap-x snap-mandatory items-center gap-2 overflow-x-auto px-[max(1rem,env(safe-area-inset-left))] py-2 md:flex-wrap md:justify-center md:overflow-visible md:px-4 md:py-2.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[40px] shrink-0 snap-center items-center rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wider whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] md:min-h-[36px] ${
                  isActive
                    ? 'border-[#E5C366] bg-[#332214] text-[#F3D98B] shadow-[0_0_16px_rgba(212,175,55,0.2)]'
                    : 'border-[#D4AF37]/25 bg-[#23170E]/80 text-[#FAF4E8]/85 hover:border-[#D4AF37] hover:text-[#E5C366]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </header>

      <main>
        {/* 1. Opening: Widodo & Wilujeng */}
        <HeroCountdownSection guestName={guestName} />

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
          defaultGuestName={guestName}
          topFiveLatestWishes={topFiveLatestWishes}
          allWishes={wishes}
          attendanceSummary={attendanceSummary}
          onAddWish={addWish}
        />
      </main>

      {/* 6. Ucapan Terima Kasih */}
      <footer
        id="terima-kasih"
        className="scroll-mt-20 border-t border-[#D4AF37]/25 bg-[#120B06] px-4 pt-14 pb-[max(6rem,calc(env(safe-area-inset-bottom)+4.5rem))] text-center sm:pt-20 sm:pb-24"
      >
        <div className="mx-auto max-w-2xl">
          <KeratonCard data-reveal="royal-card" className="px-5 py-9 sm:px-10 sm:py-12">
            <GununganEmblem className="mx-auto mb-3.5 h-16 w-12 opacity-90 sm:mb-4 sm:h-20 sm:w-14" />
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D4AF37] uppercase sm:text-xs sm:tracking-[0.3em]">
              {WEDDING_CONFIG.thankYou.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#FAF4E8] sm:text-4xl">
              {WEDDING_CONFIG.thankYou.title}
            </h2>
            <p className="mt-2 font-serif text-lg italic text-[#F3D98B] sm:text-xl">
              {WEDDING_CONFIG.thankYou.javaneseGreeting}
            </p>
            <BatikDivider className="my-4 sm:my-5" />
            <p className="text-sm leading-relaxed text-[#FAF4E8]/85 sm:text-base">
              {WEDDING_CONFIG.thankYou.message}
            </p>
            <div className="mt-6 border-t border-[#D4AF37]/20 pt-5 sm:mt-7 sm:pt-6">
              <p className="font-display text-xl font-semibold text-[#F3D98B] sm:text-2xl">
                {WEDDING_CONFIG.couple.groom.fullName} &amp; {WEDDING_CONFIG.couple.bride.fullName}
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
        onToggleMute={toggleMute}
      />
    </div>
  );
}

export default App;
