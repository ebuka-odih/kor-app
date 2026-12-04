import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  ChevronRight,
  FilePenLine,
  StickyNote,
} from 'lucide-react';
import { ActivityItem, MobileScreenId } from '../../../types/assistant';

interface ActivityHistoryScreenProps {
  activities: ActivityItem[];
  onRevisit: (screen: MobileScreenId) => void;
}

const FILTERS: Array<ActivityItem['category'] | 'All'> = [
  'All',
  'Reminder',
  'Writing',
  'Memory',
  'Briefing',
];

export const ActivityHistoryScreen: React.FC<ActivityHistoryScreenProps> = ({
  activities,
  onRevisit,
}) => {
  const [filter, setFilter] = useState<ActivityItem['category'] | 'All'>('All');

  const filtered = activities.filter((a) =>
    filter === 'All' ? true : a.category === filter
  );

  const iconForCategory = (cat: ActivityItem['category']) => {
    switch (cat) {
      case 'Reminder':
        return Bell;
      case 'Writing':
        return FilePenLine;
      case 'Memory':
        return BookOpen;
      case 'Briefing':
        return Calendar;
      default:
        return StickyNote;
    }
  };

  return (
    <div className="flex flex-col px-4 pt-3 pb-6 space-y-4">
      <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface-subtle)] overflow-x-auto mobile-scroll">
        {FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-[11.5px] font-semibold transition-colors cursor-pointer ${
              filter === cat
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                : 'text-[var(--ink-muted)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[var(--border-hairline)] rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] overflow-hidden">
        {filtered.map((item) => {
          const Icon = iconForCategory(item.category);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onRevisit(item.targetScreen)}
              className="w-full p-3.5 flex items-start gap-3 text-left hover:bg-[var(--surface-subtle)]/50 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#0D6E52]/10 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D] flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-[var(--ink)] truncate">
                    {item.title}
                  </p>
                  <span className="text-[11px] text-[var(--ink-muted)] tabular-nums shrink-0">
                    {item.timestamp}
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] text-[var(--ink-muted)] leading-snug">
                  {item.summary}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-0.5 text-[11.5px] font-semibold text-[#0D6E52] dark:text-[#2FB88D]">
                  Open {item.category.toLowerCase()}
                  <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
