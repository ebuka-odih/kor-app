import React from 'react';
import {
  Bell,
  Calendar,
  ChevronRight,
  FilePenLine,
  MessageSquare,
  StickyNote,
  Sun,
} from 'lucide-react';
import { AcousticOrb, VOICE_STATE_META } from '../../AcousticOrb';
import {
  ActivityItem,
  AssistantConfig,
  MobileScreenId,
  ReminderItem,
  VoiceState,
} from '../../../types/assistant';

interface HomeScreenProps {
  config: AssistantConfig;
  voiceState: VoiceState;
  reminders: ReminderItem[];
  activities: ActivityItem[];
  onStartVoice: () => void;
  onNavigate: (screen: MobileScreenId) => void;
  onToggleReminder: (id: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  config,
  voiceState,
  reminders,
  activities,
  onStartVoice,
  onNavigate,
  onToggleReminder,
}) => {
  const activeReminders = reminders
    .filter((r) => r.status !== 'completed')
    .slice(0, 2);
  const recentActivity = activities.slice(0, 2);
  const stateMeta = VOICE_STATE_META[voiceState];

  return (
    <div className="flex flex-col px-5 pt-3 pb-6 space-y-5">
      {/* Greeting & Contextual Assistant Note */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[12px] font-medium text-[var(--ink-muted)] flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-[#B87314] dark:text-[#E5A93C]" />
            Friday morning · Lagos
          </p>
          <h1 className="mt-1 font-display text-[24px] leading-[1.16] font-semibold tracking-tight text-[var(--ink)]">
            Good morning, {config.userName}.
          </h1>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
            You have Tunde at <span className="text-[var(--ink)] font-medium tabular-nums">10:30 WAT</span> and 1 overdue meter errand. Ready when you are.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('briefing')}
          aria-label="Open Daily Briefing"
          className="min-h-[40px] px-3 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[12px] font-semibold text-[#0D6E52] dark:text-[#2FB88D] shrink-0 hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
        >
          Briefing
        </button>
      </div>

      {/* Focal Voice Hub */}
      <div className="py-4 px-4 rounded-3xl bg-[var(--surface)] border border-[var(--border-hairline)] flex flex-col items-center text-center">
        <AcousticOrb
          state={voiceState}
          size="lg"
          onClick={onStartVoice}
          ariaLabel={`Talk to ${config.assistantName}`}
        />
        <div className="mt-3">
          <div className={`text-[13px] font-semibold ${stateMeta.toneClass}`}>
            {config.assistantName} is {stateMeta.label.toLowerCase()}
          </div>
          <p className="mt-0.5 text-[12px] text-[var(--ink-muted)]">
            {stateMeta.hint}
          </p>
        </div>

        <div className="mt-4 w-full flex items-center gap-2">
          <button
            type="button"
            onClick={onStartVoice}
            className="flex-1 min-h-[44px] rounded-xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] text-[13px] font-semibold flex items-center justify-center active:scale-[0.98] transition-transform cursor-pointer"
          >
            Tap to speak
          </button>
          <button
            type="button"
            onClick={() => onNavigate('chat')}
            aria-label="Switch to text conversation"
            className="min-h-[44px] px-3.5 rounded-xl bg-[var(--surface-subtle)] text-[var(--ink)] text-[13px] font-medium flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            Type
          </button>
        </div>
      </div>

      {/* Low-friction Quick Actions */}
      <div>
        <div className="grid grid-cols-4 gap-2">
          {[
            {
              label: 'Remind',
              icon: Bell,
              onClick: () => onNavigate('reminders'),
            },
            {
              label: 'Note',
              icon: StickyNote,
              onClick: () => onNavigate('memory'),
            },
            {
              label: 'Write',
              icon: FilePenLine,
              onClick: () => onNavigate('writing'),
            },
            {
              label: 'Plan',
              icon: Calendar,
              onClick: () => onNavigate('briefing'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="min-h-[60px] py-2.5 px-2 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] flex flex-col items-center justify-center gap-1.5 hover:border-[#0D6E52]/40 dark:hover:border-[#2FB88D]/40 active:scale-[0.97] transition-all cursor-pointer"
              >
                <Icon className="w-[18px] h-[18px] text-[#0D6E52] dark:text-[#2FB88D]" strokeWidth={1.9} />
                <span className="text-[11.5px] font-medium text-[var(--ink)]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Today's Priorities (Compact) */}
      <section aria-labelledby="home-priorities-heading">
        <div className="flex items-center justify-between mb-2">
          <h2
            id="home-priorities-heading"
            className="text-[13px] font-semibold text-[var(--ink)]"
          >
            Next up
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('reminders')}
            className="text-[12px] font-medium text-[#0D6E52] dark:text-[#2FB88D] flex items-center gap-0.5 cursor-pointer"
          >
            All reminders
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-hidden">
          {activeReminders.map((rem) => (
            <div
              key={rem.id}
              className="px-3.5 py-3 flex items-center justify-between gap-3"
            >
              <button
                type="button"
                onClick={() => onToggleReminder(rem.id)}
                aria-label={`Mark "${rem.title}" done`}
                className="w-5 h-5 rounded-full border border-[var(--ink-muted)]/40 hover:border-[#0D6E52] shrink-0 cursor-pointer"
              />
              <button
                type="button"
                onClick={() => onNavigate('reminders')}
                className="flex-1 text-left min-w-0 cursor-pointer"
              >
                <p className="text-[13px] font-medium text-[var(--ink)] truncate">
                  {rem.title}
                </p>
                <p className="text-[11.5px] text-[var(--ink-muted)] tabular-nums">
                  {rem.dueDateLabel} · {rem.dueTimeLabel}
                </p>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section aria-labelledby="home-activity-heading">
        <div className="flex items-center justify-between mb-2">
          <h2
            id="home-activity-heading"
            className="text-[13px] font-semibold text-[var(--ink)]"
          >
            Handled recently
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('activity')}
            className="text-[12px] font-medium text-[#0D6E52] dark:text-[#2FB88D] flex items-center gap-0.5 cursor-pointer"
          >
            History
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {recentActivity.map((act) => (
            <button
              key={act.id}
              type="button"
              onClick={() => onNavigate(act.targetScreen)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center justify-between gap-3 text-left hover:border-[#0D6E52]/35 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-[var(--ink)] truncate">
                  {act.title}
                </p>
                <p className="text-[11.5px] text-[var(--ink-muted)] truncate">
                  {act.summary}
                </p>
              </div>
              <span className="text-[11px] text-[var(--ink-muted)] tabular-nums shrink-0">
                {act.timestamp}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
