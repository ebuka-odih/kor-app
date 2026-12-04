import React from 'react';
import { Check, Clock, Repeat, Volume2 } from 'lucide-react';
import { ReminderItem } from '../../types/assistant';

interface TaskConfirmationCardProps {
  reminder: ReminderItem;
  onToggleComplete?: (id: string) => void;
  onOpenReminders?: () => void;
  compact?: boolean;
}

export const TaskConfirmationCard: React.FC<TaskConfirmationCardProps> = ({
  reminder,
  onToggleComplete,
  onOpenReminders,
  compact = false,
}) => {
  const isCompleted = reminder.status === 'completed';
  const isOverdue = reminder.status === 'overdue';

  return (
    <div
      className={`rounded-2xl border transition-colors ${
        compact ? 'p-3' : 'p-3.5'
      } ${
        isCompleted
          ? 'bg-[#ECECE7]/70 dark:bg-[#1F2421]/60 border-[var(--border-hairline)]'
          : 'bg-[var(--surface)] border-[var(--border-hairline)] shadow-xs'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggleComplete?.(reminder.id)}
          aria-label={isCompleted ? 'Mark reminder active' : 'Complete reminder'}
          className={`mt-0.5 min-w-[28px] min-h-[28px] w-7 h-7 rounded-full flex items-center justify-center border transition-all cursor-pointer shrink-0 ${
            isCompleted
              ? 'bg-[#0D6E52] dark:bg-[#2FB88D] border-[#0D6E52] dark:border-[#2FB88D] text-white dark:text-[#072219]'
              : isOverdue
              ? 'border-amber-600/60 dark:border-amber-400/60 hover:bg-amber-500/10 text-transparent'
              : 'border-[var(--ink-muted)]/35 hover:border-[#0D6E52] dark:hover:border-[#2FB88D] text-transparent'
          }`}
        >
          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p
              className={`text-[13px] font-semibold leading-snug ${
                isCompleted
                  ? 'line-through text-[var(--ink-muted)]'
                  : 'text-[var(--ink)]'
              }`}
            >
              {reminder.title}
            </p>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-[var(--ink-muted)] tabular-nums">
            <span
              className={`inline-flex items-center gap-1 font-medium ${
                isOverdue && !isCompleted
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-[#0D6E52] dark:text-[#2FB88D]'
              }`}
            >
              <Clock className="w-3 h-3" />
              {reminder.dueDateLabel} · {reminder.dueTimeLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{reminder.category}</span>
            {reminder.recurrence && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Repeat className="w-3 h-3" />
                  {reminder.recurrence}
                </span>
              </>
            )}
            {reminder.createdByVoice && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Volume2 className="w-3 h-3" />
                  Voice
                </span>
              </>
            )}
          </div>

          {!compact && reminder.notes && (
            <p className="mt-1.5 text-[12px] text-[var(--ink-muted)] leading-relaxed">
              {reminder.notes}
            </p>
          )}
        </div>
      </div>

      {onOpenReminders && (
        <div className="mt-2.5 pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between">
          <span className="text-[11px] text-[var(--ink-muted)]">
            {isCompleted ? 'Completed' : isOverdue ? 'Overdue — reschedule?' : 'Saved to Reminders'}
          </span>
          <button
            type="button"
            onClick={onOpenReminders}
            className="text-[11.5px] font-semibold text-[#0D6E52] dark:text-[#2FB88D] hover:underline cursor-pointer"
          >
            Open list
          </button>
        </div>
      )}
    </div>
  );
};
