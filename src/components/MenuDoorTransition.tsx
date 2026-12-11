import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GununganEmblem } from './JavaneseOrnaments';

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

/**
 * Animasi transisi antar-menu seperti melangkah masuk melewati pintu gapura Keraton Jawa
 * (tanpa animasi membuka daun pintu):
 * 1. Bingkai pintu gapura terbuka muncul di depan sembari halaman lama melesap.
 * 2. Konten halaman diganti di balik kabut cahaya emas ambang pintu & scroll kembali ke atas.
 * 3. Kamera melaju lurus masuk melewati lengkungan pintu sementara halaman baru mendekat memenuhi layar.
 */
export function MenuDoorTransition({
  request,
  pageStageRef,
  onSwapContent,
  onComplete,
}: MenuDoorTransitionProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const lightSpillRef = useRef<HTMLDivElement | null>(null);
  const crestRef = useRef<HTMLDivElement | null>(null);

  const onSwapContentRef = useRef(onSwapContent);
  const onCompleteRef = useRef(onComplete);
  onSwapContentRef.current = onSwapContent;
  onCompleteRef.current = onComplete;

  const activeRequestId = request?.id ?? null;

  useLayoutEffect(() => {
    if (activeRequestId === null) return;

    const overlay = overlayRef.current;
    const portal = portalRef.current;
    const veil = veilRef.current;
    const lightSpill = lightSpillRef.current;
    const crest = crestRef.current;

    if (!overlay || !portal || !veil || !lightSpill || !crest) {
      return;
    }

    const pageStage = pageStageRef.current;

    gsap.killTweensOf([overlay, portal, veil, lightSpill, crest, pageStage]);

    // Posisi awal: gapura muncul di depan, siap dimasuki
    gsap.set(overlay, { opacity: 1 });
    gsap.set(portal, { scale: 0.72, opacity: 0, force3D: true });
    gsap.set(veil, { opacity: 0 });
    gsap.set(lightSpill, { opacity: 0, scale: 0.7, force3D: true });
    gsap.set(crest, { opacity: 0, scale: 0.88, y: 10, force3D: true });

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

    // FASE 1: Mendekati ambang pintu gapura (0.00s - 0.30s)
    tl.to(portal, { opacity: 1, duration: 0.14, ease: 'power1.out' }, 0)
      .to(portal, { scale: 1, duration: 0.3, ease: 'power3.out' }, 0)
      .to(veil, { opacity: 0.94, duration: 0.26, ease: 'power2.inOut' }, 0.04)
      .to(lightSpill, { opacity: 0.78, scale: 1.06, duration: 0.26, ease: 'power2.out' }, 0.06)
      .to(crest, { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.1);

    if (pageStage) {
      tl.to(
        pageStage,
        {
          scale: 1.08,
          opacity: 0.22,
          duration: 0.28,
          ease: 'power2.in',
          force3D: true,
        },
        0,
      );
    }

    // TITIK TENGAH (0.32s): Ganti konten menu di balik cahaya ambang pintu
    tl.call(
      () => {
        onSwapContentRef.current();
        const currentStage = pageStageRef.current;
        if (currentStage) {
          gsap.set(currentStage, {
            scale: 0.78,
            opacity: 0.15,
            transformOrigin: '50% 48%',
            force3D: true,
          });
        }
      },
      undefined,
      0.32,
    );

    // FASE 2: Melaju masuk menembus pintu gapura menuju halaman baru (0.38s - 0.96s)
    tl.to(
      crest,
      { opacity: 0, scale: 1.28, duration: 0.22, ease: 'power2.in' },
      0.38,
    )
      .to(
        veil,
        { opacity: 0, duration: 0.34, ease: 'power2.out' },
        0.38,
      )
      .to(
        lightSpill,
        { opacity: 0, scale: 2.4, duration: 0.48, ease: 'power2.out' },
        0.4,
      )
      .to(
        portal,
        {
          scale: 4.2,
          duration: 0.58,
          ease: 'power3.in',
          force3D: true,
        },
        0.38,
      )
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.74,
      );

    // Halaman baru mendekat dari dalam pintu hingga memenuhi layar
    tl.call(
      () => {
        const currentStage = pageStageRef.current;
        if (currentStage) {
          enterStageTween?.kill();
          enterStageTween = gsap.to(currentStage, {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            force3D: true,
          });
        }
      },
      undefined,
      0.36,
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
      {/* Kabut cahaya gelap-emas tipis saat pergantian halaman tepat di ambang pintu */}
      <div
        ref={veilRef}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_48%,rgba(34,21,11,0.88)_0%,rgba(16,10,6,0.97)_75%)]"
      />

      {/* Portal Pintu Gapura Keraton terbuka yang membesar seolah kamera masuk melewatinya */}
      <div
        ref={portalRef}
        className="door-portal relative flex h-full w-full items-center justify-center will-change-transform"
      >
        {/* Pancaran cahaya keemasan di dalam lengkungan pintu */}
        <div
          ref={lightSpillRef}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_36%_56%_at_50%_50%,rgba(251,232,166,0.42)_0%,rgba(212,175,55,0.16)_44%,transparent_74%)] will-change-transform"
        />

        {/* Dinding & Kusen Pintu Gapura dengan lubang tengah transparan (evenodd) */}
        <svg
          viewBox="0 0 800 1000"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="portal-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF2BF" />
              <stop offset="45%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8C6518" />
            </linearGradient>
            <radialGradient id="portal-wall" cx="50%" cy="48%" r="72%">
              <stop offset="0%" stopColor="#26170C" />
              <stop offset="55%" stopColor="#170E08" />
              <stop offset="100%" stopColor="#0D0804" />
            </radialGradient>
          </defs>

          {/* Dinding sogan dengan potongan lubang pintu melengkung di tengah */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M -2400 -2400 H 3200 V 3400 H -2400 Z M 125 948 V 365 C 125 215 255 156 400 104 C 545 156 675 215 675 365 V 948 Z"
            fill="url(#portal-wall)"
          />

          {/* Bingkai luar ukiran emas ganda */}
          <path
            d="M 103 956 V 360 C 103 198 242 135 400 80 C 558 135 697 198 697 360 V 956"
            stroke="#D4AF37"
            strokeOpacity="0.38"
            strokeWidth="2.4"
          />

          {/* Kusen emas utama tepat di tepi lubang pintu */}
          <path
            d="M 125 948 V 365 C 125 215 255 156 400 104 C 545 156 675 215 675 365 V 948 Z"
            stroke="url(#portal-gold)"
            strokeWidth="5"
          />

          {/* Pilar kiri & kanan */}
          <line x1="76" y1="220" x2="76" y2="964" stroke="#D4AF37" strokeOpacity="0.28" strokeWidth="2" />
          <line x1="724" y1="220" x2="724" y2="964" stroke="#D4AF37" strokeOpacity="0.28" strokeWidth="2" />

          {/* Garis ambang bawah */}
          <line x1="60" y1="956" x2="740" y2="956" stroke="url(#portal-gold)" strokeOpacity="0.65" strokeWidth="3" />

          {/* Mahkota puncak gapura */}
          <g transform="translate(400 78)">
            <path d="M 0 -22 L 15 0 L 0 22 L -15 0 Z" fill="#1C1109" stroke="url(#portal-gold)" strokeWidth="2.4" />
            <circle cx="0" cy="0" r="4.5" fill="#FBE8A6" />
            <line x1="-58" y1="0" x2="-22" y2="0" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1.5" />
            <line x1="22" y1="0" x2="58" y2="0" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1.5" />
          </g>
        </svg>

        {/* Medali Gunungan & nama menu tujuan di tengah ambang pintu */}
        <div
          ref={crestRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <GununganEmblem className="h-12 w-9 drop-shadow-[0_0_18px_rgba(212,175,55,0.5)] sm:h-16 sm:w-12" />
          <p className="mt-2 text-[9.5px] font-semibold tracking-[0.36em] text-[#D4AF37]/85 uppercase sm:text-[11px]">
            Memasuki
          </p>
          <p className="text-foil mt-1 font-display text-lg font-semibold tracking-[0.14em] uppercase sm:text-2xl">
            {request.label}
          </p>
        </div>
      </div>
    </div>
  );
}
