import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Mengelola audio latar undangan:
 * - Memulai pemutaran otomatis saat tombol "Hadir" diklik (interaksi pengguna)
 * - Hanya menyediakan kontrol Mute / Unmute sesuai permintaan
 */
export function useBackgroundAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0.55;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [src]);

  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
    setIsMuted(false);

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Browser mungkin memblokir jika dipanggil di luar gestur pengguna
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);

    // Jika sebelumnya sempat tertunda autoplay-nya, coba play saat di-unmute
    if (!nextMuted && audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, []);

  return {
    isMuted,
    isPlaying,
    startAudio,
    toggleMute,
  };
}
