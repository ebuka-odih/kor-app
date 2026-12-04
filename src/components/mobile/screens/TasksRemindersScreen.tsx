import React, { useState } from 'react';
import { Mic, Pencil, Plus, Trash2, X } from 'lucide-react';
import { TaskConfirmationCard } from '../TaskConfirmationCard';
import { ReminderItem, ReminderStatus } from '../../../types/assistant';

interface TasksRemindersScreenProps {
  reminders: ReminderItem[];
  onToggleComplete: (id: string) => void;
  onAddReminder: (reminder: Omit<ReminderItem, 'id'>) => void;
  onUpdateReminder: (id: string, patch: Partial<ReminderItem>) => void;
  onDeleteReminder: (id: string) => void;
  onOpenVoiceForTask: () => void;
}

const FILTER_TABS: Array<{ id: ReminderStatus | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'recurring', label: 'Recurring' },
  { id: 'completed', label: 'Done' },
];

export const TasksRemindersScreen: React.FC<TasksRemindersScreenProps> = ({
  reminders,
  onToggleComplete,
  onAddReminder,
  onUpdateReminder,
  onDeleteReminder,
  onOpenVoiceForTask,
}) => {
  const [filter, setFilter] = useState<ReminderStatus | 'all'>('all');
  const [quickTitle, setQuickTitle] = useState('');
  const [quickTime, setQuickTime] = useState('Tomorrow · 09:00 WAT');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editTime, setEditTime] = useState('');

  const filtered = reminders.filter((r) =>
    filter === 'all' ? true : r.status === filter
  );

  const handleQuickCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    const [datePart, timePart] = quickTime.split('·').map((s) => s.trim());
    onAddReminder({
      title: quickTitle.trim(),
      dueDateLabel: datePart || 'Tomorrow',
      dueTimeLabel: timePart || '09:00 WAT',
      category: 'Personal',
      status: 'upcoming',
      createdByVoice: false,
    });
    setQuickTitle('');
  };

  const startEdit = (rem: ReminderItem) => {
    setEditingId(rem.id);
    setEditTitle(rem.title);
    setEditTime(`${rem.dueDateLabel} · ${rem.dueTimeLabel}`);
  };

  const saveEdit = (id: string) => {
    if (!editTitle.trim()) return;
    const [datePart, timePart] = editTime.split('·').map((s) => s.trim());
    onUpdateReminder(id, {
      title: editTitle.trim(),
      dueDateLabel: datePart || 'Tomorrow',
      dueTimeLabel: timePart || '09:00 WAT',
    });
    setEditingId(null);
  };

  return (
    <div className="flex flex-col px-4 pt-3 pb-6 space-y-4">
      {/* Quick Voice or Text Creation */}
      <form
        onSubmit={handleQuickCreate}
        className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-2"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={quickTitle}
            onChange={(e) => setQuickTitle(e.target.value)}
            placeholder="Quick reminder (e.g. Call Chinedu)…"
            className="flex-1 min-h-[40px] px-3 rounded-xl bg-[var(--surface-subtle)] text-[13px] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-1 focus:ring-[#0D6E52]"
          />
          <button
            type="button"
            onClick={onOpenVoiceForTask}
            aria-label="Speak reminder"
            className="min-w-[40px] min-h-[40px] rounded-xl bg-[#0D6E52]/12 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Mic className="w-4 h-4" />
          </button>
          <button
            type="submit"
            disabled={!quickTitle.trim()}
            aria-label="Add reminder"
            className="min-w-[40px] min-h-[40px] rounded-xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        {quickTitle.trim().length > 0 && (
          <input
            type="text"
            value={quickTime}
            onChange={(e) => setQuickTime(e.target.value)}
            aria-label="Due date and time"
            className="w-full h-9 px-3 rounded-lg bg-[var(--surface-subtle)] text-[12px] font-mono-tabular text-[var(--ink-muted)] focus:outline-none"
          />
        )}
      </form>

      {/* Segmented Filter Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface-subtle)] overflow-x-auto mobile-scroll">
        {FILTER_TABS.map((t) => {
          const active = filter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Reminders List */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="py-10 px-4 text-center rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)]">
            <p className="text-[13.5px] font-semibold text-[var(--ink)]">
              Nothing in {filter}
            </p>
            <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
              Tap the mic above and say “Remind me to…” anytime.
            </p>
          </div>
        ) : (
          filtered.map((rem) => (
            <div key={rem.id} className="space-y-1.5">
              {editingId === rem.id ? (
                <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[#0D6E52] dark:border-[#2FB88D] space-y-2">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-lg bg-[var(--surface-subtle)] text-[13px] font-medium focus:outline-none"
                  />
                  <input
                    type="text"
                    value={editTime}
                    onChange={(e) => setEditTime(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-lg bg-[var(--surface-subtle)] text-[12px] font-mono-tabular focus:outline-none"
                  />
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1.5 rounded-lg text-[12px] text-[var(--ink-muted)] cursor-pointer flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" /> Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => saveEdit(rem.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] text-[12px] font-semibold cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative group">
                  <TaskConfirmationCard
                    reminder={rem}
                    onToggleComplete={onToggleComplete}
                  />
                  <div className="mt-1 flex items-center justify-end gap-3 px-2 text-[11px] text-[var(--ink-muted)]">
                    <button
                      type="button"
                      onClick={() => startEdit(rem)}
                      className="inline-flex items-center gap-1 hover:text-[var(--ink)] cursor-pointer py-1"
                    >
                      <Pencil className="w-3 h-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteReminder(rem.id)}
                      className="inline-flex items-center gap-1 hover:text-rose-600 cursor-pointer py-1"
                    >
                      <Trash2 className="w-3 h-3" /> Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
