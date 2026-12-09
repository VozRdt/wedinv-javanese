import { Volume2, VolumeX } from 'lucide-react';

interface MuteFloatingButtonProps {
  isMuted: boolean;
  audioTitle: string;
  onToggleMute: () => void;
}

/**
 * Tombol Mute/Unmute mengambang untuk musik latar undangan.
 */
export function MuteFloatingButton({
  isMuted,
  audioTitle,
  onToggleMute,
}: MuteFloatingButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggleMute}
      aria-pressed={isMuted}
      aria-label={isMuted ? 'Nyalakan suara musik latar' : 'Bisukan musik latar'}
      title={audioTitle}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#1A120B]/92 px-3.5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF4E8] shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:border-[#E5C366] hover:bg-[#271B11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-4"
    >
      {isMuted ? (
        <>
          <VolumeX className="h-4 w-4 shrink-0 text-[#F5A89A]" aria-hidden="true" />
          <span className="uppercase">Mute</span>
        </>
      ) : (
        <>
          <Volume2 className="h-4 w-4 shrink-0 animate-pulse text-[#E5C366]" aria-hidden="true" />
          <span className="uppercase sm:hidden">Aktif</span>
          <span className="hidden uppercase sm:inline">Suara Aktif</span>
        </>
      )}
    </button>
  );
}
