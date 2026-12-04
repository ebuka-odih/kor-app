import React from 'react';
import {
  ArrowLeft,
  BatteryFull,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Home,
  ListChecks,
  Mic,
  User,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  ActivityItem,
  AssistantConfig,
  BottomNavTab,
  BriefingScheduleItem,
  ChatMessage,
  MemoryItem,
  MobileScreenId,
  PlatformOS,
  ReminderItem,
  VoiceScenario,
  VoiceState,
  WritingDraft,
} from '../../types/assistant';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { VoiceScreen } from './screens/VoiceScreen';
import { TextConversationScreen } from './screens/TextConversationScreen';
import { TasksRemindersScreen } from './screens/TasksRemindersScreen';
import { WritingAssistantScreen } from './screens/WritingAssistantScreen';
import { PersonalMemoryScreen } from './screens/PersonalMemoryScreen';
import { DailyBriefingScreen } from './screens/DailyBriefingScreen';
import { ActivityHistoryScreen } from './screens/ActivityHistoryScreen';
import { SettingsScreen } from './screens/SettingsScreen';

interface MobilePrototypeShellProps {
  platform: PlatformOS;
  isDark: boolean;
  activeScreen: MobileScreenId;
  config: AssistantConfig;
  voiceState: VoiceState;
  amplitude: number;
  liveTranscript: string;
  assistantSpeech: string;
  lastCreatedReminder?: ReminderItem;
  toastMessage: string | null;
  reminders: ReminderItem[];
  memories: MemoryItem[];
  drafts: WritingDraft[];
  activities: ActivityItem[];
  messages: ChatMessage[];
  schedule: BriefingScheduleItem[];
  onToggleTheme: () => void;
  onNavigate: (screen: MobileScreenId) => void;
  onUpdateConfig: (patch: Partial<AssistantConfig>) => void;
  onSetVoiceState: (state: VoiceState) => void;
  onRunScenario: (scenario: VoiceScenario) => void;
  onStartLiveMic: () => void;
  onInterrupt: () => void;
  onStopVoice: () => void;
  onSendMessage: (text: string) => void;
  onToggleReminder: (id: string) => void;
  onAddReminder: (rem: Omit<ReminderItem, 'id'>) => void;
  onUpdateReminder: (id: string, patch: Partial<ReminderItem>) => void;
  onDeleteReminder: (id: string) => void;
  onUpdateDraft: (id: string, patch: Partial<WritingDraft>) => void;
  onCreateDraft: (draft: Omit<WritingDraft, 'id'>) => void;
  onAddMemory: (mem: Omit<MemoryItem, 'id'>) => void;
  onUpdateMemory: (id: string, patch: Partial<MemoryItem>) => void;
  onDeleteMemory: (id: string) => void;
  onListenBriefing: () => void;
  fullBleedMobile?: boolean;
}

const SCREEN_TITLES: Record<MobileScreenId, string> = {
  onboarding: '',
  home: 'Kora',
  voice: 'Voice',
  chat: 'Conversation',
  reminders: 'Reminders',
  writing: 'Writing',
  memory: 'Personal Memory',
  briefing: 'Daily Briefing',
  activity: 'Activity',
  settings: 'You',
};

export const MobilePrototypeShell: React.FC<MobilePrototypeShellProps> = ({
  platform,
  isDark,
  activeScreen,
  config,
  voiceState,
  amplitude,
  liveTranscript,
  assistantSpeech,
  lastCreatedReminder,
  toastMessage,
  reminders,
  memories,
  drafts,
  activities,
  messages,
  schedule,
  onToggleTheme,
  onNavigate,
  onUpdateConfig,
  onSetVoiceState,
  onRunScenario,
  onStartLiveMic,
  onInterrupt,
  onStopVoice,
  onSendMessage,
  onToggleReminder,
  onAddReminder,
  onUpdateReminder,
  onDeleteReminder,
  onUpdateDraft,
  onCreateDraft,
  onAddMemory,
  onUpdateMemory,
  onDeleteMemory,
  onListenBriefing,
  fullBleedMobile = false,
}) => {
  const isOnboarding = activeScreen === 'onboarding';
  const isVoiceScreen = activeScreen === 'voice';
  const showBottomNav = !isOnboarding && !isVoiceScreen;

  const activeTab: BottomNavTab =
    activeScreen === 'home'
      ? 'home'
      : activeScreen === 'activity'
      ? 'activity'
      : activeScreen === 'reminders'
      ? 'reminders'
      : activeScreen === 'settings' || activeScreen === 'memory'
      ? 'you'
      : 'home';

  const needsBackButton =
    activeScreen === 'voice' ||
    activeScreen === 'chat' ||
    activeScreen === 'writing' ||
    activeScreen === 'memory' ||
    activeScreen === 'briefing';

  const handleBack = () => {
    if (activeScreen === 'memory') {
      onNavigate('settings');
    } else {
      onNavigate('home');
    }
  };

  const screenTitle =
    activeScreen === 'home'
      ? config.assistantName
      : SCREEN_TITLES[activeScreen];

  return (
    <div
      className={`relative flex flex-col overflow-hidden bg-[var(--canvas)] text-[var(--ink)] select-none ${
        fullBleedMobile
          ? 'w-full h-[100dvh] rounded-none border-0'
          : platform === 'ios'
          ? 'w-[382px] max-w-full h-[760px] rounded-[46px] border-[8px] border-[#1D1F1E] dark:border-[#2B2F2D] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28)]'
          : 'w-[382px] max-w-full h-[760px] rounded-[34px] border-[7px] border-[#222524] dark:border-[#2E3230] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28)]'
      }`}
    >
      {/* Platform Status Bar (WAT Time & Connectivity) */}
      <div className="relative shrink-0 h-11 px-6 flex items-center justify-between text-[11.5px] font-semibold tabular-nums bg-[var(--canvas)] z-20">
        <span>09:41</span>

        {/* Hardware Cutout */}
        {!fullBleedMobile && (
          <div aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 top-2.5">
            {platform === 'ios' ? (
              <div className="w-24 h-[22px] rounded-full bg-[#111312]" />
            ) : (
              <div className="w-3.5 h-3.5 rounded-full bg-[#111312]" />
            )}
          </div>
        )}

        <div className="flex items-center gap-1.5">
          {voiceState === 'offline' ? (
            <WifiOff className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          ) : (
            <Wifi className="w-3.5 h-3.5" />
          )}
          <BatteryFull className="w-4 h-4" />
        </div>
      </div>

      {/* Platform-Conscious Top App Bar (compact 48px) */}
      {!isOnboarding && activeScreen !== 'home' && (
        <div
          className={`shrink-0 h-12 px-4 flex items-center border-b border-[var(--border-hairline)] bg-[var(--canvas)] z-10 ${
            platform === 'ios' ? 'justify-between' : 'gap-2'
          }`}
        >
          {needsBackButton ? (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="min-w-[40px] min-h-[40px] -ml-2 flex items-center justify-center text-[#0D6E52] dark:text-[#2FB88D] cursor-pointer"
            >
              {platform === 'ios' ? (
                <ChevronLeft className="w-5 h-5" />
              ) : (
                <ArrowLeft className="w-5 h-5 text-[var(--ink)]" />
              )}
            </button>
          ) : (
            <div className={platform === 'ios' ? 'w-10' : 'hidden'} />
          )}

          <h2
            className={`font-display text-[16px] font-semibold tracking-tight truncate ${
              platform === 'ios'
                ? 'flex-1 text-center'
                : 'flex-1 text-left'
            }`}
          >
            {screenTitle}
          </h2>

          {/* Right slot */}
          {activeScreen === 'chat' ? (
            <button
              type="button"
              onClick={() => onNavigate('voice')}
              className="min-h-[36px] px-2.5 rounded-lg text-[12px] font-semibold text-[#0D6E52] dark:text-[#2FB88D] cursor-pointer"
            >
              Voice
            </button>
          ) : (
            <div className="w-10" />
          )}
        </div>
      )}

      {/* Confirmation Toast */}
      {toastMessage && (
        <div className="absolute top-14 left-4 right-4 z-30 pointer-events-none flex justify-center">
          <div className="px-3.5 py-2 rounded-xl bg-[#161817] dark:bg-[#F2F3F0] text-white dark:text-[#161817] text-[12px] font-medium shadow-md flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2FB88D] dark:text-[#0D6E52] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Main Scrollable Screen Body */}
      <div className="flex-1 overflow-y-auto mobile-scroll relative">
        {activeScreen === 'onboarding' && (
          <OnboardingScreen
            config={config}
            onUpdateConfig={onUpdateConfig}
            onFinish={() => onNavigate('home')}
          />
        )}

        {activeScreen === 'home' && (
          <HomeScreen
            config={config}
            voiceState={voiceState}
            reminders={reminders}
            activities={activities}
            onStartVoice={() => {
              onNavigate('voice');
              onStartLiveMic();
            }}
            onNavigate={onNavigate}
            onToggleReminder={onToggleReminder}
          />
        )}

        {activeScreen === 'voice' && (
          <VoiceScreen
            config={config}
            voiceState={voiceState}
            amplitude={amplitude}
            liveTranscript={liveTranscript}
            assistantSpeech={assistantSpeech}
            lastCreatedReminder={lastCreatedReminder}
            messages={messages}
            onSetVoiceState={onSetVoiceState}
            onRunScenario={onRunScenario}
            onStartLiveMic={onStartLiveMic}
            onInterrupt={onInterrupt}
            onStopVoice={onStopVoice}
            onSwitchToText={() => onNavigate('chat')}
            onNavigate={onNavigate}
            onToggleReminder={onToggleReminder}
          />
        )}

        {activeScreen === 'chat' && (
          <TextConversationScreen
            config={config}
            messages={messages}
            onSendMessage={onSendMessage}
            onSwitchToVoice={() => onNavigate('voice')}
            onNavigate={onNavigate}
            onToggleReminder={onToggleReminder}
          />
        )}

        {activeScreen === 'reminders' && (
          <TasksRemindersScreen
            reminders={reminders}
            onToggleComplete={onToggleReminder}
            onAddReminder={onAddReminder}
            onUpdateReminder={onUpdateReminder}
            onDeleteReminder={onDeleteReminder}
            onOpenVoiceForTask={() => {
              onNavigate('voice');
              onStartLiveMic();
            }}
          />
        )}

        {activeScreen === 'writing' && (
          <WritingAssistantScreen
            drafts={drafts}
            onUpdateDraft={onUpdateDraft}
            onCreateDraft={onCreateDraft}
            onOpenVoiceToWrite={() => {
              onNavigate('voice');
              onStartLiveMic();
            }}
          />
        )}

        {activeScreen === 'memory' && (
          <PersonalMemoryScreen
            assistantName={config.assistantName}
            memories={memories}
            onAddMemory={onAddMemory}
            onUpdateMemory={onUpdateMemory}
            onDeleteMemory={onDeleteMemory}
          />
        )}

        {activeScreen === 'briefing' && (
          <DailyBriefingScreen
            config={config}
            schedule={schedule}
            reminders={reminders}
            onListenBriefing={onListenBriefing}
            onNavigate={onNavigate}
            onToggleReminder={onToggleReminder}
          />
        )}

        {activeScreen === 'activity' && (
          <ActivityHistoryScreen
            activities={activities}
            onRevisit={onNavigate}
          />
        )}

        {activeScreen === 'settings' && (
          <SettingsScreen
            config={config}
            isDark={isDark}
            onToggleTheme={onToggleTheme}
            onUpdateConfig={onUpdateConfig}
            onNavigate={onNavigate}
            onReplayOnboarding={() => onNavigate('onboarding')}
          />
        )}
      </div>

      {/* Persistent One-Handed Voice Access Button on Secondary Tabs */}
      {showBottomNav && activeScreen !== 'home' && activeScreen !== 'chat' && (
        <button
          type="button"
          onClick={() => {
            onNavigate('voice');
            onStartLiveMic();
          }}
          aria-label={`Talk to ${config.assistantName}`}
          className="absolute right-4 bottom-20 z-20 w-12 h-12 rounded-full bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] shadow-lg shadow-[#0D6E52]/25 flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
        >
          <Mic className="w-5 h-5" />
        </button>
      )}

      {/* 4-Destination Bottom Navigation */}
      {showBottomNav && (
        <nav
          aria-label="Mobile app navigation"
          className="shrink-0 h-16 px-2 border-t border-[var(--border-hairline)] bg-[var(--surface)]/95 backdrop-blur-md grid grid-cols-4 items-center z-20"
        >
          {[
            { id: 'home' as const, label: 'Home', icon: Home, target: 'home' as MobileScreenId },
            { id: 'activity' as const, label: 'Activity', icon: Clock, target: 'activity' as MobileScreenId },
            { id: 'reminders' as const, label: 'Reminders', icon: ListChecks, target: 'reminders' as MobileScreenId },
            { id: 'you' as const, label: 'You', icon: User, target: 'settings' as MobileScreenId },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.target)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0D6E52] dark:text-[#2FB88D]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="w-[20px] h-[20px]" strokeWidth={isActive ? 2.3 : 1.75} />
                <span className="text-[10.5px] font-semibold tracking-tight">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Platform Bottom Home Gesture Indicator */}
      {!fullBleedMobile && (
        <div
          aria-hidden="true"
          className="shrink-0 h-5 flex items-center justify-center bg-[var(--surface)]"
        >
          <span
            className={`rounded-full bg-[var(--ink)]/25 ${
              platform === 'ios' ? 'w-28 h-1' : 'w-20 h-1'
            }`}
          />
        </div>
      )}
    </div>
  );
};
