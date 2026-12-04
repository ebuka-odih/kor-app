import React from 'react';
import { AcousticOrb, VOICE_STATE_META } from '../AcousticOrb';
import { VoiceState } from '../../types/assistant';

interface VoiceStatesSectionProps {
  currentVoiceState: VoiceState;
  onTestVoiceState: (state: VoiceState) => void;
}

const STATES: Array<{
  state: VoiceState;
  behavior: string;
  nigerianContext: string;
}> = [
  {
    state: 'idle',
    behavior: 'Slow 3.8s breathing scale with soft jade core.',
    nigerianContext: 'Low GPU cost—keeps battery cool on mid-range Android devices.',
  },
  {
    state: 'listening',
    behavior: 'Real-time amplitude waveform & outward acoustic ripples.',
    nigerianContext: 'Noise-tolerant endpointing handles Lagos traffic & generator hum.',
  },
  {
    state: 'processing',
    behavior: 'Dual orbital harmonic rings smoothly coalesce.',
    nigerianContext: 'Streams partial intent on 3G so users never stare at a frozen screen.',
  },
  {
    state: 'speaking',
    behavior: 'Expressive vocal bars pulse with assistant speech cadence.',
    nigerianContext: 'Clear Nigerian-accented pacing; single tap interrupts immediately.',
  },
  {
    state: 'interrupted',
    behavior: 'Crisp contraction flash transitions straight back to listening.',
    nigerianContext: 'Supports natural conversational overlap without canceling the thread.',
  },
  {
    state: 'offline',
    behavior: 'Dashed amber contour with explicit offline icon & text fallback.',
    nigerianContext: 'Queues spoken clip locally during network drops between masts.',
  },
  {
    state: 'mic-denied',
    behavior: 'Calm locked contour with one-tap permission or typing switch.',
    nigerianContext: 'Respects privacy expectations with zero silent background capture.',
  },
];

export const VoiceStatesSection: React.FC<VoiceStatesSectionProps> = ({
  currentVoiceState,
  onTestVoiceState,
}) => {
  return (
    <section
      id="voice-states"
      className="py-16 md:py-20 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0D6E52] dark:text-[#2FB88D]">
              Assistant Identity & Resilience
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
              Seven clear acoustic states—built for real-world noise and patchy data.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-muted)]">
              Instead of a robot avatar or cartoon mascot, Kora’s identity is a responsive acoustic resonance orb. Every state pairs motion with explicit text labels so status is unmistakable.
            </p>
          </div>
          <p className="text-[13px] text-[var(--ink-muted)]">
            Click any state below to preview it live inside the prototype.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATES.map((item) => {
            const meta = VOICE_STATE_META[item.state];
            const active = currentVoiceState === item.state;
            return (
              <button
                key={item.state}
                type="button"
                onClick={() => {
                  onTestVoiceState(item.state);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-5 rounded-2xl border text-left flex flex-col items-start transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--surface)] border-[#0D6E52] dark:border-[#2FB88D]'
                    : 'bg-[var(--surface)] border-[var(--border-hairline)] hover:border-[#0D6E52]/40'
                }`}
              >
                <div className="w-full flex items-center justify-between gap-3">
                  <AcousticOrb
                    state={item.state}
                    amplitude={
                      item.state === 'listening'
                        ? 0.72
                        : item.state === 'speaking'
                        ? 0.62
                        : 0.25
                    }
                    size="sm"
                  />
                  <span className={`text-[12px] font-semibold ${meta.toneClass}`}>
                    {meta.label}
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] font-semibold text-[var(--ink)]">
                  {meta.hint}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                  {item.behavior}
                </p>
                <p className="mt-2.5 pt-2.5 border-t border-[var(--border-hairline)] text-[12px] leading-relaxed text-[var(--ink-muted)] w-full">
                  {item.nigerianContext}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
