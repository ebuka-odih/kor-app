import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MobileScreenId } from '../../types/assistant';

interface ScreenAtlasSectionProps {
  activeScreen: MobileScreenId;
  onSelectScreen: (screen: MobileScreenId) => void;
}

interface ScreenEntry {
  id: MobileScreenId;
  index: string;
  title: string;
  role: string;
  details: string;
  highlights: string[];
}

const SCREEN_GROUPS: Array<{
  groupTitle: string;
  groupSubtitle: string;
  screens: ScreenEntry[];
}> = [
  {
    groupTitle: '01. First Impression & Voice Core',
    groupSubtitle:
      'Establish presence immediately, minimize setup friction, and let voice lead without hiding text.',
    screens: [
      {
        id: 'onboarding',
        index: '01',
        title: 'Onboarding Flow',
        role: '3-step trust & personalization',
        details:
          'Introduces “just talk” interaction, requests mic access transparently, explains the user-owned memory notebook, and tunes Nigerian English / personality.',
        highlights: ['No long forms', 'Live orb intro', 'Speech style picker'],
      },
      {
        id: 'home',
        index: '02',
        title: 'Home — Assistant Hub',
        role: 'Primary one-handed anchor',
        details:
          'Time-of-day Lagos greeting, contextual brief from Kora, focal Acoustic Orb in the thumb-friendly lower half, 4 quick actions, and next priorities.',
        highlights: ['Single focal orb', 'Compact priorities', 'Uncluttered canvas'],
      },
      {
        id: 'voice',
        index: '03',
        title: 'Voice Conversation',
        role: 'Immersive turn-taking interface',
        details:
          'Live streaming transcript, interrupt-while-speaking control, expandable transcript drawer, and resilient offline & mic-denied recovery states.',
        highlights: ['7 voice states', 'Instant interrupt', 'One-tap text switch'],
      },
      {
        id: 'chat',
        index: '04',
        title: 'Text Conversation',
        role: 'Editorial hybrid thread',
        details:
          'Supports typed requests, playable voice notes, embedded Task Confirmation Cards, and generated writing drafts without feeling like a generic chat clone.',
        highlights: ['Voice note bars', 'Inline task cards', 'Smart action chips'],
      },
    ],
  },
  {
    groupTitle: '02. Everyday Action & Writing',
    groupSubtitle:
      'Turn natural spoken requests into structured reminders and ready-to-send Nigerian & global messages.',
    screens: [
      {
        id: 'reminders',
        index: '05',
        title: 'Tasks & Reminders',
        role: 'Clear commitment tracking',
        details:
          'Segmented views for Upcoming, Overdue, Recurring, and Done tasks with quick voice/text creation, WAT timestamps, inline editing, and tactile completion.',
        highlights: ['Voice-created badge', 'Overdue clarity', 'One-tap complete'],
      },
      {
        id: 'writing',
        index: '06',
        title: 'Writing Assistant',
        role: 'Voice-to-draft studio',
        details:
          'Drafts WhatsApp updates, polished emails, and note summaries. Switch tone between Warm, Direct, Polished, and Casual with instant copy and share.',
        highlights: ['WhatsApp & Email', '4-tone switcher', 'Live editable canvas'],
      },
      {
        id: 'briefing',
        index: '07',
        title: 'Daily Briefing',
        role: 'Personal morning digest',
        details:
          'Warm morning overview with read-aloud option, WAT schedule blocks, priority tasks, and carried-over context from previous voice conversations.',
        highlights: ['Morning summary', 'Schedule blocks', 'Carry-over notes'],
      },
    ],
  },
  {
    groupTitle: '03. Memory, Continuity & Trust',
    groupSubtitle:
      'Show users exactly what their assistant remembers, what it did for them, and how they stay in control.',
    screens: [
      {
        id: 'memory',
        index: '08',
        title: 'Personal Memory',
        role: 'Transparent personal notebook',
        details:
          'Organized into 6 human categories (About me, People I know, Work, Preferences, Dates, Ongoing plans). Every memory is inspectable, editable, and erasable.',
        highlights: ['6 notebook tabs', 'Edit or forget', 'Zero black-box data'],
      },
      {
        id: 'activity',
        index: '09',
        title: 'Activity History',
        role: 'Chronological action log',
        details:
          'Clean timeline of reminders set, WhatsApp drafts written, notes saved, and briefings generated—each row deep-links straight back to its output.',
        highlights: ['Filter by action', 'Tap to revisit', 'Tabular timestamps'],
      },
      {
        id: 'settings',
        index: '10',
        title: 'Settings & Personalization',
        role: 'Identity, voice & bandwidth',
        details:
          'Customize name, personality, Nigerian & global voices, code-switching support, 3G low-bandwidth audio compression, privacy retention, and connected apps.',
        highlights: ['Lagos/Abuja voices', '3G audio mode', 'Yorùbá/Igbo/Hausa roadmap'],
      },
    ],
  },
];

export const ScreenAtlasSection: React.FC<ScreenAtlasSectionProps> = ({
  activeScreen,
  onSelectScreen,
}) => {
  return (
    <section
      id="screens"
      className="py-16 md:py-20 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#0D6E52] dark:text-[#2FB88D]">
            Cohesive Product Architecture
          </p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            Ten screens designed as one continuous conversation.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-muted)]">
            Select any screen card below to inspect it live inside the interactive phone prototype above. Bottom navigation stays anchored to four destinations: Home, Activity, Reminders, and You.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {SCREEN_GROUPS.map((group) => (
            <div key={group.groupTitle} className="space-y-5">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
                <h3 className="font-display text-xl font-semibold">
                  {group.groupTitle}
                </h3>
                <p className="text-[13.5px] text-[var(--ink-muted)] max-w-xl">
                  {group.groupSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {group.screens.map((scr) => {
                  const isCurrent = activeScreen === scr.id;
                  return (
                    <button
                      key={scr.id}
                      type="button"
                      onClick={() => {
                        onSelectScreen(scr.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`group text-left p-5 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
                        isCurrent
                          ? 'bg-[var(--surface)] border-[#0D6E52] dark:border-[#2FB88D] shadow-sm'
                          : 'bg-[var(--surface)] border-[var(--border-hairline)] hover:border-[#0D6E52]/45 dark:hover:border-[#2FB88D]/45'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[12px] text-[var(--ink-muted)] font-mono-tabular">
                          <span>{scr.index}</span>
                          <span className="inline-flex items-center gap-1 font-sans font-semibold text-[#0D6E52] dark:text-[#2FB88D]">
                            {isCurrent ? 'Active in prototype' : 'Load screen'}
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>

                        <h4 className="mt-3 font-display text-[17px] font-semibold text-[var(--ink)]">
                          {scr.title}
                        </h4>
                        <p className="mt-0.5 text-[12.5px] font-medium text-[#0D6E52] dark:text-[#2FB88D]">
                          {scr.role}
                        </p>
                        <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                          {scr.details}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center gap-2 flex-wrap text-[11.5px] text-[var(--ink-muted)]">
                        {scr.highlights.map((h, i) => (
                          <React.Fragment key={h}>
                            {i > 0 && <span aria-hidden="true">·</span>}
                            <span>{h}</span>
                          </React.Fragment>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
