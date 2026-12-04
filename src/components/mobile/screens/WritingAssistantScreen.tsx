import React, { useState } from 'react';
import {
  Check,
  Copy,
  Mic,
  RefreshCw,
  Share2,
} from 'lucide-react';
import {
  WritingDraft,
  WritingFormat,
  WritingTone,
} from '../../../types/assistant';

interface WritingAssistantScreenProps {
  drafts: WritingDraft[];
  onUpdateDraft: (id: string, patch: Partial<WritingDraft>) => void;
  onCreateDraft: (draft: Omit<WritingDraft, 'id'>) => void;
  onOpenVoiceToWrite: () => void;
}

const FORMAT_OPTIONS: Array<{ id: WritingFormat; label: string }> = [
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'email', label: 'Email' },
  { id: 'rewrite-pro', label: 'Rewrite Pro' },
  { id: 'rewrite-friendly', label: 'Friendlier' },
  { id: 'summary', label: 'Summarize' },
];

const TONES: WritingTone[] = ['Warm', 'Direct', 'Polished', 'Casual'];

function transformDraftText(
  baseText: string,
  tone: WritingTone,
  format: WritingFormat
): string {
  const trimmed = baseText.trim();
  if (!trimmed) return '';
  if (format === 'summary') {
    return `Summary (${tone}):\n• ${trimmed.split('.').filter(Boolean).slice(0, 3).join('\n• ')}`;
  }
  if (tone === 'Direct') {
    return trimmed
      .replace(/^Morning [^!]+! Hope your morning is going well\.\s*/i, 'Morning Tunde — ')
      .replace(/Please go ahead with the tilers, I’ll join you shortly\./i, 'Go ahead with the tilers; I’ll join in 25 mins.');
  }
  if (tone === 'Polished') {
    return trimmed.startsWith('Dear')
      ? trimmed
      : `Good morning,\n\n${trimmed}\n\nThank you for your patience.`;
  }
  if (tone === 'Casual') {
    return trimmed
      .replace(/Dear [^,]+,/i, 'Hey!')
      .replace(/Warm regards,\n/i, 'Speak soon,\n');
  }
  return trimmed;
}

export const WritingAssistantScreen: React.FC<WritingAssistantScreenProps> = ({
  drafts,
  onUpdateDraft,
  onOpenVoiceToWrite,
}) => {
  const [selectedId, setSelectedId] = useState(drafts[0]?.id || '');
  const [copied, setCopied] = useState(false);
  const [sharedNotice, setSharedNotice] = useState(false);

  const activeDraft =
    drafts.find((d) => d.id === selectedId) || drafts[0];

  if (!activeDraft) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(activeDraft.content);
    } catch {
      // Clipboard fallback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleShare = () => {
    setSharedNotice(true);
    setTimeout(() => setSharedNotice(false), 2000);
  };

  const handleToneChange = (tone: WritingTone) => {
    const updatedContent = transformDraftText(
      activeDraft.content,
      tone,
      activeDraft.format
    );
    onUpdateDraft(activeDraft.id, {
      tone,
      content: updatedContent,
      updatedAt: 'Edited just now',
    });
  };

  const handleRegenerate = () => {
    const variations: Record<WritingFormat, string> = {
      whatsapp:
        'Hi Tunde, trust your morning is smooth. Lekki toll is quite tight right now—I’m about 25 minutes away. Please start prepping with the tilers and I’ll meet you on site.',
      email:
        'Dear Mrs. Balogun,\n\nI hope this finds you well.\n\nChecking in lightly on the Q4 product advisory proposal from Monday. Happy to jump on a 15-minute call this week to align on milestones.\n\nBest regards,\nTomiwa Adeyemi',
      'rewrite-pro':
        'Hello Tunde, I’m currently delayed at the Lekki toll gate and expect to arrive at 10:25 AM. Please proceed with the initial tilers’ briefing until I arrive.',
      'rewrite-friendly':
        'Hey Tunde! Traffic around Lekki toll is dragging a bit today, so I’ll be with you around 10:25 AM. Feel free to kick off with the tilers—see you shortly!',
      summary:
        'Action Summary:\n1. Add natural Pidgin onboarding cues.\n2. Keep task cards visible in-thread.\n3. Enable 3G audio compression fallback.',
    };
    onUpdateDraft(activeDraft.id, {
      content: variations[activeDraft.format],
      updatedAt: 'Regenerated just now',
    });
  };

  return (
    <div className="flex flex-col px-4 pt-3 pb-6 space-y-4">
      {/* Draft Selector */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto mobile-scroll pb-1">
          {drafts.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedId(d.id)}
              className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-[12px] font-semibold border transition-colors cursor-pointer ${
                d.id === activeDraft.id
                  ? 'bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] border-transparent'
                  : 'bg-[var(--surface)] border-[var(--border-hairline)] text-[var(--ink-muted)]'
              }`}
            >
              {d.recipientOrTopic.split('—')[0].trim()}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onOpenVoiceToWrite}
          aria-label="Dictate new draft"
          className="min-w-[40px] min-h-[40px] rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[#0D6E52] dark:text-[#2FB88D] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Mic className="w-4 h-4" />
        </button>
      </div>

      {/* Format Switcher */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface-subtle)] overflow-x-auto mobile-scroll">
        {FORMAT_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() =>
              onUpdateDraft(activeDraft.id, { format: opt.id })
            }
            className={`whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold transition-colors cursor-pointer ${
              activeDraft.format === opt.id
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                : 'text-[var(--ink-muted)]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Prompt Context */}
      <div className="px-3.5 py-2.5 rounded-xl bg-[var(--surface-subtle)]/75 text-[12px] text-[var(--ink-muted)]">
        <span className="font-semibold text-[var(--ink)]">From voice request: </span>
        {activeDraft.promptSummary}
      </div>

      {/* Editable Content Canvas */}
      <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-2.5">
        {activeDraft.subject && (
          <div className="pb-2 border-b border-[var(--border-hairline)]">
            <span className="text-[11px] text-[var(--ink-muted)]">Subject: </span>
            <input
              type="text"
              value={activeDraft.subject}
              onChange={(e) =>
                onUpdateDraft(activeDraft.id, { subject: e.target.value })
              }
              className="w-full text-[13px] font-semibold bg-transparent focus:outline-none mt-0.5"
            />
          </div>
        )}

        <textarea
          rows={6}
          value={activeDraft.content}
          onChange={(e) =>
            onUpdateDraft(activeDraft.id, { content: e.target.value })
          }
          aria-label="Draft message content"
          className="w-full text-[13.5px] leading-relaxed bg-transparent resize-none focus:outline-none text-[var(--ink)]"
        />

        <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
          <span>{activeDraft.updatedAt}</span>
          <span className="tabular-nums">{activeDraft.content.length} chars</span>
        </div>
      </div>

      {/* Tone Adjustment */}
      <div>
        <span className="block text-[11.5px] font-semibold text-[var(--ink-muted)] mb-1.5">
          Adjust tone
        </span>
        <div className="grid grid-cols-4 gap-1.5">
          {TONES.map((tone) => {
            const active = activeDraft.tone === tone;
            return (
              <button
                key={tone}
                type="button"
                onClick={() => handleToneChange(tone)}
                className={`min-h-[38px] rounded-xl text-[12px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0D6E52] dark:border-[#2FB88D] bg-[#0D6E52]/10 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D]'
                    : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)]'
                }`}
              >
                {tone}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Actions */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <button
          type="button"
          onClick={handleRegenerate}
          className="min-h-[44px] rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Rewrite
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[44px] rounded-xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
        <button
          type="button"
          onClick={handleShare}
          className="min-h-[44px] rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          {sharedNotice ? 'Ready' : 'Share'}
        </button>
      </div>
    </div>
  );
};
