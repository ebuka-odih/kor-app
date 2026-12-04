import React, { useState } from 'react';
import { BookOpen, Pencil, Plus, Trash2, X } from 'lucide-react';
import { MemoryCategory, MemoryItem } from '../../../types/assistant';

interface PersonalMemoryScreenProps {
  assistantName: string;
  memories: MemoryItem[];
  onAddMemory: (mem: Omit<MemoryItem, 'id'>) => void;
  onUpdateMemory: (id: string, patch: Partial<MemoryItem>) => void;
  onDeleteMemory: (id: string) => void;
}

const CATEGORIES: Array<MemoryCategory | 'All'> = [
  'All',
  'About me',
  'People I know',
  'Work and projects',
  'Preferences',
  'Important dates',
  'Ongoing plans',
];

export const PersonalMemoryScreen: React.FC<PersonalMemoryScreenProps> = ({
  assistantName,
  memories,
  onAddMemory,
  onUpdateMemory,
  onDeleteMemory,
}) => {
  const [selectedCat, setSelectedCat] = useState<MemoryCategory | 'All'>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDetail, setEditDetail] = useState('');
  const [adding, setAdding] = useState(false);
  const [newCategory, setNewCategory] = useState<MemoryCategory>('People I know');
  const [newTitle, setNewTitle] = useState('');
  const [newDetail, setNewDetail] = useState('');

  const visible = memories.filter((m) =>
    selectedCat === 'All' ? true : m.category === selectedCat
  );

  const handleStartEdit = (m: MemoryItem) => {
    setEditingId(m.id);
    setEditTitle(m.title);
    setEditDetail(m.detail);
  };

  const handleSaveEdit = (id: string) => {
    if (!editTitle.trim()) return;
    onUpdateMemory(id, {
      title: editTitle.trim(),
      detail: editDetail.trim(),
      updatedAt: 'Edited just now',
    });
    setEditingId(null);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddMemory({
      category: newCategory,
      title: newTitle.trim(),
      detail: newDetail.trim() || newTitle.trim(),
      updatedAt: 'Saved just now',
      sourceLabel: 'Added manually',
    });
    setNewTitle('');
    setNewDetail('');
    setAdding(false);
  };

  return (
    <div className="flex flex-col px-4 pt-3 pb-6 space-y-4">
      {/* Trust & Notebook Header */}
      <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#0D6E52]/10 dark:bg-[#2FB88D]/15 text-[#0D6E52] dark:text-[#2FB88D] flex items-center justify-center shrink-0">
          <BookOpen className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <h2 className="text-[13.5px] font-semibold text-[var(--ink)]">
            Your Personal Notebook
          </h2>
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--ink-muted)]">
            {assistantName} keeps these notes to tailor reminders and messages—never hidden. Inspect, rewrite, or erase any entry.
          </p>
        </div>
      </div>

      {/* Category Filter + Add */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto mobile-scroll pb-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] border-transparent'
                    : 'bg-[var(--surface)] border-[var(--border-hairline)] text-[var(--ink-muted)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setAdding((v) => !v)}
          aria-label="Add new memory note"
          className="min-w-[40px] min-h-[40px] rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[#0D6E52] dark:text-[#2FB88D] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* New Memory Form */}
      {adding && (
        <form
          onSubmit={handleCreate}
          className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[#0D6E52] dark:border-[#2FB88D] space-y-2.5"
        >
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as MemoryCategory)}
            aria-label="Memory category"
            className="w-full h-9 px-2.5 rounded-lg bg-[var(--surface-subtle)] text-[12.5px] font-medium focus:outline-none"
          >
            {CATEGORIES.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="What should I remember?"
            className="w-full h-9 px-2.5 rounded-lg bg-[var(--surface-subtle)] text-[13px] focus:outline-none"
          />
          <textarea
            rows={2}
            value={newDetail}
            onChange={(e) => setNewDetail(e.target.value)}
            placeholder="Helpful context (optional)"
            className="w-full p-2.5 rounded-lg bg-[var(--surface-subtle)] text-[12.5px] resize-none focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="px-3 py-1.5 text-[12px] text-[var(--ink-muted)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-lg bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] text-[12px] font-semibold cursor-pointer"
            >
              Save note
            </button>
          </div>
        </form>
      )}

      {/* Notebook Cards */}
      <div className="space-y-2.5">
        {visible.map((mem) => (
          <div
            key={mem.id}
            className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)]"
          >
            {editingId === mem.id ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-lg bg-[var(--surface-subtle)] text-[13px] font-semibold focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={editDetail}
                  onChange={(e) => setEditDetail(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-[var(--surface-subtle)] text-[12.5px] resize-none focus:outline-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="px-2.5 py-1 text-[12px] text-[var(--ink-muted)] flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveEdit(mem.id)}
                    className="px-3 py-1 rounded-lg bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] text-[12px] font-semibold cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
                  <span className="font-semibold text-[#0D6E52] dark:text-[#2FB88D]">
                    {mem.category}
                  </span>
                  <span>
                    {mem.updatedAt} · {mem.sourceLabel}
                  </span>
                </div>
                <h3 className="mt-1 text-[13.5px] font-semibold text-[var(--ink)] leading-snug">
                  {mem.title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                  {mem.detail}
                </p>
                <div className="mt-2.5 pt-2 border-t border-[var(--border-hairline)] flex items-center justify-end gap-4 text-[11.5px] text-[var(--ink-muted)]">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(mem)}
                    className="inline-flex items-center gap-1 hover:text-[var(--ink)] cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteMemory(mem.id)}
                    className="inline-flex items-center gap-1 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" /> Forget
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
