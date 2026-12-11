import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GununganWayang } from './JavaneseOrnaments';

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

// Siluet Gunungan Wayang (Kayon) simetris pada viewBox 0 0 800 1000
const GUNUNGAN_PORTAL_PATH =
  'M 400 72 C 335 168 196 296 138 468 C 88 618 106 762 162 850 C 202 914 282 942 400 946 C 518 942 598 914 638 850 C 694 762 712 618 662 468 C 604 296 465 168 400 72 Z';

const GUNUNGAN_OUTER_HALO_PATH =
  'M 400 48 C 325 154 176 286 114 464 C 60 622 80 774 142 868 C 186 936 274 966 400 970 C 526 966 614 936 658 868 C 720 774 740 622 686 464 C 624 286 475 154 400 48 Z';

/**
 * Animasi transisi antar-menu bergaya Gunungan Wayang (Kayon):
 * 1. Siluet & ornamen Gunungan Wayang muncul di depan dengan kilau keemasan.
 * 2. Konten halaman diganti di balik cahaya emas Gunungan & scroll kembali ke atas.
 * 3. Kamera melaju masuk menembus siluet Gunungan menuju halaman menu baru.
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

    // Posisi awal: Gunungan Wayang muncul dari kejauhan siap dimasuki
    gsap.set(overlay, { opacity: 1 });
    gsap.set(portal, { scale: 0.68, opacity: 0, force3D: true });
    gsap.set(veil, { opacity: 0 });
    gsap.set(lightSpill, { opacity: 0, scale: 0.68, force3D: true });
    gsap.set(crest, { opacity: 0, scale: 0.84, y: 12, force3D: true });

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

    // FASE 1: Gunungan Wayang muncul & mendekat di tengah layar (0.00s - 0.32s)
    tl.to(portal, { opacity: 1, duration: 0.14, ease: 'power1.out' }, 0)
      .to(portal, { scale: 1, duration: 0.32, ease: 'power3.out' }, 0)
      .to(veil, { opacity: 0.94, duration: 0.26, ease: 'power2.inOut' }, 0.04)
      .to(lightSpill, { opacity: 0.84, scale: 1.08, duration: 0.28, ease: 'power2.out' }, 0.06)
      .to(crest, { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: 'power2.out' }, 0.1);

    if (pageStage) {
      tl.to(
        pageStage,
        {
          scale: 1.08,
          opacity: 0.2,
          duration: 0.28,
          ease: 'power2.in',
          force3D: true,
        },
        0,
      );
    }

    // TITIK TENGAH (0.34s): Ganti konten menu di balik Gunungan Wayang
    tl.call(
      () => {
        onSwapContentRef.current();
        const currentStage = pageStageRef.current;
        if (currentStage) {
          gsap.set(currentStage, {
            scale: 0.78,
            opacity: 0.15,
            transformOrigin: '50% 50%',
            force3D: true,
          });
        }
      },
      undefined,
      0.34,
    );

    // FASE 2: Melaju masuk menembus siluet Gunungan Wayang menuju halaman baru (0.40s - 1.00s)
    tl.to(
      crest,
      { opacity: 0, scale: 1.45, duration: 0.26, ease: 'power2.in' },
      0.4,
    )
      .to(
        veil,
        { opacity: 0, duration: 0.34, ease: 'power2.out' },
        0.4,
      )
      .to(
        lightSpill,
        { opacity: 0, scale: 2.6, duration: 0.5, ease: 'power2.out' },
        0.42,
      )
      .to(
        portal,
        {
          scale: 5.8,
          duration: 0.6,
          ease: 'power3.in',
          force3D: true,
        },
        0.4,
      )
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.78,
      );

    // Halaman baru mendekat dari dalam Gunungan hingga memenuhi layar
    tl.call(
      () => {
        const currentStage = pageStageRef.current;
        if (currentStage) {
          enterStageTween?.kill();
          enterStageTween = gsap.to(currentStage, {
            scale: 1,
            opacity: 1,
            duration: 0.62,
            ease: 'power3.out',
            force3D: true,
          });
        }
      },
      undefined,
      0.38,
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
      {/* Kabut sogan-emas saat pergantian konten tepat di tengah Gunungan */}
      <div
        ref={veilRef}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_68%_at_50%_52%,rgba(38,23,11,0.88)_0%,rgba(14,9,5,0.97)_75%)]"
      />

      {/* Portal Gunungan Wayang yang membesar seolah kamera melaju masuk ke dalamnya */}
      <div
        ref={portalRef}
        className="gunungan-portal relative flex h-full w-full items-center justify-center will-change-transform"
      >
        {/* Pancaran cahaya keemasan dari jantung Gunungan */}
        <div
          ref={lightSpillRef}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_36%_54%_at_50%_54%,rgba(251,232,166,0.46)_0%,rgba(212,175,55,0.18)_44%,transparent_74%)] will-change-transform"
        />

        {/* Dinding gelap dengan potongan siluet Gunungan Wayang berbingkai emas & sulur */}
        <svg
          viewBox="0 0 800 1000"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="gp-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF2BF" />
              <stop offset="45%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8C6518" />
            </linearGradient>
            <radialGradient id="gp-wall" cx="50%" cy="54%" r="72%">
              <stop offset="0%" stopColor="#26170C" />
              <stop offset="55%" stopColor="#160D07" />
              <stop offset="100%" stopColor="#0C0704" />
            </radialGradient>
          </defs>

          {/* Latar sogan dengan lubang siluet Gunungan Wayang di tengah (evenodd) */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d={`M -2400 -2400 H 3200 V 3400 H -2400 Z ${GUNUNGAN_PORTAL_PATH}`}
            fill="url(#gp-wall)"
          />

          {/* Garis halo luar Gunungan */}
          <path
            d={GUNUNGAN_OUTER_HALO_PATH}
            stroke="#D4AF37"
            strokeOpacity="0.38"
            strokeWidth="2.4"
          />

          {/* Bingkai emas utama siluet Gunungan Wayang */}
          <path
            d={GUNUNGAN_PORTAL_PATH}
            stroke="url(#gp-gold)"
            strokeWidth="5.5"
          />

          {/* Ornamen sulur khas tepi Gunungan Wayang di kiri & kanan */}
          <path
            d="M 106 520 C 74 548 76 592 104 614 M 694 520 C 726 548 724 592 696 614 M 156 346 C 122 374 124 414 152 434 M 644 346 C 678 374 676 414 648 434 M 112 710 C 84 738 88 776 118 796 M 688 710 C 716 738 712 776 682 796"
            stroke="url(#gp-gold)"
            strokeOpacity="0.72"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Puncak mustika / mahkota Gunungan */}
          <circle cx="400" cy="48" r="8" fill="#FBE8A6" />
          <path
            d="M 400 22 L 410 48 L 400 66 L 390 48 Z"
            fill="#1D1108"
            stroke="url(#gp-gold)"
            strokeWidth="2"
          />

          {/* Tangkai & umpak dasar Gunungan */}
          <path
            d="M 394 946 H 406 V 1040 H 394 Z"
            fill="url(#gp-gold)"
            fillOpacity="0.65"
          />
          <line
            x1="280"
            y1="974"
            x2="520"
            y2="974"
            stroke="url(#gp-gold)"
            strokeOpacity="0.5"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Wayang Gunungan & judul menu tujuan di jantung siluet */}
        <div
          ref={crestRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pt-4 text-center will-change-transform"
        >
          <GununganWayang className="h-36 w-auto opacity-95 drop-shadow-[0_0_26px_rgba(212,175,55,0.45)] sm:h-48" />
          <p className="mt-2 text-[9.5px] font-semibold tracking-[0.36em] text-[#D4AF37]/90 uppercase sm:text-[11px]">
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
