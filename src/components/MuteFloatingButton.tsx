import { Volume2, VolumeX } from 'lucide-react';

interface MuteFloatingButtonProps {
  isMuted: boolean;
  audioTitle: string;
  audioArtist?: string;
  onToggleMute: () => void;
  inline?: boolean;
}

const EQ_DELAYS = ['0s', '-0.4s', '-0.2s', '-0.6s'];

/**
 * Tombol Mute/Unmute bergaya piringan gamelan:
 * cincin emas berputar, judul & artis lagu bertumpuk, serta equalizer saat musik menyala.
 */
export function MuteFloatingButton({
  isMuted,
  audioTitle,
  audioArtist,
  onToggleMute,
  inline = false,
}: MuteFloatingButtonProps) {
  const fullAudioLabel = audioArtist ? `${audioTitle} — ${audioArtist}` : audioTitle;

  const positionClasses = inline
    ? 'relative shrink-0'
    : 'fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]';

  return (
    <button
      type="button"
      onClick={onToggleMute}
      aria-pressed={isMuted}
      aria-label={
        isMuted
          ? `Nyalakan suara musik latar: ${fullAudioLabel}`
          : `Bisukan musik latar: ${fullAudioLabel}`
      }
      title={fullAudioLabel}
      className={`group ${positionClasses} flex h-11 min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#140D08]/95 p-1.5 text-[#FAF4E8] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.85)] transition hover:border-[#E5C366] hover:bg-[#241709] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C366] sm:h-12 sm:min-h-[48px] sm:gap-2.5 sm:py-1.5 sm:pr-4 sm:pl-1.5 sm:backdrop-blur-md ${
        inline ? 'pr-2.5 sm:pr-4' : 'max-w-[calc(100vw-2rem)] pr-3.5'
      }`}
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center sm:h-9 sm:w-9">
        <span
          aria-hidden="true"
          className={`spin-slow absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/70${
            isMuted ? ' is-paused' : ''
          }`}
        />
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-[#3A2814] to-[#1E130A] sm:h-7 sm:w-7">
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#F5A89A]" aria-hidden="true" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#E5C366]" aria-hidden="true" />
          )}
        </span>
      </span>

      <span
        className={`flex min-w-0 flex-col items-start text-left ${
          inline ? 'hidden sm:flex' : 'max-w-[54vw] sm:max-w-none'
        }`}
      >
        <span
          className={`flex w-full items-center gap-1.5 text-[11px] leading-tight font-semibold tracking-[0.06em] sm:text-xs ${
            isMuted ? 'text-[#FAF4E8]/75' : 'text-[#FAF4E8]'
          }`}
        >
          <span className="truncate">{audioTitle}</span>
          {!isMuted && (
            <span className="flex h-3 shrink-0 items-end gap-[2px]" aria-hidden="true">
              {EQ_DELAYS.map((delay) => (
                <span
                  key={delay}
                  className="eq-bar h-full w-[2px] rounded-full bg-[#E5C366]"
                  style={{ animationDelay: delay }}
                />
              ))}
            </span>
          )}
        </span>
        {audioArtist && (
          <span
            className={`mt-0.5 w-full truncate text-[9.5px] leading-tight font-normal tracking-[0.02em] sm:text-[10.5px] ${
              isMuted ? 'text-[#FAF4E8]/45' : 'text-[#E5C366]/85'
            }`}
          >
            {audioArtist}
          </span>
        )}
      </span>
      {inline && !isMuted && (
        <span className="flex h-3 shrink-0 items-end gap-[2px] sm:hidden" aria-hidden="true">
          {EQ_DELAYS.map((delay) => (
            <span
              key={delay}
              className="eq-bar h-full w-[2px] rounded-full bg-[#E5C366]"
              style={{ animationDelay: delay }}
            />
          ))}
        </span>
      )}
    </button>
  );
}
