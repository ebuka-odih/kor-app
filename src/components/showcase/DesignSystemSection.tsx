import React from 'react';
import { Moon, Smartphone, Sun } from 'lucide-react';
import { PlatformOS } from '../../types/assistant';

interface DesignSystemSectionProps {
  isDark: boolean;
  platform: PlatformOS;
  onToggleTheme: () => void;
  onSetPlatform: (p: PlatformOS) => void;
}

const COLOR_TOKENS = [
  {
    name: 'Mineral Canvas (60%)',
    lightHex: '#F6F6F3',
    darkHex: '#0F1110',
    usage: 'Primary screen canvas — daylight-legible outdoors in Lagos, restful at night.',
  },
  {
    name: 'Elevated Surface (30%)',
    lightHex: '#FFFFFF',
    darkHex: '#171A18',
    usage: 'Cards, confirmation surfaces, and bottom navigation bars with 1px hairline borders.',
  },
  {
    name: 'Primary Ink',
    lightHex: '#161817',
    darkHex: '#F2F3F0',
    usage: 'High-contrast body prose & headings (>13:1 WCAG AAA legibility).',
  },
  {
    name: 'Viridian Jade (10% Accent)',
    lightHex: '#0D6E52',
    darkHex: '#2FB88D',
    usage: 'Acoustic Orb identity, active voice states, and primary thumb-zone CTAs.',
  },
  {
    name: 'Warm Amber Accent',
    lightHex: '#B87314',
    darkHex: '#E5A93C',
    usage: 'Thinking state, overdue reminders, and morning briefing warmth.',
  },
];

export const DesignSystemSection: React.FC<DesignSystemSectionProps> = ({
  isDark,
  platform,
  onToggleTheme,
  onSetPlatform,
}) => {
  return (
    <section
      id="design-system"
      className="py-16 md:py-20 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0D6E52] dark:text-[#2FB88D]">
              Visual Identity & System
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
              Warm Mineral Light (Recommended) & Nocturne Obsidian Dark.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-muted)]">
              We recommend Warm Mineral Light as the primary daytime default—optimized for harsh outdoor sunlight readability and notebook calm—paired seamlessly with Nocturne Obsidian for evening planning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="min-h-[42px] px-4 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)] text-[13px] font-semibold flex items-center gap-2 cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {isDark ? 'Switch to Mineral Light' : 'Preview Nocturne Dark'}
            </button>
            <div className="flex items-center p-1 rounded-xl bg-[var(--surface-subtle)]">
              {(['ios', 'android'] as PlatformOS[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onSetPlatform(p)}
                  className={`px-3 py-1.5 rounded-lg text-[12.5px] font-semibold flex items-center gap-1.5 cursor-pointer ${
                    platform === p
                      ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  {p === 'ios' ? 'iOS' : 'Android'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Palette & Typography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Color Tokens */}
          <div className="lg:col-span-7 p-6 rounded-3xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">
                60-30-10 Color Discipline
              </h3>
              <span className="text-[12px] text-[var(--ink-muted)]">
                Zero generic purple AI gradients
              </span>
            </div>

            <div className="divide-y divide-[var(--border-hairline)]">
              {COLOR_TOKENS.map((token) => (
                <div
                  key={token.name}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex items-center -space-x-2 shrink-0">
                      <span
                        style={{ backgroundColor: token.lightHex }}
                        className="w-8 h-8 rounded-full border border-black/15"
                        title={`Light: ${token.lightHex}`}
                      />
                      <span
                        style={{ backgroundColor: token.darkHex }}
                        className="w-8 h-8 rounded-full border border-white/20"
                        title={`Dark: ${token.darkHex}`}
                      />
                    </div>
                    <div>
                      <div className="text-[13.5px] font-semibold text-[var(--ink)]">
                        {token.name}
                      </div>
                      <div className="text-[12px] text-[var(--ink-muted)]">
                        {token.usage}
                      </div>
                    </div>
                  </div>
                  <div className="text-[12px] font-mono-tabular text-[var(--ink-muted)] shrink-0">
                    {token.lightHex} / {token.darkHex}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography & Spacing */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-[var(--surface)] border border-[var(--border-hairline)] flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-display text-lg font-semibold">
                Typography & Spacing Scale
              </h3>
              <div className="mt-5 space-y-4">
                <div className="pb-4 border-b border-[var(--border-hairline)]">
                  <div className="text-[11.5px] text-[var(--ink-muted)]">
                    Display & Greetings · Bricolage Grotesque
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold">
                    Good morning, Tomiwa.
                  </div>
                </div>
                <div className="pb-4 border-b border-[var(--border-hairline)]">
                  <div className="text-[11.5px] text-[var(--ink-muted)]">
                    Conversational Prose & UI · Plus Jakarta Sans
                  </div>
                  <div className="mt-1 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
                    Speak naturally in Nigerian or Global English—reminders, WhatsApp drafts, and personal notes stay effortless.
                  </div>
                </div>
                <div>
                  <div className="text-[11.5px] text-[var(--ink-muted)]">
                    WAT Time & Durations · JetBrains Mono (Tabular)
                  </div>
                  <div className="mt-1 font-mono-tabular text-[14px] text-[#0D6E52] dark:text-[#2FB88D]">
                    09:00 WAT · Tomorrow · 0:05 voice note
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)] grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)]">
                <div className="font-mono-tabular text-[14px] font-semibold">44px+</div>
                <div className="text-[11px] text-[var(--ink-muted)]">Touch targets</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)]">
                <div className="font-mono-tabular text-[14px] font-semibold">16 / 24</div>
                <div className="text-[11px] text-[var(--ink-muted)]">Card radii (px)</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)]">
                <div className="font-mono-tabular text-[14px] font-semibold">4 Tabs</div>
                <div className="text-[11px] text-[var(--ink-muted)]">Thumb nav cap</div>
              </div>
            </div>
          </div>
        </div>

        {/* Cross-Platform & Nigerian Market Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)]">
            <h3 className="font-display text-[16px] font-semibold">
              iOS & Android Shared System
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-muted)]">
              Shared color, typography, and Acoustic Orb across both OSes—while honoring iOS centered titles, ChevronBack, and Dynamic Island spacing vs Android Material left-aligned headers and punch-hole top bars.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)]">
            <h3 className="font-display text-[16px] font-semibold">
              Nigerian English & Code-Switching
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-muted)]">
              Built for natural Lagos/Abuja speech patterns (“abeg”, “no wahala”, “wetin dey”), local names (Chinedu, Tunde, Adaobi), and WAT time defaults without any stereotypical visual clichés.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)]">
            <h3 className="font-display text-[16px] font-semibold">
              Low-Bandwidth & One-Handed
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-muted)]">
              Zero heavy raster bloat—pure vector orb, compressed 3G audio option, local offline voice queueing, and all primary voice triggers anchored in the bottom 40% thumb zone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
