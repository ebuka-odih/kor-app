import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronRight,
  Globe,
  Moon,
  RotateCcw,
  Shield,
  Signal,
  Sun,
  Volume2,
} from 'lucide-react';
import {
  AssistantConfig,
  MobileScreenId,
  PersonalityStyle,
  SpeechStyle,
  VoiceProfile,
} from '../../../types/assistant';

interface SettingsScreenProps {
  config: AssistantConfig;
  isDark: boolean;
  onToggleTheme: () => void;
  onUpdateConfig: (patch: Partial<AssistantConfig>) => void;
  onNavigate: (screen: MobileScreenId) => void;
  onReplayOnboarding: () => void;
}

const VOICES: Array<{ id: VoiceProfile; name: string; desc: string }> = [
  { id: 'lagos-warm', name: 'Amina (Lagos Warm)', desc: 'Natural Nigerian warmth & crisp pace' },
  { id: 'abuja-crisp', name: 'Daro (Abuja Clear)', desc: 'Steady, calm executive cadence' },
  { id: 'london-calm', name: 'Clara (Global Neutral)', desc: 'Soft British-international tone' },
  { id: 'accra-clear', name: 'Kofi (West Africa)', desc: 'Expressive, unhurried resonance' },
];

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  config,
  isDark,
  onToggleTheme,
  onUpdateConfig,
  onNavigate,
  onReplayOnboarding,
}) => {
  const [previewingVoice, setPreviewingVoice] = useState<string | null>(null);
  const [connectedServices, setConnectedServices] = useState({
    whatsapp: true,
    calendar: true,
    gmail: false,
  });

  const handleVoicePreview = (voiceId: VoiceProfile) => {
    onUpdateConfig({ voiceProfile: voiceId });
    setPreviewingVoice(voiceId);
    setTimeout(() => setPreviewingVoice(null), 1500);
  };

  return (
    <div className="flex flex-col px-4 pt-3 pb-6 space-y-5">
      {/* Profile & Memory Shortcut */}
      <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] font-display font-semibold text-[15px] flex items-center justify-center shrink-0">
            TA
          </div>
          <div>
            <p className="text-[14px] font-semibold text-[var(--ink)]">
              {config.userName} Adeyemi
            </p>
            <p className="text-[12px] text-[var(--ink-muted)]">
              Kora Plus · Lagos, WAT
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('memory')}
          className="min-h-[38px] px-3 rounded-xl bg-[#0D6E52]/10 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D] text-[12px] font-semibold flex items-center gap-1 cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          Memory
        </button>
      </div>

      {/* Assistant Identity & Personality */}
      <section className="space-y-2">
        <h2 className="text-[12px] font-semibold text-[var(--ink-muted)] px-1">
          Assistant personality
        </h2>
        <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-medium">Name</span>
            <input
              type="text"
              value={config.assistantName}
              onChange={(e) =>
                onUpdateConfig({ assistantName: e.target.value || 'Kora' })
              }
              aria-label="Assistant name"
              className="w-32 h-9 px-2.5 rounded-lg bg-[var(--surface-subtle)] text-[13px] font-semibold text-right focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {(['calm', 'friendly', 'witty', 'direct'] as PersonalityStyle[]).map(
              (style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => onUpdateConfig({ personality: style })}
                  className={`py-2 rounded-xl text-[12px] font-semibold capitalize border cursor-pointer ${
                    config.personality === style
                      ? 'border-[#0D6E52] dark:border-[#2FB88D] bg-[#0D6E52]/10 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D]'
                      : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  {style}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Voice Selection */}
      <section className="space-y-2">
        <h2 className="text-[12px] font-semibold text-[var(--ink-muted)] px-1">
          Voice & accent
        </h2>
        <div className="divide-y divide-[var(--border-hairline)] rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-hidden">
          {VOICES.map((v) => {
            const active = config.voiceProfile === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => handleVoicePreview(v.id)}
                className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[var(--ink)]">
                    {v.name}
                  </p>
                  <p className="text-[11.5px] text-[var(--ink-muted)]">
                    {previewingVoice === v.id ? 'Playing sample voice…' : v.desc}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Volume2
                    className={`w-4 h-4 ${
                      active
                        ? 'text-[#0D6E52] dark:text-[#2FB88D]'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  />
                  {active && (
                    <Check className="w-4 h-4 text-[#0D6E52] dark:text-[#2FB88D]" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Language & Nigerian Support */}
      <section className="space-y-2">
        <h2 className="text-[12px] font-semibold text-[var(--ink-muted)] px-1">
          Language & speech style
        </h2>
        <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-2.5">
          {(
            [
              { id: 'nigerian-english', label: 'Nigerian English (Primary)' },
              { id: 'pidgin-warm', label: 'Natural Code-Switching & Pidgin' },
              { id: 'global-english', label: 'Global English' },
            ] as Array<{ id: SpeechStyle; label: string }>
          ).map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => onUpdateConfig({ speechStyle: lang.id })}
              className="w-full flex items-center justify-between py-1 text-[13px] cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                {lang.label}
              </span>
              {config.speechStyle === lang.id && (
                <Check className="w-4 h-4 text-[#0D6E52] dark:text-[#2FB88D]" />
              )}
            </button>
          ))}
          <p className="pt-2 border-t border-[var(--border-hairline)] text-[11.5px] text-[var(--ink-muted)]">
            Yorùbá, Igbo, and Hausa voice understanding are in active community beta.
          </p>
        </div>
      </section>

      {/* Appearance, Connectivity & Privacy Toggles */}
      <section className="space-y-2">
        <h2 className="text-[12px] font-semibold text-[var(--ink-muted)] px-1">
          Appearance, data & privacy
        </h2>
        <div className="divide-y divide-[var(--border-hairline)] rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full px-3.5 py-3 flex items-center justify-between text-[13px] cursor-pointer"
          >
            <span className="flex items-center gap-2.5 font-medium">
              {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              Theme appearance
            </span>
            <span className="text-[12px] font-semibold text-[#0D6E52] dark:text-[#2FB88D]">
              {isDark ? 'Nocturne Dark' : 'Mineral Light'}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              onUpdateConfig({ lowBandwidthMode: !config.lowBandwidthMode })
            }
            className="w-full px-3.5 py-3 flex items-center justify-between text-[13px] cursor-pointer"
          >
            <span className="flex items-center gap-2.5 text-left">
              <Signal className="w-4 h-4 shrink-0" />
              <span>
                <span className="block font-medium">Low-bandwidth voice compression</span>
                <span className="block text-[11px] text-[var(--ink-muted)]">
                  Optimizes audio on 3G / weak mobile data
                </span>
              </span>
            </span>
            <span
              className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                config.lowBandwidthMode
                  ? 'bg-[#0D6E52] dark:bg-[#2FB88D]'
                  : 'bg-[var(--surface-subtle)]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                  config.lowBandwidthMode ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              onUpdateConfig({
                saveVoiceTranscripts: !config.saveVoiceTranscripts,
              })
            }
            className="w-full px-3.5 py-3 flex items-center justify-between text-[13px] cursor-pointer"
          >
            <span className="flex items-center gap-2.5 text-left">
              <Shield className="w-4 h-4 shrink-0" />
              <span>
                <span className="block font-medium">Save voice transcripts</span>
                <span className="block text-[11px] text-[var(--ink-muted)]">
                  Auto-delete raw audio after 24 hours
                </span>
              </span>
            </span>
            <span
              className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                config.saveVoiceTranscripts
                  ? 'bg-[#0D6E52] dark:bg-[#2FB88D]'
                  : 'bg-[var(--surface-subtle)]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                  config.saveVoiceTranscripts ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </div>
      </section>

      {/* Connected Services */}
      <section className="space-y-2">
        <h2 className="text-[12px] font-semibold text-[var(--ink-muted)] px-1">
          Connected services
        </h2>
        <div className="divide-y divide-[var(--border-hairline)] rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-hidden">
          {[
            { key: 'whatsapp' as const, label: 'WhatsApp Drafts & Share' },
            { key: 'calendar' as const, label: 'Google Calendar (WAT sync)' },
            { key: 'gmail' as const, label: 'Gmail Draft Assistant' },
          ].map((svc) => {
            const on = connectedServices[svc.key];
            return (
              <button
                key={svc.key}
                type="button"
                onClick={() =>
                  setConnectedServices((prev) => ({
                    ...prev,
                    [svc.key]: !prev[svc.key],
                  }))
                }
                className="w-full px-3.5 py-3 flex items-center justify-between text-[13px] cursor-pointer"
              >
                <span className="font-medium">{svc.label}</span>
                <span
                  className={`text-[12px] font-semibold ${
                    on
                      ? 'text-[#0D6E52] dark:text-[#2FB88D]'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {on ? 'Connected' : 'Connect'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <button
        type="button"
        onClick={onReplayOnboarding}
        className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center justify-between text-[13px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4" />
          Replay onboarding flow
        </span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
