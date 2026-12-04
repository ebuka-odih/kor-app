import React, { useState } from 'react';
import {
  ArrowUp,
  FilePenLine,
  Mic,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { TaskConfirmationCard } from '../TaskConfirmationCard';
import {
  AssistantConfig,
  ChatMessage,
  MobileScreenId,
} from '../../../types/assistant';

interface TextConversationScreenProps {
  config: AssistantConfig;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onSwitchToVoice: () => void;
  onNavigate: (screen: MobileScreenId) => void;
  onToggleReminder: (id: string) => void;
}

export const TextConversationScreen: React.FC<TextConversationScreenProps> = ({
  config,
  messages,
  onSendMessage,
  onSwitchToVoice,
  onNavigate,
  onToggleReminder,
}) => {
  const [draftInput, setDraftInput] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftInput.trim()) return;
    onSendMessage(draftInput.trim());
    setDraftInput('');
  };

  return (
    <div className="flex flex-col h-full bg-[var(--canvas)] text-[var(--ink)]">
      {/* Conversational Stream */}
      <div className="flex-1 overflow-y-auto mobile-scroll px-4 pt-3 pb-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <span className="text-[11px] text-[var(--ink-muted)] mb-1 px-1 tabular-nums">
                {isUser ? config.userName : config.assistantName} · {msg.timestamp}
              </span>

              {msg.type === 'voice' ? (
                <div className="max-w-[88%] rounded-2xl px-3.5 py-2.5 bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] space-y-2">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setPlayingId(playingId === msg.id ? null : msg.id)
                      }
                      aria-label={playingId === msg.id ? 'Pause voice note' : 'Play voice note'}
                      className="w-8 h-8 rounded-full bg-white/20 dark:bg-black/15 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      {playingId === msg.id ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 ml-0.5" />
                      )}
                    </button>
                    <div className="flex items-center gap-[3px] h-5 flex-1">
                      {[0.4, 0.85, 0.6, 1, 0.5, 0.9, 0.7, 0.45, 0.75, 0.55].map(
                        (h, i) => (
                          <span
                            key={i}
                            style={{ height: `${Math.round(h * 18)}px` }}
                            className={`w-[2.5px] rounded-full bg-current ${
                              playingId === msg.id ? 'opacity-100' : 'opacity-70'
                            }`}
                          />
                        )
                      )}
                    </div>
                    <span className="text-[11px] font-mono-tabular opacity-90">
                      {msg.voiceDuration || '0:05'}
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-snug opacity-95">
                    “{msg.text}”
                  </p>
                </div>
              ) : (
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    isUser
                      ? 'bg-[#161817] dark:bg-[#F2F3F0] text-white dark:text-[#161817]'
                      : 'bg-[var(--surface)] border border-[var(--border-hairline)] text-[var(--ink)]'
                  }`}
                >
                  {msg.text}
                </div>
              )}

              {/* Embedded Task Confirmation Card */}
              {msg.linkedReminder && (
                <div className="mt-2 w-full max-w-[94%]">
                  <TaskConfirmationCard
                    reminder={msg.linkedReminder}
                    onToggleComplete={onToggleReminder}
                    onOpenReminders={() => onNavigate('reminders')}
                  />
                </div>
              )}

              {/* Embedded Draft Output Card */}
              {msg.linkedDraft && (
                <div className="mt-2 w-full max-w-[94%] p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                    <span className="font-semibold text-[#0D6E52] dark:text-[#2FB88D] flex items-center gap-1">
                      <FilePenLine className="w-3.5 h-3.5" />
                      {msg.linkedDraft.recipientOrTopic}
                    </span>
                    <span>{msg.linkedDraft.tone}</span>
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-[var(--ink)] whitespace-pre-line">
                    {msg.linkedDraft.content}
                  </p>
                </div>
              )}

              {/* Contextual Action Buttons */}
              {msg.actions && msg.actions.length > 0 && !msg.linkedReminder && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {msg.actions.map((act) => (
                    <button
                      key={act.label}
                      type="button"
                      onClick={() => onNavigate(act.targetScreen)}
                      className={`min-h-[34px] px-3 rounded-xl text-[11.5px] font-semibold cursor-pointer ${
                        act.variant === 'primary'
                          ? 'bg-[#0D6E52]/12 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D]'
                          : 'bg-[var(--surface)] border border-[var(--border-hairline)] text-[var(--ink)]'
                      }`}
                    >
                      {act.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Suggestion Strip + Voice-First Composer */}
      <div className="px-4 pt-2 pb-3 border-t border-[var(--border-hairline)] bg-[var(--surface)]">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mobile-scroll">
          {[
            'Remind me to pay Lawma tomorrow at 8am',
            'Draft an email to Seyi about Friday review',
            'Remember Chinedu prefers morning calls',
          ].map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => onSendMessage(suggestion)}
              className="whitespace-nowrap shrink-0 px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[#0D6E52] dark:text-[#2FB88D]" />
              {suggestion}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSwitchToVoice}
            aria-label="Speak instead of typing"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-[#0D6E52]/12 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Mic className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={draftInput}
            onChange={(e) => setDraftInput(e.target.value)}
            placeholder={`Ask ${config.assistantName} or delegate a task…`}
            className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-[var(--surface-subtle)] text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-1 focus:ring-[#0D6E52] dark:focus:ring-[#2FB88D]"
          />

          <button
            type="submit"
            disabled={!draftInput.trim()}
            aria-label="Send message"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] flex items-center justify-center shrink-0 disabled:opacity-35 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
