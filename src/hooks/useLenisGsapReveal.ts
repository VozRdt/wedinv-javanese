import { useCallback, useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Mengintegrasikan Lenis smooth scrolling dengan koreografi GSAP ScrollTrigger
 * bernuansa agung dan megah khas Pawiwahan Keraton Jawa.
 */
export function useLenisGsapReveal(
  enabled: boolean,
  containerRef: RefObject<HTMLElement | null>,
  pageKey?: string,
) {
  const lenisRef = useRef<Lenis | null>(null);

  const scrollToSection = useCallback((sectionId: string, immediate = false) => {
    const cleanId = sectionId.replace(/^#/, '');
    const destination = document.getElementById(cleanId);
    if (!destination) return;

    const headerHeight = document.querySelector('header')?.offsetHeight ?? 64;
    const offset = -(headerHeight + 8);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(destination, {
        offset,
        duration: immediate ? 0 : 1.25,
        immediate,
      });
      return;
    }

    const top = Math.max(0, destination.getBoundingClientRect().top + window.scrollY + offset);
    window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.88,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleLenisScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      const destination = document.querySelector<HTMLElement>(hash);
      if (!destination) return;

      event.preventDefault();
      const headerHeight = document.querySelector('header')?.offsetHeight ?? 64;
      lenis.scrollTo(destination, { offset: -(headerHeight + 8), duration: 1.25 });
    };

    container.addEventListener('click', handleAnchorClick);

    const ctx = gsap.context(() => {
      // 1. Koreografi Header Keraton: label, judul tirai terbuka, & ornamen batik simetris
      const royalHeaders = gsap.utils.toArray<HTMLElement>('[data-reveal="royal-header"]');
      for (const header of royalHeaders) {
        const eyebrow = header.querySelector<HTMLElement>('[data-header-eyebrow]');
        const title = header.querySelector<HTMLElement>('h2');
        const subtitle = header.querySelector<HTMLElement>('[data-header-subtitle]');
        const dividerLines = header.querySelectorAll<HTMLElement>('[data-divider-line]');
        const dividerCrest = header.querySelector<HTMLElement>('[data-divider-crest]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: header,
            start: 'top 86%',
            once: true,
          },
        });

        if (eyebrow) {
          tl.from(eyebrow, {
            y: 18,
            opacity: 0,
            letterSpacing: '0.45em',
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity,letterSpacing',
          });
        }

        if (title) {
          tl.from(
            title,
            {
              y: 34,
              scale: 0.95,
              opacity: 0,
              clipPath: 'inset(0 0 100% 0)',
              duration: 1.05,
              ease: 'expo.out',
              clearProps: 'transform,opacity,clipPath',
            },
            eyebrow ? '-=0.55' : 0,
          );
        }

        if (subtitle) {
          tl.from(
            subtitle,
            {
              y: 22,
              opacity: 0,
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.65',
          );
        }

        if (dividerLines.length > 0) {
          tl.from(
            dividerLines,
            {
              scaleX: 0,
              opacity: 0,
              duration: 0.9,
              ease: 'power3.inOut',
              clearProps: 'transform,opacity',
            },
            '-=0.55',
          );
        }

        if (dividerCrest) {
          tl.from(
            dividerCrest,
            {
              scale: 0.35,
              rotation: -45,
              opacity: 0,
              duration: 0.85,
              ease: 'back.out(1.7)',
              clearProps: 'transform,opacity',
            },
            '<',
          );
        }
      }

      // 2. Kartu Keraton Agung dengan bingkai sudut emas yang ikut mekar
      const royalCards = gsap.utils.toArray<HTMLElement>(
        '[data-reveal="royal-card"], [data-reveal="fade-up"]',
      );
      for (const card of royalCards) {
        const corners = card.querySelectorAll<HTMLElement>('[data-keraton-corner]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 87%',
            once: true,
          },
        });

        tl.from(card, {
          y: 52,
          scale: 0.94,
          opacity: 0,
          duration: 1.15,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        });

        if (corners.length > 0) {
          tl.from(
            corners,
            {
              scale: 0.4,
              opacity: 0,
              duration: 0.65,
              stagger: 0.06,
              ease: 'back.out(2)',
              clearProps: 'transform,opacity',
            },
            '-=0.75',
          );
        }
      }

      // 3a. Kaskade Stagger Hero (langsung tampil saat halaman dibuka tanpa menunggu scroll)
      const heroStaggerGroups = gsap.utils.toArray<HTMLElement>('[data-reveal="hero-stagger"]');
      for (const group of heroStaggerGroups) {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (items.length === 0) continue;

        gsap.from(items, {
          y: 18,
          scale: 0.96,
          opacity: 0,
          duration: 0.75,
          delay: 0.15,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        });
      }

      // 3b. Kaskade Stagger (Profil Mempelai, Acara, Amplop Digital)
      const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]');
      for (const group of staggerGroups) {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (items.length === 0) continue;

        gsap.from(items, {
          y: 44,
          scale: 0.93,
          opacity: 0,
          duration: 1.05,
          stagger: 0.14,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 92%',
            once: true,
          },
        });
      }

      // 4. Tirai Editorial Galeri Prewedding + De-zoom halus pada foto
      const galleryGrids = gsap.utils.toArray<HTMLElement>('[data-reveal="gallery-grid"]');
      for (const grid of galleryGrids) {
        const items = grid.querySelectorAll<HTMLElement>('[data-reveal-item]');
        const images = grid.querySelectorAll<HTMLElement>('img');
        if (items.length === 0) continue;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        });

        tl.from(items, {
          y: 48,
          opacity: 0,
          clipPath: 'inset(14% 0% 0% 0%)',
          duration: 1.15,
          stagger: 0.15,
          ease: 'expo.out',
          clearProps: 'transform,opacity,clipPath',
        });

        if (images.length > 0) {
          tl.from(
            images,
            {
              scale: 1.12,
              duration: 1.4,
              stagger: 0.15,
              ease: 'power2.out',
              clearProps: 'transform',
            },
            '<',
          );
        }
      }

      // 5. Benang Emas Timeline Love Story (Scrubbed) & Kartu Bergantian Kiri/Kanan
      const timelineTrack = container.querySelector<HTMLElement>('[data-timeline-track]');
      if (timelineTrack) {
        gsap.from(timelineTrack, {
          scaleY: 0,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: timelineTrack,
            start: 'top 75%',
            end: 'bottom 75%',
            scrub: 0.7,
          },
        });
      }

      const timelineRows = gsap.utils.toArray<HTMLElement>('[data-timeline-row]');
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      for (const row of timelineRows) {
        const dot = row.querySelector<HTMLElement>('[data-timeline-dot]');
        const card = row.querySelector<HTMLElement>('[data-timeline-card]');
        const side = row.getAttribute('data-timeline-side');
        const xOffset = isDesktop ? (side === 'left' ? -42 : 42) : 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            once: true,
          },
        });

        if (dot) {
          tl.from(dot, {
            scale: 0,
            opacity: 0,
            duration: 0.55,
            ease: 'back.out(2.2)',
            clearProps: 'transform,opacity',
          });
        }

        if (card) {
          tl.from(
            card,
            {
              x: xOffset,
              y: 34,
              scale: 0.95,
              opacity: 0,
              duration: 1.05,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
            },
            '-=0.35',
          );
        }
      }

      // 6. Kedalaman Paralaks Halus pada Aksen Cahaya & Ornamen
      const parallaxEls = gsap.utils.toArray<HTMLElement>('[data-parallax]');
      for (const el of parallaxEls) {
        const speed = Number(el.getAttribute('data-parallax')) || 12;
        gsap.to(el, {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, container);

    const handleOrientationChange = () => {
      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 220);
    };
    window.addEventListener('orientationchange', handleOrientationChange);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('orientationchange', handleOrientationChange);
      container.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tickerCallback);
      ctx.revert();
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, containerRef, pageKey]);

  return { scrollToSection };
}
