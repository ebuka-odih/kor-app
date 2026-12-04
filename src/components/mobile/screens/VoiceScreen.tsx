import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Keyboard,
  Mic,
  RefreshCw,
  Square,
  WifiOff,
} from 'lucide-react';
import { AcousticOrb, VOICE_STATE_META } from '../../AcousticOrb';
import { TaskConfirmationCard } from '../TaskConfirmationCard';
import {
  AssistantConfig,
  ChatMessage,
  MobileScreenId,
  ReminderItem,
  VoiceScenario,
  VoiceState,
} from '../../../types/assistant';
import { VOICE_SCENARIOS } from '../../../data/mockAssistantData';

interface VoiceScreenProps {
  config: AssistantConfig;
  voiceState: VoiceState;
  amplitude: number;
  liveTranscript: string;
  assistantSpeech: string;
  lastCreatedReminder?: ReminderItem;
  messages: ChatMessage[];
  onSetVoiceState: (state: VoiceState) => void;
  onRunScenario: (scenario: VoiceScenario) => void;
  onStartLiveMic: () => void;
  onInterrupt: () => void;
  onStopVoice: () => void;
  onSwitchToText: () => void;
  onNavigate: (screen: MobileScreenId) => void;
  onToggleReminder: (id: string) => void;
}

export const VoiceScreen: React.FC<VoiceScreenProps> = ({
  config,
  voiceState,
  amplitude,
  liveTranscript,
  assistantSpeech,
  lastCreatedReminder,
  messages,
  onSetVoiceState,
  onRunScenario,
  onStartLiveMic,
  onInterrupt,
  onStopVoice,
  onSwitchToText,
  onNavigate,
  onToggleReminder,
}) => {
  const [showTranscript, setShowTranscript] = useState(false);
  const meta = VOICE_STATE_META[voiceState];

  // Auto-clear interrupted visual back to listening after prompt
  useEffect(() => {
    if (voiceState === 'interrupted') {
      const timer = setTimeout(() => onSetVoiceState('listening'), 1200);
      return () => clearTimeout(timer);
    }
  }, [voiceState, onSetVoiceState]);

  const handleOrbTap = () => {
    if (voiceState === 'speaking') {
      onInterrupt();
    } else if (voiceState === 'listening') {
      onStopVoice();
    } else if (voiceState === 'offline') {
      onSetVoiceState('idle');
    } else if (voiceState === 'mic-denied') {
      onStartLiveMic();
    } else {
      onStartLiveMic();
    }
  };

  return (
    <div className="flex flex-col h-full justify-between px-5 pt-2 pb-5 bg-[var(--canvas)] text-[var(--ink)]">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          className="min-h-[40px] px-3 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[12px] font-medium flex items-center gap-1.5 cursor-pointer"
        >
          Transcript ({messages.length})
          {showTranscript ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onSwitchToText}
          className="min-h-[40px] px-3 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[12px] font-medium flex items-center gap-1.5 cursor-pointer"
        >
          <Keyboard className="w-3.5 h-3.5" />
          Switch to type
        </button>
      </div>

      {/* Expandable Conversation Transcript Drawer */}
      {showTranscript ? (
        <div className="flex-1 my-3 overflow-y-auto mobile-scroll space-y-2.5 pr-1">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`p-3 rounded-2xl text-[12.5px] leading-relaxed ${
                m.sender === 'user'
                  ? 'ml-6 bg-[#0D6E52]/10 dark:bg-[#2FB88D]/14 text-[var(--ink)]'
                  : 'mr-4 bg-[var(--surface)] border border-[var(--border-hairline)] text-[var(--ink)]'
              }`}
            >
              <div className="text-[10.5px] font-semibold text-[var(--ink-muted)] mb-0.5">
                {m.sender === 'user' ? config.userName : config.assistantName} · {m.timestamp}
              </div>
              {m.text}
            </div>
          ))}
        </div>
      ) : (
        /* Main Voice Stage */
        <div className="flex-1 flex flex-col items-center justify-center text-center py-2">
          <AcousticOrb
            state={voiceState}
            amplitude={amplitude}
            size="lg"
            onClick={handleOrbTap}
          />

          <div className="mt-4">
            <div className={`text-[14px] font-semibold ${meta.toneClass}`}>
              {meta.label}
            </div>
            <p className="mt-0.5 text-[12px] text-[var(--ink-muted)]">
              {meta.hint}
            </p>
          </div>

          {/* Live Transcript or Assistant Reply */}
          <div className="mt-5 w-full min-h-[96px] flex flex-col items-center justify-center px-2">
            {voiceState === 'offline' ? (
              <div className="w-full p-3.5 rounded-2xl bg-amber-500/10 border border-amber-600/25 text-left space-y-2">
                <div className="flex items-center gap-2 text-[12.5px] font-semibold text-amber-800 dark:text-amber-300">
                  <WifiOff className="w-4 h-4 shrink-0" />
                  Poor or lost network connection
                </div>
                <p className="text-[12px] text-[var(--ink-muted)] leading-relaxed">
                  Your voice note is saved locally. Retry when signal stabilizes or switch to low-bandwidth typing.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onSetVoiceState('idle')}
                    className="min-h-[36px] px-3 rounded-lg bg-[var(--surface)] border border-[var(--border-hairline)] text-[12px] font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Retry signal
                  </button>
                  <button
                    type="button"
                    onClick={onSwitchToText}
                    className="min-h-[36px] px-3 rounded-lg bg-[#0D6E52] text-white text-[12px] font-semibold cursor-pointer"
                  >
                    Type offline note
                  </button>
                </div>
              </div>
            ) : voiceState === 'mic-denied' ? (
              <div className="w-full p-3.5 rounded-2xl bg-rose-500/10 border border-rose-600/25 text-left space-y-2">
                <div className="text-[12.5px] font-semibold text-rose-800 dark:text-rose-300">
                  Microphone permission is turned off
                </div>
                <p className="text-[12px] text-[var(--ink-muted)] leading-relaxed">
                  Enable microphone access in your device settings to talk hands-free, or use text input anytime.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onStartLiveMic}
                    className="min-h-[36px] px-3 rounded-lg bg-[var(--surface)] border border-[var(--border-hairline)] text-[12px] font-semibold cursor-pointer"
                  >
                    Try mic again
                  </button>
                  <button
                    type="button"
                    onClick={onSwitchToText}
                    className="min-h-[36px] px-3 rounded-lg bg-[#0D6E52] text-white text-[12px] font-semibold cursor-pointer"
                  >
                    Switch to typing
                  </button>
                </div>
              </div>
            ) : (
              <>
                {liveTranscript && (
                  <p className="font-display text-[17px] leading-snug text-[var(--ink)] text-balance">
                    “{liveTranscript}”
                  </p>
                )}
                {assistantSpeech && (
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--ink-muted)] text-balance">
                    {assistantSpeech}
                  </p>
                )}
                {!liveTranscript && !assistantSpeech && (
                  <p className="text-[13px] text-[var(--ink-muted)]">
                    Tap the orb to use your microphone, or try a Nigerian-English prompt below.
                  </p>
                )}
              </>
            )}
          </div>

          {/* Inline Task Confirmation Card if a voice task was just created */}
          {lastCreatedReminder && voiceState !== 'listening' && voiceState !== 'processing' && (
            <div className="mt-3 w-full text-left">
              <TaskConfirmationCard
                reminder={lastCreatedReminder}
                compact
                onToggleComplete={onToggleReminder}
                onOpenReminders={() => onNavigate('reminders')}
              />
            </div>
          )}
        </div>
      )}

      {/* Bottom Controls & Sample Voice Prompts */}
      <div className="space-y-3 pt-2">
        {/* Sample One-Tap Scenarios */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mobile-scroll">
          {VOICE_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => onRunScenario(sc)}
              className="whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[11.5px] font-medium text-[var(--ink)] hover:border-[#0D6E52] dark:hover:border-[#2FB88D] transition-colors cursor-pointer"
            >
              {sc.label}
            </button>
          ))}
        </div>

        {/* Primary Interrupt / Mic Control */}
        <div className="flex items-center gap-2">
          {voiceState === 'speaking' ? (
            <button
              type="button"
              onClick={onInterrupt}
              className="flex-1 min-h-[48px] rounded-2xl bg-[#B87314] dark:bg-[#E5A93C] text-white dark:text-[#181207] font-semibold text-[13.5px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mic className="w-4 h-4" />
              Interrupt & Speak
            </button>
          ) : voiceState === 'listening' ? (
            <button
              type="button"
              onClick={onStopVoice}
              className="flex-1 min-h-[48px] rounded-2xl bg-[#161817] dark:bg-[#F2F3F0] text-white dark:text-[#161817] font-semibold text-[13.5px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              Done Speaking
            </button>
          ) : (
            <button
              type="button"
              onClick={onStartLiveMic}
              className="flex-1 min-h-[48px] rounded-2xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] font-semibold text-[13.5px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mic className="w-4 h-4" />
              Speak with {config.assistantName}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
