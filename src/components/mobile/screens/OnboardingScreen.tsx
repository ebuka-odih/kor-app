import React, { useState } from 'react';
import { ArrowRight, Check, Mic, ShieldCheck } from 'lucide-react';
import { AcousticOrb } from '../../AcousticOrb';
import {
  AssistantConfig,
  PersonalityStyle,
  SpeechStyle,
} from '../../../types/assistant';

interface OnboardingScreenProps {
  config: AssistantConfig;
  onUpdateConfig: (patch: Partial<AssistantConfig>) => void;
  onFinish: () => void;
}

const PERSONALITIES: Array<{
  id: PersonalityStyle;
  label: string;
  sample: string;
}> = [
  { id: 'calm', label: 'Calm', sample: 'Measured, steady, unhurried.' },
  { id: 'friendly', label: 'Friendly', sample: 'Warm, encouraging, everyday ease.' },
  { id: 'witty', label: 'Witty', sample: 'Light humour, sharp observations.' },
  { id: 'direct', label: 'Direct', sample: 'Brief, clear, straight to the point.' },
];

const SPEECH_STYLES: Array<{
  id: SpeechStyle;
  label: string;
  hint: string;
}> = [
  {
    id: 'nigerian-english',
    label: 'Nigerian English',
    hint: 'Natural Lagos/Abuja rhythm, local names & WAT timing',
  },
  {
    id: 'pidgin-warm',
    label: 'Code-Switching Friendly',
    hint: 'Understands Pidgin phrases like “abeg” & “no wahala”',
  },
  {
    id: 'global-english',
    label: 'Global English',
    hint: 'Neutral international cadence for cross-border work',
  },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  config,
  onUpdateConfig,
  onFinish,
}) => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [micGranted, setMicGranted] = useState(false);

  const handleGrantMic = async () => {
    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
      }
    } catch {
      // Fallback cleanly in prototype preview
    }
    setMicGranted(true);
  };

  return (
    <div className="flex flex-col h-full px-5 pt-4 pb-6 justify-between bg-[var(--canvas)] text-[var(--ink)]">
      {/* Top progress & skip */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-label={`Step ${step + 1} of 3`}>
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === step
                  ? 'w-7 bg-[#0D6E52] dark:bg-[#2FB88D]'
                  : idx < step
                  ? 'w-3 bg-[#0D6E52]/40 dark:bg-[#2FB88D]/40'
                  : 'w-3 bg-[var(--ink-muted)]/20'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={onFinish}
          className="min-h-[40px] px-2 text-[12.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Step Content */}
      <div className="flex-1 flex flex-col justify-center py-4 overflow-y-auto mobile-scroll">
        {step === 0 && (
          <div className="flex flex-col items-center text-center">
            <div className="mb-6">
              <AcousticOrb state="idle" size="lg" onClick={() => setStep(1)} />
            </div>
            <p className="text-[12px] font-medium text-[#0D6E52] dark:text-[#2FB88D] mb-2">
              Meet {config.assistantName}
            </p>
            <h2 className="font-display text-[26px] leading-[1.15] font-semibold tracking-tight text-balance">
              Your personal assistant. Just talk.
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--ink-muted)] max-w-[280px]">
              Speak naturally to set reminders, draft WhatsApp messages, organize your day, or capture fleeting thoughts—hands-free.
            </p>

            <div className="mt-6 w-full space-y-2 text-left">
              {[
                '“Remind me to call Chinedu tomorrow morning”',
                '“Tell Tunde I’m stuck at Lekki toll gate”',
                '“What’s on my plate before 4 PM?”',
              ].map((phrase) => (
                <div
                  key={phrase}
                  className="px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[12.5px] text-[var(--ink)]"
                >
                  {phrase}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <p className="text-[12px] font-medium text-[#0D6E52] dark:text-[#2FB88D] mb-1">
                Voice & Trust
              </p>
              <h2 className="font-display text-[23px] leading-[1.18] font-semibold tracking-tight">
                Built to listen when you ask, and forget when you say.
              </h2>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0D6E52]/10 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D] flex items-center justify-center shrink-0">
                  <Mic className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[13.5px] font-semibold">Voice-first access</h3>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                    {config.assistantName} only listens when you tap the orb or open voice mode—never silently in the background.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleGrantMic}
                className={`w-full min-h-[44px] rounded-xl text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  micGranted
                    ? 'bg-[#0D6E52]/12 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D]'
                    : 'bg-[var(--surface-subtle)] hover:bg-[#0D6E52]/10 text-[var(--ink)]'
                }`}
              >
                {micGranted ? (
                  <>
                    <Check className="w-4 h-4" />
                    Microphone Ready
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" />
                    Allow Microphone Access
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#B87314]/10 dark:bg-[#E5A93C]/15 text-[#9A6312] dark:text-[#E5A93C] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-[13.5px] font-semibold">A memory notebook you own</h3>
                <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                  Inspect, edit, or delete anything {config.assistantName} remembers about your people, dates, and preferences anytime.
                </p>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <p className="text-[12px] font-medium text-[#0D6E52] dark:text-[#2FB88D] mb-1">
                Personalize
              </p>
              <h2 className="font-display text-[22px] leading-[1.18] font-semibold tracking-tight">
                Make {config.assistantName} feel like yours.
              </h2>
            </div>

            <div>
              <label
                htmlFor="onboarding-name"
                className="block text-[12px] font-medium text-[var(--ink-muted)] mb-1.5"
              >
                Assistant name
              </label>
              <input
                id="onboarding-name"
                type="text"
                value={config.assistantName}
                onChange={(e) =>
                  onUpdateConfig({ assistantName: e.target.value || 'Kora' })
                }
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[14px] font-medium focus:outline-none focus:border-[#0D6E52] dark:focus:border-[#2FB88D]"
              />
            </div>

            <div>
              <span className="block text-[12px] font-medium text-[var(--ink-muted)] mb-1.5">
                Conversational style
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PERSONALITIES.map((p) => {
                  const active = config.personality === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onUpdateConfig({ personality: p.id })}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#0D6E52] dark:border-[#2FB88D] bg-[#0D6E52]/8 dark:bg-[#2FB88D]/12'
                          : 'border-[var(--border-hairline)] bg-[var(--surface)]'
                      }`}
                    >
                      <div className="text-[13px] font-semibold">{p.label}</div>
                      <div className="text-[11px] text-[var(--ink-muted)] leading-snug mt-0.5">
                        {p.sample}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-[12px] font-medium text-[var(--ink-muted)] mb-1.5">
                Speech & rhythm
              </span>
              <div className="space-y-1.5">
                {SPEECH_STYLES.map((s) => {
                  const active = config.speechStyle === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onUpdateConfig({ speechStyle: s.id })}
                      className={`w-full px-3 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                        active
                          ? 'border-[#0D6E52] dark:border-[#2FB88D] bg-[#0D6E52]/8 dark:bg-[#2FB88D]/12'
                          : 'border-[var(--border-hairline)] bg-[var(--surface)]'
                      }`}
                    >
                      <div>
                        <div className="text-[12.5px] font-semibold">{s.label}</div>
                        <div className="text-[11px] text-[var(--ink-muted)]">{s.hint}</div>
                      </div>
                      {active && (
                        <Check className="w-4 h-4 text-[#0D6E52] dark:text-[#2FB88D] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Thumb CTA */}
      <div className="pt-2">
        {step < 2 ? (
          <button
            type="button"
            onClick={() => setStep((step + 1) as 1 | 2)}
            className="w-full min-h-[48px] rounded-2xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] font-semibold text-[14px] flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onFinish}
            className="w-full min-h-[48px] rounded-2xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] font-semibold text-[14px] flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            Start talking to {config.assistantName}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
