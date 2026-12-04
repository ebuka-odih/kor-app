import React from 'react';
import { MicOff, WifiOff } from 'lucide-react';
import { VoiceState } from '../types/assistant';

interface AcousticOrbProps {
  state: VoiceState;
  amplitude?: number; // 0 to 1
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  ariaLabel?: string;
}

export const VOICE_STATE_META: Record<
  VoiceState,
  { label: string; hint: string; toneClass: string }
> = {
  idle: {
    label: 'Ready',
    hint: 'Tap to speak naturally',
    toneClass: 'text-[#0D6E52] dark:text-[#2FB88D]',
  },
  listening: {
    label: 'Listening',
    hint: 'Speak naturally — tap when done',
    toneClass: 'text-[#0D6E52] dark:text-[#2FB88D]',
  },
  processing: {
    label: 'Thinking',
    hint: 'Understanding your request',
    toneClass: 'text-[#9A6312] dark:text-[#E5A93C]',
  },
  speaking: {
    label: 'Speaking',
    hint: 'Tap anytime to interrupt',
    toneClass: 'text-[#0D6E52] dark:text-[#2FB88D]',
  },
  interrupted: {
    label: 'Listening again',
    hint: 'Go ahead, I’m with you',
    toneClass: 'text-[#0D6E52] dark:text-[#2FB88D]',
  },
  offline: {
    label: 'Connection lost',
    hint: 'Voice queued · Type or retry when signal returns',
    toneClass: 'text-[#B45309] dark:text-[#F59E0B]',
  },
  'mic-denied': {
    label: 'Microphone off',
    hint: 'Allow mic access or switch to typing',
    toneClass: 'text-[#9F1239] dark:text-[#FB7185]',
  },
};

export const AcousticOrb: React.FC<AcousticOrbProps> = ({
  state,
  amplitude = 0.25,
  size = 'lg',
  onClick,
  ariaLabel,
}) => {
  const dims =
    size === 'sm'
      ? { box: 'w-14 h-14', core: 'w-11 h-11', ring: 56 }
      : size === 'md'
      ? { box: 'w-28 h-28', core: 'w-20 h-20', ring: 112 }
      : { box: 'w-44 h-44', core: 'w-28 h-28', ring: 176 };

  const clampedAmp = Math.max(0.08, Math.min(1, amplitude));
  const scaleFactor =
    state === 'listening'
      ? 1 + clampedAmp * 0.22
      : state === 'speaking'
      ? 1.04 + clampedAmp * 0.14
      : state === 'interrupted'
      ? 0.94
      : 1;

  const isOffline = state === 'offline';
  const isMicDenied = state === 'mic-denied';
  const isMuted = isOffline || isMicDenied;

  const barCount = size === 'sm' ? 5 : 9;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || `Assistant voice control: ${VOICE_STATE_META[state].label}`}
      className={`group relative flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6E52] dark:focus-visible:ring-[#2FB88D] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--canvas)] transition-transform duration-200 active:scale-[0.97] cursor-pointer ${dims.box}`}
    >
      {/* Outer resonance ripple when listening or speaking */}
      {(state === 'listening' || state === 'speaking') && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-full border border-[#0D6E52]/30 dark:border-[#2FB88D]/35 animate-orb-ripple"
          />
          <span
            aria-hidden="true"
            style={{ animationDelay: '0.8s' }}
            className="absolute inset-2 rounded-full border border-[#0D6E52]/20 dark:border-[#2FB88D]/25 animate-orb-ripple"
          />
        </>
      )}

      {/* Outer orbital arc for processing */}
      {state === 'processing' && (
        <svg
          viewBox="0 0 160 160"
          className="absolute inset-0 w-full h-full animate-orb-spin"
          aria-hidden="true"
        >
          <circle
            cx="80"
            cy="80"
            r="68"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="56 28 16 28"
            className="text-[#0D6E52]/65 dark:text-[#2FB88D]/75"
          />
          <circle
            cx="80"
            cy="80"
            r="58"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="24 44"
            className="text-[#B87314]/55 dark:text-[#E5A93C]/65"
          />
        </svg>
      )}

      {/* Dashed contour for offline or mic denied */}
      {isMuted && (
        <svg
          viewBox="0 0 160 160"
          className="absolute inset-1 w-[calc(100%-8px)] h-[calc(100%-8px)]"
          aria-hidden="true"
        >
          <circle
            cx="80"
            cy="80"
            r="68"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 7"
            className={
              isOffline
                ? 'text-amber-600/50 dark:text-amber-400/50'
                : 'text-rose-700/45 dark:text-rose-400/45'
            }
          />
        </svg>
      )}

      {/* Soft ambient mineral halo */}
      <span
        aria-hidden="true"
        style={{
          transform: `scale(${scaleFactor * 1.08})`,
        }}
        className={`absolute inset-4 rounded-full transition-transform duration-150 ${
          isOffline
            ? 'bg-amber-500/10'
            : isMicDenied
            ? 'bg-rose-500/10'
            : 'bg-[#0D6E52]/12 dark:bg-[#2FB88D]/16'
        }`}
      />

      {/* Core sculptural orb */}
      <span
        style={{
          transform: `scale(${scaleFactor})`,
        }}
        className={`relative flex items-center justify-center rounded-full transition-all duration-200 shadow-lg ${
          dims.core
        } ${
          state === 'idle' ? 'animate-orb-breathe' : ''
        } ${
          isOffline
            ? 'bg-gradient-to-br from-[#ECECE7] to-[#DCDCD4] dark:from-[#262926] dark:to-[#1C1F1D] border border-amber-600/35 text-amber-700 dark:text-amber-300'
            : isMicDenied
            ? 'bg-gradient-to-br from-[#ECECE7] to-[#DCDCD4] dark:from-[#262926] dark:to-[#1C1F1D] border border-rose-600/35 text-rose-700 dark:text-rose-300'
            : 'bg-gradient-to-br from-[#158A68] via-[#0D6E52] to-[#084C38] dark:from-[#3FD0A1] dark:via-[#26A37B] dark:to-[#126B50] text-white dark:text-[#072219] shadow-[#0D6E52]/25 dark:shadow-[#2FB88D]/20'
        }`}
      >
        {/* Subtle inner warm mineral highlight */}
        {!isMuted && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 left-2 right-2 h-1/3 rounded-full bg-gradient-to-b from-white/25 to-transparent pointer-events-none"
          />
        )}

        {/* Center expressive glyph / waveform */}
        {isOffline ? (
          <WifiOff className={size === 'sm' ? 'w-4 h-4' : 'w-6 h-6'} strokeWidth={1.9} />
        ) : isMicDenied ? (
          <MicOff className={size === 'sm' ? 'w-4 h-4' : 'w-6 h-6'} strokeWidth={1.9} />
        ) : (
          <span
            aria-hidden="true"
            className="flex items-center justify-center gap-[3px]"
          >
            {Array.from({ length: barCount }).map((_, idx) => {
              const centerDist = Math.abs(idx - (barCount - 1) / 2);
              const baseHeight = size === 'sm' ? 14 : size === 'md' ? 22 : 30;
              const peak = Math.max(0.32, 1 - centerDist * 0.16);
              const dynamicScale =
                state === 'listening' || state === 'speaking'
                  ? Math.max(0.28, Math.min(1, peak * (0.45 + clampedAmp * 0.7)))
                  : state === 'processing'
                  ? 0.48
                  : state === 'interrupted'
                  ? 0.65
                  : peak * 0.42;

              return (
                <span
                  key={idx}
                  style={{
                    height: `${baseHeight}px`,
                    transform: `scaleY(${dynamicScale})`,
                    transitionDelay: `${idx * 18}ms`,
                  }}
                  className={`rounded-full bg-current transition-transform duration-150 ${
                    size === 'sm' ? 'w-[2px]' : 'w-[3px]'
                  }`}
                />
              );
            })}
          </span>
        )}
      </span>
    </button>
  );
};
