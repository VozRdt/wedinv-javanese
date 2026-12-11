import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GununganEmblem, KawungMark } from './JavaneseOrnaments';

export interface DoorTransitionRequest {
  id: number;
  label: string;
}

interface MenuDoorTransitionProps {
  request: DoorTransitionRequest | null;
  pageStageRef: RefObject<HTMLDivElement | null>;
  onSwapContent: () => void;
  onComplete: () => void;
}

function DoorKnocker({ side }: { side: 'left' | 'right' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-[54%] z-20 -translate-y-1/2 ${
        side === 'left' ? 'right-2.5 sm:right-5' : 'left-2.5 sm:left-5'
      }`}
    >
      <svg
        viewBox="0 0 44 64"
        fill="none"
        className="h-12 w-8 drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)] sm:h-16 sm:w-11"
      >
        <defs>
          <linearGradient id={`door-brass-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF2BF" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#7A5612" />
          </linearGradient>
        </defs>
        {/* Pelat bunga kawung / padma */}
        <circle
          cx="22"
          cy="22"
          r="15"
          fill="#21140B"
          stroke={`url(#door-brass-${side})`}
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r="10"
          fill="none"
          stroke="#E5C366"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        <circle cx="22" cy="22" r="4.5" fill={`url(#door-brass-${side})`} />
        {/* Cincin ketukan pintu */}
        <circle
          cx="22"
          cy="42"
          r="12"
          fill="none"
          stroke={`url(#door-brass-${side})`}
          strokeWidth="3.4"
        />
        <circle
          cx="22"
          cy="42"
          r="12"
          fill="none"
          stroke="#FFF5CC"
          strokeOpacity="0.4"
          strokeWidth="0.9"
        />
        {/* Pengait cincin */}
        <rect
          x="19.5"
          y="23"
          width="5"
          height="10"
          rx="2.5"
          fill={`url(#door-brass-${side})`}
        />
      </svg>
    </div>
  );
}

function DoorLeafPanel({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';

  return (
    <div
      className={`door-leaf door-leaf--${side} bg-kawung-pattern relative h-full w-full overflow-hidden`}
      data-door-leaf={side}
    >
      {/* Serat kayu jati sogan & kilau tepi */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isLeft
            ? 'bg-gradient-to-r from-[#120B06] via-[#26170C] to-[#342011]'
            : 'bg-gradient-to-l from-[#120B06] via-[#26170C] to-[#342011]'
        }`}
      />
      <div
        aria-hidden="true"
        className="door-wood-grain pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Bingkai panel ukiran gebyok atas & bawah */}
      <div
        className={`relative flex h-full w-full flex-col justify-between gap-3 py-6 sm:gap-5 sm:py-10 ${
          isLeft
            ? 'pr-2.5 pl-4 sm:pr-5 sm:pl-10'
            : 'pr-4 pl-2.5 sm:pr-10 sm:pl-5'
        }`}
      >
        {/* Panel Atas Melengkung (membentuk gapura saat kedua daun pintu tertutup) */}
        <div
          className={`relative flex-1 border border-[#D4AF37]/45 bg-gradient-to-b from-[#1D120A]/85 via-[#150C06]/90 to-[#1A1008]/85 shadow-[inset_0_0_28px_rgba(0,0,0,0.85)] ${
            isLeft
              ? 'rounded-tl-md rounded-tr-[6.5rem] rounded-b-sm sm:rounded-tr-[13rem]'
              : 'rounded-tl-[6.5rem] rounded-tr-md rounded-b-sm sm:rounded-tl-[13rem]'
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-[inherit] border border-[#D4AF37]/20 sm:inset-[10px]"
          />
          {/* Ornamen kawung halus di tengah panel atas */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-55">
            <div className="flex flex-col items-center gap-3">
              <span className="h-8 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent sm:h-14" />
              <KawungMark size={24} className="sm:h-8 sm:w-8" />
              <span className="h-8 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent sm:h-14" />
            </div>
          </div>
        </div>

        {/* Sabuk tengah ukiran */}
        <div className="flex items-center justify-center gap-2 py-0.5 opacity-75">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/55 to-transparent" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#E5C366]/80 bg-[#2C1B0E]" />
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/55 to-transparent" />
        </div>

        {/* Panel Bawah */}
        <div className="relative h-[32%] rounded-sm border border-[#D4AF37]/40 bg-gradient-to-b from-[#1A1008]/90 to-[#110A05]/95 shadow-[inset_0_0_24px_rgba(0,0,0,0.85)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-[2px] border border-[#D4AF37]/18 sm:inset-[10px]"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-45">
            <KawungMark size={18} />
          </div>
        </div>
      </div>

      {/* Lis emas vertikal pada tepi pertemuan pintu */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 w-[2px] bg-gradient-to-b from-[#7C5A12]/40 via-[#E5C366]/80 to-[#7C5A12]/40 ${
          isLeft ? 'right-0' : 'left-0'
        }`}
      />

      {/* Pegangan & cincin ketukan pintu kuningan */}
      <DoorKnocker side={side} />

      {/* Bayangan 3D dinamis saat daun pintu berputar membuka ke dalam */}
      <div
        data-door-shade={side}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#070402] opacity-0"
      />
    </div>
  );
}

/**
 * Animasi transisi antar-menu bergaya pintu gebyok Keraton Jawa:
 * 1. Kedua daun pintu menutup singkat di atas halaman lama.
 * 2. Konten halaman diganti di balik pintu tertutup & scroll kembali ke atas.
 * 3. Kedua daun pintu membuka ke dalam secara 3D memancarkan cahaya keemasan.
 * 4. Kamera melaju masuk menembus kusen pintu menuju halaman menu baru.
 */
export function MenuDoorTransition({
  request,
  pageStageRef,
  onSwapContent,
  onComplete,
}: MenuDoorTransitionProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const leftLeafRef = useRef<HTMLDivElement | null>(null);
  const rightLeafRef = useRef<HTMLDivElement | null>(null);
  const crestRef = useRef<HTMLDivElement | null>(null);
  const seamGlowRef = useRef<HTMLDivElement | null>(null);
  const lightSpillRef = useRef<HTMLDivElement | null>(null);

  const onSwapContentRef = useRef(onSwapContent);
  const onCompleteRef = useRef(onComplete);
  onSwapContentRef.current = onSwapContent;
  onCompleteRef.current = onComplete;

  const activeRequestId = request?.id ?? null;

  useLayoutEffect(() => {
    if (activeRequestId === null) return;

    const overlay = overlayRef.current;
    const portal = portalRef.current;
    const frame = frameRef.current;
    const leftLeaf = leftLeafRef.current;
    const rightLeaf = rightLeafRef.current;
    const crest = crestRef.current;
    const seamGlow = seamGlowRef.current;
    const lightSpill = lightSpillRef.current;

    if (!overlay || !portal || !frame || !leftLeaf || !rightLeaf || !crest || !seamGlow || !lightSpill) {
      return;
    }

    const leftShade = leftLeaf.querySelector<HTMLElement>('[data-door-shade="left"]');
    const rightShade = rightLeaf.querySelector<HTMLElement>('[data-door-shade="right"]');
    const pageStage = pageStageRef.current;

    const isMobile = window.matchMedia('(max-width: 639px)').matches;
    const perspective = isMobile ? 1050 : 1450;

    gsap.killTweensOf([
      overlay,
      portal,
      frame,
      leftLeaf,
      rightLeaf,
      crest,
      seamGlow,
      lightSpill,
      leftShade,
      rightShade,
      pageStage,
    ]);

    // Posisi awal sebelum pintu menutup
    gsap.set(overlay, { opacity: 1 });
    gsap.set(portal, { scale: 1.16, opacity: 0, force3D: true });
    gsap.set(frame, { opacity: 1 });
    gsap.set(leftLeaf, {
      transformOrigin: '0% 50%',
      transformPerspective: perspective,
      rotateY: 96,
      force3D: true,
    });
    gsap.set(rightLeaf, {
      transformOrigin: '100% 50%',
      transformPerspective: perspective,
      rotateY: -96,
      force3D: true,
    });
    if (leftShade) gsap.set(leftShade, { opacity: 0.45 });
    if (rightShade) gsap.set(rightShade, { opacity: 0.45 });
    gsap.set(crest, { opacity: 0, scale: 0.86, y: 8, force3D: true });
    gsap.set(seamGlow, { opacity: 0, scaleY: 0.25, force3D: true });
    gsap.set(lightSpill, { opacity: 0, scaleX: 0.08, force3D: true });

    let enterStageTween: gsap.core.Tween | null = null;

    const tl = gsap.timeline({
      onComplete: () => {
        if (pageStageRef.current) {
          gsap.set(pageStageRef.current, { clearProps: 'transform,opacity' });
        }
        ScrollTrigger.refresh();
        onCompleteRef.current();
      },
    });

    // FASE 1: Daun pintu menutup cepat di atas halaman lama (0.00s - 0.30s)
    tl.to(portal, { opacity: 1, duration: 0.09, ease: 'power1.out' }, 0)
      .to(portal, { scale: 1, duration: 0.3, ease: 'power3.out' }, 0)
      .to(leftLeaf, { rotateY: 0, duration: 0.3, ease: 'power3.inOut' }, 0)
      .to(rightLeaf, { rotateY: 0, duration: 0.3, ease: 'power3.inOut' }, 0);

    if (leftShade) tl.to(leftShade, { opacity: 0, duration: 0.28, ease: 'power2.out' }, 0);
    if (rightShade) tl.to(rightShade, { opacity: 0, duration: 0.28, ease: 'power2.out' }, 0);

    if (pageStage) {
      tl.to(
        pageStage,
        {
          scale: 0.94,
          opacity: 0.55,
          duration: 0.28,
          ease: 'power2.in',
          force3D: true,
        },
        0,
      );
    }

    // Lambang gunungan & judul menu tujuan muncul saat pintu bertemu di tengah
    tl.to(
      crest,
      { opacity: 1, scale: 1, y: 0, duration: 0.18, ease: 'power2.out' },
      0.16,
    ).to(
      seamGlow,
      { opacity: 0.95, scaleY: 1, duration: 0.18, ease: 'power2.out' },
      0.24,
    );

    // TITIK TENGAH (0.32s): Pintu tertutup penuh -> ganti konten menu di baliknya
    tl.call(
      () => {
        onSwapContentRef.current();
        const currentStage = pageStageRef.current;
        if (currentStage) {
          gsap.set(currentStage, {
            scale: 0.82,
            opacity: 0.28,
            transformOrigin: '50% 48%',
            force3D: true,
          });
        }
      },
      undefined,
      0.32,
    );

    // FASE 2: Pintu membuka lebar ke dalam secara 3D (0.42s - 1.06s)
    tl.to(
      crest,
      { opacity: 0, scale: 1.12, y: -6, duration: 0.2, ease: 'power2.in' },
      0.4,
    )
      .to(
        lightSpill,
        { opacity: 0.85, scaleX: 1.4, duration: 0.28, ease: 'power2.out' },
        0.42,
      )
      .to(
        lightSpill,
        { opacity: 0, scaleX: 2.8, duration: 0.42, ease: 'power2.in' },
        0.66,
      )
      .to(seamGlow, { opacity: 0, duration: 0.24, ease: 'power2.in' }, 0.48)
      .to(
        leftLeaf,
        {
          rotateY: 104,
          duration: 0.66,
          ease: 'power3.inOut',
        },
        0.42,
      )
      .to(
        rightLeaf,
        {
          rotateY: -104,
          duration: 0.66,
          ease: 'power3.inOut',
        },
        0.42,
      );

    if (leftShade) {
      tl.to(leftShade, { opacity: 0.56, duration: 0.56, ease: 'power2.inOut' }, 0.44);
    }
    if (rightShade) {
      tl.to(rightShade, { opacity: 0.56, duration: 0.56, ease: 'power2.inOut' }, 0.44);
    }

    // FASE 3: Melangkah masuk melewati pintu ke halaman baru (0.56s - 1.24s)
    tl.to(
      portal,
      {
        scale: 2.45,
        duration: 0.68,
        ease: 'power3.in',
        force3D: true,
      },
      0.56,
    ).to(
      overlay,
      {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
      },
      0.94,
    );

    // Halaman baru maju dari dalam ruang di balik pintu hingga memenuhi layar
    tl.call(
      () => {
        const currentStage = pageStageRef.current;
        if (currentStage) {
          enterStageTween?.kill();
          enterStageTween = gsap.to(currentStage, {
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            force3D: true,
          });
        }
      },
      undefined,
      0.5,
    );

    return () => {
      enterStageTween?.kill();
      tl.kill();
    };
  }, [activeRequestId, pageStageRef]);

  // Bersihkan transform bila komponen di-unmount mendadak
  useEffect(() => {
    const stageEl = pageStageRef.current;
    return () => {
      if (stageEl) {
        gsap.set(stageEl, { clearProps: 'transform,opacity' });
      }
    };
  }, [pageStageRef]);

  if (!request) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden select-none"
    >
      {/* Portal pintu yang akan membesar seakan kamera masuk melewati ambang pintu */}
      <div ref={portalRef} className="door-portal relative h-full w-full will-change-transform">
        {/* Pancaran cahaya hangat keemasan dari dalam ruangan saat pintu mulai terbuka */}
        <div
          ref={lightSpillRef}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_38%_80%_at_50%_50%,rgba(251,232,166,0.52)_0%,rgba(212,175,55,0.22)_42%,transparent_76%)] will-change-transform"
        />

        {/* Panggung 3D untuk sepasang daun pintu gebyok */}
        <div className="door-stage relative h-full w-full">
          <div
            ref={leftLeafRef}
            className="absolute inset-y-0 left-0 w-[50.2%] will-change-transform"
          >
            <DoorLeafPanel side="left" />
          </div>
          <div
            ref={rightLeafRef}
            className="absolute inset-y-0 right-0 w-[50.2%] will-change-transform"
          >
            <DoorLeafPanel side="right" />
          </div>
        </div>

        {/* Garis cahaya keemasan di celah pertemuan dua daun pintu */}
        <div
          ref={seamGlowRef}
          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFF0B8] to-transparent shadow-[0_0_24px_6px_rgba(243,217,139,0.75)] will-change-transform"
        />

        {/* Kusen / Bingkai Gapura Keraton (tengah berlubang transparan agar halaman baru terlihat) */}
        <div ref={frameRef} className="pointer-events-none absolute inset-0 z-20">
          {/* Pilar kiri & kanan */}
          <div className="absolute inset-y-0 left-0 w-3 border-r border-[#D4AF37]/45 bg-gradient-to-r from-[#0C0704] via-[#21140B] to-[#160D07] shadow-[6px_0_24px_rgba(0,0,0,0.8)] sm:w-8" />
          <div className="absolute inset-y-0 right-0 w-3 border-l border-[#D4AF37]/45 bg-gradient-to-l from-[#0C0704] via-[#21140B] to-[#160D07] shadow-[-6px_0_24px_rgba(0,0,0,0.8)] sm:w-8" />
          {/* Ambang atas dengan mahkota kawung */}
          <div className="absolute inset-x-0 top-0 flex h-5 items-center justify-center border-b border-[#D4AF37]/45 bg-gradient-to-b from-[#0C0704] via-[#22150B] to-[#170E07] shadow-[0_8px_24px_rgba(0,0,0,0.82)] sm:h-9">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]/70 sm:w-32" />
            <span className="mx-2.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#1B1109] sm:h-7 sm:w-7">
              <KawungMark size={13} />
            </span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]/70 sm:w-32" />
          </div>
          {/* Ambang bawah tipis */}
          <div className="absolute inset-x-0 bottom-0 h-2 border-t border-[#D4AF37]/35 bg-[#120B06] sm:h-3" />
        </div>

        {/* Medali Gunungan & nama menu tujuan di tengah pintu saat tertutup */}
        <div
          ref={crestRef}
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <div className="flex flex-col items-center rounded-2xl border border-[#D4AF37]/40 bg-[#160D07]/88 px-6 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_28px_rgba(212,175,55,0.22)] backdrop-blur-md sm:px-8 sm:py-5">
            <GununganEmblem className="h-12 w-9 drop-shadow-[0_0_16px_rgba(212,175,55,0.45)] sm:h-16 sm:w-12" />
            <p className="mt-2 text-[9.5px] font-semibold tracking-[0.34em] text-[#D4AF37]/85 uppercase sm:text-[11px]">
              Memasuki
            </p>
            <p className="text-foil mt-1 font-display text-lg font-semibold tracking-[0.14em] uppercase sm:text-2xl">
              {request.label}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
