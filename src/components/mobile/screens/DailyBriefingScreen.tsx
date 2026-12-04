import React from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Volume2 } from 'lucide-react';
import {
  AssistantConfig,
  BriefingScheduleItem,
  MobileScreenId,
  ReminderItem,
} from '../../../types/assistant';

interface DailyBriefingScreenProps {
  config: AssistantConfig;
  schedule: BriefingScheduleItem[];
  reminders: ReminderItem[];
  onListenBriefing: () => void;
  onNavigate: (screen: MobileScreenId) => void;
  onToggleReminder: (id: string) => void;
}

export const DailyBriefingScreen: React.FC<DailyBriefingScreenProps> = ({
  config,
  schedule,
  reminders,
  onListenBriefing,
  onNavigate,
  onToggleReminder,
}) => {
  const priorityTasks = reminders
    .filter((r) => r.status === 'upcoming' || r.status === 'overdue')
    .slice(0, 3);

  return (
    <div className="flex flex-col px-4 pt-3 pb-6 space-y-5">
      {/* Morning Editorial Digest */}
      <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11.5px] font-medium text-[var(--ink-muted)] tabular-nums">
            Friday, Dec 4 · Morning Briefing
          </span>
          <button
            type="button"
            onClick={onListenBriefing}
            className="min-h-[34px] px-2.5 rounded-lg bg-[#0D6E52]/10 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D] text-[11.5px] font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            Read aloud
          </button>
        </div>

        <h2 className="font-display text-[19px] leading-snug font-semibold text-[var(--ink)]">
          A steady Friday, {config.userName}. Front-load Lekki before 4 PM.
        </h2>
        <p className="text-[13px] leading-relaxed text-[var(--ink-muted)]">
          You have three focused blocks today, starting with Tunde on Admiralty Way at 10:30 WAT. Your Eko Electric token reminder carried over from yesterday—grab it before your 4 PM admin wrap-up.
        </p>
      </div>

      {/* Today's Schedule */}
      <section aria-labelledby="briefing-schedule-title" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3
            id="briefing-schedule-title"
            className="text-[13px] font-semibold text-[var(--ink)] flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5 text-[#0D6E52] dark:text-[#2FB88D]" />
            Today’s schedule
          </h3>
          <span className="text-[11.5px] text-[var(--ink-muted)] tabular-nums">
            {schedule.length} blocks
          </span>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-hidden">
          {schedule.map((item) => (
            <div key={item.id} className="p-3.5 flex items-start gap-3">
              <div className="w-16 shrink-0 pt-0.5">
                <div className="text-[12px] font-semibold font-mono-tabular text-[#0D6E52] dark:text-[#2FB88D]">
                  {item.time.replace(' WAT', '')}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] tabular-nums">
                  {item.duration}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-[var(--ink)]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[var(--ink-muted)] flex items-center gap-1">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{item.locationOrContext}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Priority Reminders */}
      <section aria-labelledby="briefing-tasks-title" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3
            id="briefing-tasks-title"
            className="text-[13px] font-semibold text-[var(--ink)] flex items-center gap-1.5"
          >
            <Clock className="w-3.5 h-3.5 text-[#B87314] dark:text-[#E5A93C]" />
            Priority reminders
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('reminders')}
            className="text-[12px] font-medium text-[#0D6E52] dark:text-[#2FB88D] cursor-pointer"
          >
            Manage
          </button>
        </div>

        <div className="space-y-2">
          {priorityTasks.map((task) => (
            <div
              key={task.id}
              className="px-3.5 py-2.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-center gap-3"
            >
              <button
                type="button"
                onClick={() => onToggleReminder(task.id)}
                aria-label={`Complete ${task.title}`}
                className="text-[var(--ink-muted)] hover:text-[#0D6E52] dark:hover:text-[#2FB88D] cursor-pointer shrink-0"
              >
                <CheckCircle2 className="w-4 h-4" />
              </button>
              <div className="flex-1 min-w-0">
                <p className="text-[12.5px] font-semibold text-[var(--ink)] truncate">
                  {task.title}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] tabular-nums">
                  {task.dueDateLabel} · {task.dueTimeLabel}
                  {task.status === 'overdue' && ' · Overdue'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Carry-over Context */}
      <section className="p-3.5 rounded-2xl bg-[var(--surface-subtle)]/80 space-y-1.5">
        <h3 className="text-[12px] font-semibold text-[var(--ink)]">
          Carried over from yesterday’s voice notes
        </h3>
        <p className="text-[12px] leading-relaxed text-[var(--ink-muted)]">
          • Funke needs cake confirmation by Dec 15 for Mum’s dinner.
          <br />• Seyi asked for Phase 2 UX audit lines inside today’s invoice.
        </p>
      </section>
    </div>
  );
};
