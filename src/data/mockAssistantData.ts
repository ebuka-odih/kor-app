import {
  ActivityItem,
  AssistantConfig,
  BriefingScheduleItem,
  ChatMessage,
  MemoryItem,
  ReminderItem,
  VoiceScenario,
  WritingDraft,
} from '../types/assistant';

export const INITIAL_CONFIG: AssistantConfig = {
  assistantName: 'Kora',
  userName: 'Tomiwa',
  personality: 'friendly',
  speechStyle: 'nigerian-english',
  voiceProfile: 'lagos-warm',
  lowBandwidthMode: false,
  morningBriefingTime: '07:30 WAT',
  proactiveNudges: true,
  saveVoiceTranscripts: true,
};

export const INITIAL_REMINDERS: ReminderItem[] = [
  {
    id: 'rem-1',
    title: 'Call Chinedu about the Victoria Island pitch',
    dueDateLabel: 'Tomorrow',
    dueTimeLabel: '09:00 WAT',
    category: 'Call',
    status: 'upcoming',
    notes: 'Confirm if Thursday 2pm works for his team.',
    createdByVoice: true,
  },
  {
    id: 'rem-2',
    title: 'Send revised invoice to Seyi (Paystack transfer)',
    dueDateLabel: 'Today',
    dueTimeLabel: '16:30 WAT',
    category: 'Work',
    status: 'upcoming',
    notes: 'Include Phase 2 UX audit breakdown.',
    createdByVoice: true,
  },
  {
    id: 'rem-3',
    title: 'Buy Eko Electric prepaid meter token',
    dueDateLabel: 'Yesterday',
    dueTimeLabel: '18:00 WAT',
    category: 'Errand',
    status: 'overdue',
    notes: 'Meter ends in 4821 — ₦25,000 unit.',
    createdByVoice: false,
  },
  {
    id: 'rem-4',
    title: 'Weekly design check-in with Adaobi',
    dueDateLabel: 'Every Monday',
    dueTimeLabel: '10:00 WAT',
    category: 'Work',
    status: 'recurring',
    recurrence: 'Weekly on Mondays',
    createdByVoice: true,
  },
  {
    id: 'rem-5',
    title: 'Pick up Dad’s blood pressure refill at MedPlus',
    dueDateLabel: 'Today',
    dueTimeLabel: '11:30 WAT',
    category: 'Personal',
    status: 'completed',
    createdByVoice: true,
  },
];

export const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-1',
    category: 'About me',
    title: 'Based in Lekki Phase 1, works across Lagos & London hours',
    detail:
      'Independent product designer. Prefers meetings clustered between 10am and 4pm WAT to avoid Third Mainland evening rush.',
    updatedAt: 'Saved Nov 28',
    sourceLabel: 'Onboarding',
  },
  {
    id: 'mem-2',
    category: 'People I know',
    title: 'Chinedu Okafor — Co-founder at PayBridge',
    detail:
      'Prefers concise voice notes or direct WhatsApp messages over long emails. Usually free before 10am.',
    updatedAt: 'Updated 2 days ago',
    sourceLabel: 'Voice note',
  },
  {
    id: 'mem-3',
    category: 'People I know',
    title: 'Tunde Bakare — Civil Engineer (Lekki site)',
    detail:
      'Coordinating studio renovation logistics on Admiralty Way.',
    updatedAt: 'Updated yesterday',
    sourceLabel: 'Conversation',
  },
  {
    id: 'mem-4',
    category: 'Work and projects',
    title: 'KoboFlow Mobile Redesign (Q4 Sprint)',
    detail:
      'Client point of contact is Seyi. Final prototype review scheduled for Friday afternoon.',
    updatedAt: 'Updated Dec 2',
    sourceLabel: 'Briefing',
  },
  {
    id: 'mem-5',
    category: 'Preferences',
    title: 'Message tone: Warm, polite, never stiff',
    detail:
      'When drafting WhatsApp messages for Nigerian clients, greet briefly first before getting to the point.',
    updatedAt: 'Saved Nov 19',
    sourceLabel: 'Settings & edits',
  },
  {
    id: 'mem-6',
    category: 'Important dates',
    title: 'Mum’s 60th Birthday Dinner — December 18',
    detail:
      'Family gathering at Nok by Alara. Need to confirm cake pickup with Funke three days before.',
    updatedAt: 'Saved Nov 14',
    sourceLabel: 'Voice reminder',
  },
  {
    id: 'mem-7',
    category: 'Ongoing plans',
    title: 'December Abuja trip for tech summit',
    detail:
      'Looking at morning Arik/Ibom Air flights on Dec 11 and returning Dec 13 evening.',
    updatedAt: 'Updated 3 days ago',
    sourceLabel: 'Voice note',
  },
];

export const INITIAL_DRAFTS: WritingDraft[] = [
  {
    id: 'draft-1',
    format: 'whatsapp',
    recipientOrTopic: 'Tunde (Admiralty Way Site)',
    promptSummary: 'Let him know I am running 25 minutes behind because of Lekki toll traffic.',
    tone: 'Warm',
    content:
      'Morning Tunde! Hope your morning is going well. Just a quick heads-up—traffic around the Lekki toll gate is moving slowly right now, so I’ll likely get to the site around 10:25 AM instead of 10:00. Please go ahead with the tilers, I’ll join you shortly.',
    updatedAt: 'Today, 09:38 WAT',
  },
  {
    id: 'draft-2',
    format: 'email',
    recipientOrTopic: 'Mrs. Balogun — Q4 Advisory Proposal',
    promptSummary: 'Follow up politely on the design retainer sent Monday.',
    tone: 'Polished',
    subject: 'Following up: Q4 Product Advisory Proposal',
    content:
      'Dear Mrs. Balogun,\n\nI hope your week has been productive.\n\nI’m checking in briefly regarding the Q4 advisory proposal I shared on Monday. Whenever you have a few minutes, I’d be glad to walk through the timeline or adjust any scope items to fit your team’s launch window.\n\nWarm regards,\nTomiwa Adeyemi',
    updatedAt: 'Yesterday',
  },
  {
    id: 'draft-3',
    format: 'summary',
    recipientOrTopic: 'Voice Note — KoboFlow User Testing',
    promptSummary: 'Distilled 4-minute Lagos commuter voice memo into action points.',
    tone: 'Direct',
    content:
      'Key takeaways from user testing:\n1. Three of five users tried speaking in Pidgin during onboarding — add natural tone cues.\n2. Keep confirmation cards visible without scrolling.\n3. Reduce audio payload when network drops to 3G.',
    updatedAt: 'Dec 2',
  },
];

export const INITIAL_ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Drafted WhatsApp for Tunde',
    summary: 'Traffic heads-up message with warm Nigerian greeting.',
    timestamp: '09:38 WAT',
    category: 'Writing',
    targetScreen: 'writing',
    linkedId: 'draft-1',
  },
  {
    id: 'act-2',
    title: 'Set reminder for Chinedu',
    summary: 'Tomorrow at 09:00 WAT · Call about Victoria Island pitch.',
    timestamp: '08:50 WAT',
    category: 'Reminder',
    targetScreen: 'reminders',
    linkedId: 'rem-1',
  },
  {
    id: 'act-3',
    title: 'Prepared Morning Briefing',
    summary: '3 meetings, 1 overdue meter errand, and carry-over site notes.',
    timestamp: '07:30 WAT',
    category: 'Briefing',
    targetScreen: 'briefing',
  },
  {
    id: 'act-4',
    title: 'Remembered Mum’s 60th Dinner',
    summary: 'Saved Dec 18 date & cake note to Personal Memory.',
    timestamp: 'Yesterday',
    category: 'Memory',
    targetScreen: 'memory',
    linkedId: 'mem-6',
  },
  {
    id: 'act-5',
    title: 'Summarized KoboFlow Testing Note',
    summary: 'Condensed 4m voice memo into 3 product actions.',
    timestamp: 'Dec 2',
    category: 'Note',
    targetScreen: 'writing',
    linkedId: 'draft-3',
  },
];

export const INITIAL_BRIEFING_SCHEDULE: BriefingScheduleItem[] = [
  {
    id: 'sch-1',
    time: '10:30 WAT',
    title: 'Site walkthrough with Tunde',
    locationOrContext: 'Admiralty Way, Lekki Phase 1',
    duration: '45m',
  },
  {
    id: 'sch-2',
    time: '13:00 WAT',
    title: 'KoboFlow design critique',
    locationOrContext: 'Google Meet · With Seyi & Adaobi',
    duration: '1h',
  },
  {
    id: 'sch-3',
    time: '16:00 WAT',
    title: 'Invoice & admin wrap-up',
    locationOrContext: 'Focus block · Before evening traffic',
    duration: '30m',
  },
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'assistant',
    type: 'text',
    text: 'Good morning, Tomiwa. You have a site walkthrough with Tunde at 10:30, and your Eko Electric meter reminder is still pending from yesterday.',
    timestamp: '08:40 WAT',
  },
  {
    id: 'msg-2',
    sender: 'user',
    type: 'voice',
    text: 'Abeg remind me to call Chinedu tomorrow morning by 9 about the VI pitch.',
    voiceDuration: '0:05',
    timestamp: '08:49 WAT',
  },
  {
    id: 'msg-3',
    sender: 'assistant',
    type: 'task-card',
    text: 'Done. I’ve set that for tomorrow morning and linked your note on Chinedu.',
    timestamp: '08:50 WAT',
    linkedReminder: INITIAL_REMINDERS[0],
    actions: [
      { label: 'View Reminders', targetScreen: 'reminders', variant: 'primary' },
      { label: 'Inspect Memory', targetScreen: 'memory', variant: 'secondary' },
    ],
  },
  {
    id: 'msg-4',
    sender: 'user',
    type: 'text',
    text: 'Also help me draft a quick WhatsApp to Tunde that traffic at Lekki toll is mad, I’ll be 25 mins late.',
    timestamp: '09:37 WAT',
  },
  {
    id: 'msg-5',
    sender: 'assistant',
    type: 'draft-card',
    text: 'Here’s a warm, natural WhatsApp draft ready to copy or tweak.',
    timestamp: '09:38 WAT',
    linkedDraft: INITIAL_DRAFTS[0],
    actions: [
      { label: 'Edit in Writing', targetScreen: 'writing', variant: 'primary' },
    ],
  },
];

export const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    id: 'sc-chinedu',
    label: 'Set Nigerian-English reminder',
    spokenText: 'Remind me to call Chinedu tomorrow morning at 9 about the VI pitch.',
    transcriptSteps: [
      'Remind me to call...',
      'Remind me to call Chinedu tomorrow morning...',
      'Remind me to call Chinedu tomorrow morning at 9 about the VI pitch.',
    ],
    assistantReply:
      'Got it, Tomiwa. I’ve added a reminder to call Chinedu tomorrow at 9:00 AM WAT regarding the Victoria Island pitch.',
    outcomeType: 'reminder',
    createdReminder: {
      title: 'Call Chinedu about the VI pitch',
      dueDateLabel: 'Tomorrow',
      dueTimeLabel: '09:00 WAT',
      category: 'Call',
      status: 'upcoming',
      notes: 'Created by voice command',
      createdByVoice: true,
    },
  },
  {
    id: 'sc-whatsapp',
    label: 'Draft WhatsApp in traffic',
    spokenText:
      'Tell Tunde on WhatsApp I’m stuck near Lekki toll gate, give me 20 minutes.',
    transcriptSteps: [
      'Tell Tunde on WhatsApp...',
      'Tell Tunde on WhatsApp I’m stuck near Lekki toll gate...',
      'Tell Tunde on WhatsApp I’m stuck near Lekki toll gate, give me 20 minutes.',
    ],
    assistantReply:
      'No wahala. I’ve drafted a polite WhatsApp note for Tunde explaining the Lekki toll delay. Want me to read it back or open it for you to copy?',
    outcomeType: 'writing',
    createdDraft: {
      format: 'whatsapp',
      recipientOrTopic: 'Tunde (Lekki Site)',
      promptSummary: 'Quick delay note from Lekki toll gate.',
      tone: 'Warm',
      content:
        'Hi Tunde, hope you’re good. I’m currently held up around the Lekki toll gate—should be with you in about 20 minutes. Thanks for holding on!',
      updatedAt: 'Just now',
    },
  },
  {
    id: 'sc-memory',
    label: 'Save personal memory',
    spokenText:
      'Remember that Adaobi prefers calls on WhatsApp rather than regular network.',
    transcriptSteps: [
      'Remember that Adaobi...',
      'Remember that Adaobi prefers calls on WhatsApp...',
      'Remember that Adaobi prefers calls on WhatsApp rather than regular network.',
    ],
    assistantReply:
      'Saved to your notebook under People I know. Next time you schedule with Adaobi, I’ll note WhatsApp audio.',
    outcomeType: 'memory',
    createdMemory: {
      category: 'People I know',
      title: 'Adaobi — Prefers WhatsApp audio calls',
      detail: 'Call via WhatsApp rather than standard mobile network.',
      updatedAt: 'Just now',
      sourceLabel: 'Voice memory',
    },
  },
  {
    id: 'sc-briefing',
    label: 'Ask for day briefing',
    spokenText: 'Kora, wetin dey my schedule for today?',
    transcriptSteps: [
      'Kora, wetin dey...',
      'Kora, wetin dey my schedule for today?',
    ],
    assistantReply:
      'You have three focus blocks today: Tunde at 10:30 in Lekki, the KoboFlow critique at 1:00 PM, and your invoice wrap-up at 4:00 PM before traffic builds.',
    outcomeType: 'briefing',
  },
];

export function parseFreeformVoiceOrTextCommand(
  rawInput: string,
  config: AssistantConfig
): {
  reply: string;
  reminder?: Omit<ReminderItem, 'id'>;
  draft?: Omit<WritingDraft, 'id'>;
  memory?: Omit<MemoryItem, 'id'>;
} {
  const clean = rawInput.trim();
  const lower = clean.toLowerCase();

  if (lower.includes('remind') || lower.includes('call') || lower.includes('buy') || lower.includes('send')) {
    const isTomorrow = lower.includes('tomorrow');
    const isMorning = lower.includes('morning');
    const isEvening = lower.includes('evening') || lower.includes('night');
    const cleanedTitle = clean
      .replace(/^(abeg\s+)?(please\s+)?remind me to\s+/i, '')
      .replace(/^kora,?\s+/i, '');
    const title = cleanedTitle.charAt(0).toUpperCase() + cleanedTitle.slice(1);
    const dueDateLabel = isTomorrow ? 'Tomorrow' : 'Today';
    const dueTimeLabel = isMorning ? '09:00 WAT' : isEvening ? '19:00 WAT' : '15:00 WAT';

    const prefix =
      config.personality === 'witty'
        ? 'Locked in—no forgetting this one.'
        : config.personality === 'direct'
        ? 'Reminder saved.'
        : 'All set, I’ve added that to your reminders.';

    return {
      reply: `${prefix} "${title}" for ${dueDateLabel.toLowerCase()} at ${dueTimeLabel}.`,
      reminder: {
        title,
        dueDateLabel,
        dueTimeLabel,
        category: lower.includes('call') ? 'Call' : lower.includes('buy') ? 'Errand' : 'Work',
        status: 'upcoming',
        createdByVoice: true,
      },
    };
  }

  if (lower.includes('draft') || lower.includes('whatsapp') || lower.includes('email') || lower.includes('write')) {
    const isEmail = lower.includes('email');
    const draftContent = isEmail
      ? `Hello,\n\nI hope your day is going smoothly.\n\nFollowing up on "${clean.replace(/^(draft|write)\s+(an?\s+)?(email|message)\s+(to|about)?\s*/i, '')}". Let me know what time works best to connect.\n\nBest regards,\n${config.userName}`
      : `Hey! Hope you’re having a good day. Just reaching out regarding ${clean.replace(/^(draft|write)\s+(a\s+)?(whatsapp|message)\s+(to|about)?\s*/i, '')}—let me know when you're free to chat.`;

    return {
      reply: `I’ve prepared a ${isEmail ? 'polished email' : 'warm WhatsApp'} draft for you. You can tweak the tone or copy it straight away.`,
      draft: {
        format: isEmail ? 'email' : 'whatsapp',
        recipientOrTopic: isEmail ? 'New Email Draft' : 'WhatsApp Draft',
        promptSummary: clean,
        tone: isEmail ? 'Polished' : 'Warm',
        subject: isEmail ? 'Quick follow-up' : undefined,
        content: draftContent,
        updatedAt: 'Just now',
      },
    };
  }

  if (lower.includes('remember') || lower.includes('note that') || lower.includes('save this')) {
    const detail = clean.replace(/^(please\s+)?(remember|note)\s+(that\s+)?/i, '');
    const title = detail.charAt(0).toUpperCase() + detail.slice(1);
    return {
      reply: `Noted in your Personal Memory. You can inspect or edit it anytime under You → Personal Memory.`,
      memory: {
        category: 'Ongoing plans',
        title: title.length > 52 ? title.slice(0, 52) + '…' : title,
        detail: title,
        updatedAt: 'Just now',
        sourceLabel: 'Conversation',
      },
    };
  }

  if (lower.includes('day') || lower.includes('schedule') || lower.includes('brief') || lower.includes('wetin')) {
    return {
      reply: `Today looks balanced: Tunde site walkthrough at 10:30 WAT, KoboFlow critique at 1:00 PM, and your invoice wrap-up at 4:00 PM. You also have 1 overdue Eko Electric reminder.`,
    };
  }

  return {
    reply:
      config.speechStyle === 'pidgin-warm'
        ? `I hear you clearly, ${config.userName}. Want me to turn "${clean}" into a reminder, a quick message draft, or save am to your memory?`
        : `Got it, ${config.userName}. Would you like me to save "${clean}" as a reminder, draft a message from it, or file it into your memory?`,
  };
}
