export type PlatformOS = 'ios' | 'android';

export type MobileScreenId =
  | 'onboarding'
  | 'home'
  | 'voice'
  | 'chat'
  | 'reminders'
  | 'writing'
  | 'memory'
  | 'briefing'
  | 'activity'
  | 'settings';

export type BottomNavTab = 'home' | 'activity' | 'reminders' | 'you';

export type VoiceState =
  | 'idle'
  | 'listening'
  | 'processing'
  | 'speaking'
  | 'interrupted'
  | 'offline'
  | 'mic-denied';

export type PersonalityStyle = 'calm' | 'friendly' | 'witty' | 'direct';

export type SpeechStyle =
  | 'nigerian-english'
  | 'pidgin-warm'
  | 'global-english';

export type VoiceProfile = 'lagos-warm' | 'abuja-crisp' | 'london-calm' | 'accra-clear';

export type ReminderStatus = 'upcoming' | 'overdue' | 'recurring' | 'completed';

export interface ReminderItem {
  id: string;
  title: string;
  dueDateLabel: string;
  dueTimeLabel: string;
  category: 'Call' | 'Work' | 'Errand' | 'Personal';
  status: ReminderStatus;
  recurrence?: string;
  notes?: string;
  createdByVoice?: boolean;
}

export type MemoryCategory =
  | 'About me'
  | 'People I know'
  | 'Work and projects'
  | 'Preferences'
  | 'Important dates'
  | 'Ongoing plans';

export interface MemoryItem {
  id: string;
  category: MemoryCategory;
  title: string;
  detail: string;
  updatedAt: string;
  sourceLabel: string;
}

export type WritingFormat =
  | 'whatsapp'
  | 'email'
  | 'rewrite-pro'
  | 'rewrite-friendly'
  | 'summary';

export type WritingTone = 'Warm' | 'Direct' | 'Polished' | 'Casual';

export interface WritingDraft {
  id: string;
  format: WritingFormat;
  recipientOrTopic: string;
  promptSummary: string;
  tone: WritingTone;
  subject?: string;
  content: string;
  updatedAt: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  summary: string;
  timestamp: string;
  category: 'Reminder' | 'Writing' | 'Memory' | 'Briefing' | 'Note';
  targetScreen: MobileScreenId;
  linkedId?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  type: 'text' | 'voice' | 'task-card' | 'draft-card' | 'memory-card';
  text: string;
  timestamp: string;
  voiceDuration?: string;
  linkedReminder?: ReminderItem;
  linkedDraft?: WritingDraft;
  linkedMemory?: MemoryItem;
  actions?: Array<{
    label: string;
    targetScreen: MobileScreenId;
    variant?: 'primary' | 'secondary';
  }>;
}

export interface BriefingScheduleItem {
  id: string;
  time: string;
  title: string;
  locationOrContext: string;
  duration: string;
}

export interface AssistantConfig {
  assistantName: string;
  userName: string;
  personality: PersonalityStyle;
  speechStyle: SpeechStyle;
  voiceProfile: VoiceProfile;
  lowBandwidthMode: boolean;
  morningBriefingTime: string;
  proactiveNudges: boolean;
  saveVoiceTranscripts: boolean;
}

export interface VoiceScenario {
  id: string;
  label: string;
  spokenText: string;
  transcriptSteps: string[];
  assistantReply: string;
  outcomeType: 'reminder' | 'writing' | 'memory' | 'briefing';
  createdReminder?: Omit<ReminderItem, 'id'>;
  createdDraft?: Omit<WritingDraft, 'id'>;
  createdMemory?: Omit<MemoryItem, 'id'>;
}
