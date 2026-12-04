import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Mic,
  Moon,
  Play,
  RotateCcw,
  Smartphone,
  Sun,
} from 'lucide-react';
import {
  INITIAL_ACTIVITY,
  INITIAL_BRIEFING_SCHEDULE,
  INITIAL_CONFIG,
  INITIAL_DRAFTS,
  INITIAL_MEMORIES,
  INITIAL_MESSAGES,
  INITIAL_REMINDERS,
  VOICE_SCENARIOS,
  parseFreeformVoiceOrTextCommand,
} from './data/mockAssistantData';
import {
  ActivityItem,
  AssistantConfig,
  ChatMessage,
  MemoryItem,
  MobileScreenId,
  PlatformOS,
  ReminderItem,
  VoiceScenario,
  VoiceState,
  WritingDraft,
} from './types/assistant';
import { MobilePrototypeShell } from './components/mobile/MobilePrototypeShell';
import { ScreenAtlasSection } from './components/showcase/ScreenAtlasSection';
import { VoiceStatesSection } from './components/showcase/VoiceStatesSection';
import { DesignSystemSection } from './components/showcase/DesignSystemSection';

interface SpeechRecognitionResultEventLike {
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SCREEN_QUICK_PILLS: Array<{ id: MobileScreenId; label: string }> = [
  { id: 'onboarding', label: 'Onboarding' },
  { id: 'home', label: 'Home' },
  { id: 'voice', label: 'Voice' },
  { id: 'chat', label: 'Text' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'writing', label: 'Writing' },
  { id: 'memory', label: 'Memory' },
  { id: 'briefing', label: 'Briefing' },
  { id: 'activity', label: 'Activity' },
  { id: 'settings', label: 'Settings' },
];

export default function App() {
  // Recommended primary theme: Warm Mineral Light
  const [isDark, setIsDark] = useState(false);
  const [platform, setPlatform] = useState<PlatformOS>('ios');
  const [activeScreen, setActiveScreen] = useState<MobileScreenId>('home');
  const [mobileFullScreen, setMobileFullScreen] = useState(false);

  // Assistant state
  const [config, setConfig] = useState<AssistantConfig>(INITIAL_CONFIG);
  const [reminders, setReminders] = useState<ReminderItem[]>(INITIAL_REMINDERS);
  const [memories, setMemories] = useState<MemoryItem[]>(INITIAL_MEMORIES);
  const [drafts, setDrafts] = useState<WritingDraft[]>(INITIAL_DRAFTS);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITY);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  // Voice runtime state
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [amplitude, setAmplitude] = useState(0.22);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [assistantSpeech, setAssistantSpeech] = useState('');
  const [lastCreatedReminder, setLastCreatedReminder] = useState<
    ReminderItem | undefined
  >(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const audioFrameRef = useRef<number | null>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    const id = window.setTimeout(() => setToastMessage(null), 2600);
    timersRef.current.push(id);
  }, []);

  const clearVoiceTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  const stopMicHardware = useCallback(() => {
    if (audioFrameRef.current) {
      cancelAnimationFrame(audioFrameRef.current);
      audioFrameRef.current = null;
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((tr) => tr.stop());
      audioStreamRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearVoiceTimers();
      stopMicHardware();
    };
  }, [clearVoiceTimers, stopMicHardware]);

  // Organic amplitude animation while listening/speaking in simulated modes
  useEffect(() => {
    if (voiceState !== 'listening' && voiceState !== 'speaking') {
      setAmplitude(0.2);
      return;
    }
    if (audioStreamRef.current) return; // Hardware mic drives amplitude directly

    const interval = window.setInterval(() => {
      setAmplitude(0.32 + Math.random() * 0.62);
    }, 130);
    return () => window.clearInterval(interval);
  }, [voiceState]);

  const applyParsedOutcome = useCallback(
    (
      userText: string,
      replyText: string,
      outcome: {
        reminder?: Omit<ReminderItem, 'id'>;
        draft?: Omit<WritingDraft, 'id'>;
        memory?: Omit<MemoryItem, 'id'>;
      }
    ) => {
      const nowLabel = 'Just now';
      let createdRem: ReminderItem | undefined;
      let createdDraft: WritingDraft | undefined;
      let createdMem: MemoryItem | undefined;

      if (outcome.reminder) {
        createdRem = {
          id: `rem-${Date.now()}`,
          ...outcome.reminder,
        };
        setReminders((prev) => [createdRem!, ...prev]);
        setLastCreatedReminder(createdRem);
        setActivities((prev) => [
          {
            id: `act-${Date.now()}`,
            title: `Set reminder: ${createdRem!.title}`,
            summary: `${createdRem!.dueDateLabel} · ${createdRem!.dueTimeLabel}`,
            timestamp: nowLabel,
            category: 'Reminder',
            targetScreen: 'reminders',
            linkedId: createdRem!.id,
          },
          ...prev,
        ]);
        showToast('Reminder saved');
      }

      if (outcome.draft) {
        createdDraft = {
          id: `draft-${Date.now()}`,
          ...outcome.draft,
        };
        setDrafts((prev) => [createdDraft!, ...prev]);
        setActivities((prev) => [
          {
            id: `act-${Date.now()}`,
            title: `Drafted ${createdDraft!.format === 'email' ? 'email' : 'WhatsApp'} for ${createdDraft!.recipientOrTopic}`,
            summary: createdDraft!.promptSummary,
            timestamp: nowLabel,
            category: 'Writing',
            targetScreen: 'writing',
            linkedId: createdDraft!.id,
          },
          ...prev,
        ]);
        showToast('Draft ready in Writing');
      }

      if (outcome.memory) {
        createdMem = {
          id: `mem-${Date.now()}`,
          ...outcome.memory,
        };
        setMemories((prev) => [createdMem!, ...prev]);
        setActivities((prev) => [
          {
            id: `act-${Date.now()}`,
            title: `Remembered: ${createdMem!.title}`,
            summary: `Filed under ${createdMem!.category}`,
            timestamp: nowLabel,
            category: 'Memory',
            targetScreen: 'memory',
            linkedId: createdMem!.id,
          },
          ...prev,
        ]);
        showToast('Saved to Personal Memory');
      }

      const userMsg: ChatMessage = {
        id: `msg-u-${Date.now()}`,
        sender: 'user',
        type: 'voice',
        text: userText,
        voiceDuration: '0:04',
        timestamp: nowLabel,
      };

      const assistantMsg: ChatMessage = {
        id: `msg-a-${Date.now() + 1}`,
        sender: 'assistant',
        type: createdRem ? 'task-card' : createdDraft ? 'draft-card' : 'text',
        text: replyText,
        timestamp: nowLabel,
        linkedReminder: createdRem,
        linkedDraft: createdDraft,
        linkedMemory: createdMem,
        actions: createdDraft
          ? [{ label: 'Open Writing Studio', targetScreen: 'writing', variant: 'primary' }]
          : createdMem
          ? [{ label: 'Inspect Memory', targetScreen: 'memory', variant: 'primary' }]
          : undefined,
      };

      setMessages((prev) => [...prev, userMsg, assistantMsg]);
    },
    [showToast]
  );

  const runVoiceScenario = useCallback(
    (scenario: VoiceScenario) => {
      clearVoiceTimers();
      stopMicHardware();
      setActiveScreen('voice');
      setLastCreatedReminder(undefined);
      setAssistantSpeech('');
      setVoiceState('listening');
      setLiveTranscript(scenario.transcriptSteps[0] || scenario.spokenText);

      scenario.transcriptSteps.forEach((stepText, idx) => {
        const t = window.setTimeout(() => {
          setLiveTranscript(stepText);
        }, (idx + 1) * 520);
        timersRef.current.push(t);
      });

      const listenEnd = scenario.transcriptSteps.length * 520 + 350;
      const tProcess = window.setTimeout(() => {
        setVoiceState('processing');
      }, listenEnd);
      timersRef.current.push(tProcess);

      const tSpeak = window.setTimeout(() => {
        setVoiceState('speaking');
        setAssistantSpeech(scenario.assistantReply);
        applyParsedOutcome(scenario.spokenText, scenario.assistantReply, {
          reminder: scenario.createdReminder,
          draft: scenario.createdDraft,
          memory: scenario.createdMemory,
        });
      }, listenEnd + 900);
      timersRef.current.push(tSpeak);

      const tIdle = window.setTimeout(() => {
        setVoiceState('idle');
      }, listenEnd + 4200);
      timersRef.current.push(tIdle);
    },
    [applyParsedOutcome, clearVoiceTimers, stopMicHardware]
  );

  const handleStartLiveMic = useCallback(async () => {
    clearVoiceTimers();
    stopMicHardware();
    setLastCreatedReminder(undefined);
    setAssistantSpeech('');
    setLiveTranscript('');
    setVoiceState('listening');

    const SpeechRec =
      (window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionLike;
        webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike })
        .webkitSpeechRecognition;

    let capturedTranscript = '';

    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioStreamRef.current = stream;
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          const src = ctx.createMediaStreamSource(stream);
          src.connect(analyser);
          const data = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            analyser.getByteFrequencyData(data);
            const avg = data.reduce((a, b) => a + b, 0) / data.length;
            setAmplitude(Math.min(1, Math.max(0.15, avg / 95)));
            audioFrameRef.current = requestAnimationFrame(tick);
          };
          tick();
        }
      }
    } catch {
      // Microphone blocked or unavailable in browser -> gracefully show Mic Denied state OR fallback
      if (!SpeechRec) {
        setVoiceState('mic-denied');
        return;
      }
    }

    if (SpeechRec) {
      const rec = new SpeechRec();
      rec.lang = 'en-NG';
      rec.interimResults = true;
      rec.continuous = false;

      rec.onresult = (event) => {
        let full = '';
        for (let i = 0; i < event.results.length; i++) {
          full += event.results[i][0].transcript;
        }
        capturedTranscript = full.trim();
        setLiveTranscript(capturedTranscript);
      };

      rec.onerror = () => {
        stopMicHardware();
        setVoiceState('mic-denied');
      };

      rec.onend = () => {
        stopMicHardware();
        const finalSpoken = capturedTranscript.trim();
        if (!finalSpoken) {
          setVoiceState('idle');
          return;
        }
        setVoiceState('processing');
        const t = window.setTimeout(() => {
          const parsed = parseFreeformVoiceOrTextCommand(finalSpoken, config);
          setVoiceState('speaking');
          setAssistantSpeech(parsed.reply);
          applyParsedOutcome(finalSpoken, parsed.reply, parsed);
          const t2 = window.setTimeout(() => setVoiceState('idle'), 3400);
          timersRef.current.push(t2);
        }, 700);
        timersRef.current.push(t);
      };

      recognitionRef.current = rec;
      try {
        rec.start();
        return;
      } catch {
        // Fallback below if SpeechRecognition fails to start
      }
    }

    // Smooth fallback demo if SpeechRecognition API isn't supported in current browser
    const fallbackScenario = VOICE_SCENARIOS[0];
    runVoiceScenario(fallbackScenario);
  }, [
    applyParsedOutcome,
    clearVoiceTimers,
    config,
    runVoiceScenario,
    stopMicHardware,
  ]);

  const handleStopVoice = useCallback(() => {
    stopMicHardware();
    if (!liveTranscript.trim()) {
      setVoiceState('idle');
      return;
    }
    setVoiceState('processing');
    const t = window.setTimeout(() => {
      const parsed = parseFreeformVoiceOrTextCommand(liveTranscript, config);
      setVoiceState('speaking');
      setAssistantSpeech(parsed.reply);
      applyParsedOutcome(liveTranscript, parsed.reply, parsed);
      const t2 = window.setTimeout(() => setVoiceState('idle'), 3200);
      timersRef.current.push(t2);
    }, 650);
    timersRef.current.push(t);
  }, [applyParsedOutcome, config, liveTranscript, stopMicHardware]);

  const handleInterrupt = useCallback(() => {
    clearVoiceTimers();
    setVoiceState('interrupted');
    setAssistantSpeech('');
  }, [clearVoiceTimers]);

  const handleSendMessage = useCallback(
    (text: string) => {
      const parsed = parseFreeformVoiceOrTextCommand(text, config);
      const nowLabel = 'Just now';
      let createdRem: ReminderItem | undefined;
      let createdDraft: WritingDraft | undefined;
      let createdMem: MemoryItem | undefined;

      if (parsed.reminder) {
        createdRem = { id: `rem-${Date.now()}`, ...parsed.reminder };
        setReminders((prev) => [createdRem!, ...prev]);
        showToast('Reminder added');
      }
      if (parsed.draft) {
        createdDraft = { id: `draft-${Date.now()}`, ...parsed.draft };
        setDrafts((prev) => [createdDraft!, ...prev]);
        showToast('Draft created');
      }
      if (parsed.memory) {
        createdMem = { id: `mem-${Date.now()}`, ...parsed.memory };
        setMemories((prev) => [createdMem!, ...prev]);
        showToast('Saved to memory');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `msg-u-${Date.now()}`,
          sender: 'user',
          type: 'text',
          text,
          timestamp: nowLabel,
        },
        {
          id: `msg-a-${Date.now() + 1}`,
          sender: 'assistant',
          type: createdRem ? 'task-card' : createdDraft ? 'draft-card' : 'text',
          text: parsed.reply,
          timestamp: nowLabel,
          linkedReminder: createdRem,
          linkedDraft: createdDraft,
          linkedMemory: createdMem,
        },
      ]);
    },
    [config, showToast]
  );

  const handleToggleReminder = useCallback(
    (id: string) => {
      setReminders((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                status: r.status === 'completed' ? 'upcoming' : 'completed',
              }
            : r
        )
      );
      showToast('Reminder updated');
    },
    [showToast]
  );

  const handleListenBriefing = useCallback(() => {
    clearVoiceTimers();
    setActiveScreen('voice');
    setLiveTranscript('Read my Friday morning briefing');
    setVoiceState('speaking');
    setAssistantSpeech(
      `Good morning, ${config.userName}. You have Tunde at 10:30 in Lekki Phase 1, KoboFlow design critique at 1:00 PM, and your invoice wrap-up at 4:00 PM.`
    );
    const t = window.setTimeout(() => setVoiceState('idle'), 4500);
    timersRef.current.push(t);
  }, [clearVoiceTimers, config.userName]);

  // Mobile full-bleed app mode for handheld viewports
  if (mobileFullScreen) {
    return (
      <div className="min-h-[100dvh] w-full bg-[var(--canvas)] text-[var(--ink)] relative">
        <button
          type="button"
          onClick={() => setMobileFullScreen(false)}
          className="fixed top-2 right-3 z-50 px-2.5 py-1 rounded-lg bg-[var(--surface)]/90 border border-[var(--border-hairline)] text-[11px] font-semibold text-[var(--ink)] shadow-sm cursor-pointer"
        >
          Exit App View
        </button>
        <MobilePrototypeShell
          fullBleedMobile
          platform={platform}
          isDark={isDark}
          activeScreen={activeScreen}
          config={config}
          voiceState={voiceState}
          amplitude={amplitude}
          liveTranscript={liveTranscript}
          assistantSpeech={assistantSpeech}
          lastCreatedReminder={lastCreatedReminder}
          toastMessage={toastMessage}
          reminders={reminders}
          memories={memories}
          drafts={drafts}
          activities={activities}
          messages={messages}
          schedule={INITIAL_BRIEFING_SCHEDULE}
          onToggleTheme={() => setIsDark((d) => !d)}
          onNavigate={setActiveScreen}
          onUpdateConfig={(patch) => setConfig((c) => ({ ...c, ...patch }))}
          onSetVoiceState={setVoiceState}
          onRunScenario={runVoiceScenario}
          onStartLiveMic={handleStartLiveMic}
          onInterrupt={handleInterrupt}
          onStopVoice={handleStopVoice}
          onSendMessage={handleSendMessage}
          onToggleReminder={handleToggleReminder}
          onAddReminder={(rem) => {
            setReminders((prev) => [{ id: `rem-${Date.now()}`, ...rem }, ...prev]);
            showToast('Reminder added');
          }}
          onUpdateReminder={(id, patch) =>
            setReminders((prev) =>
              prev.map((r) => (r.id === id ? { ...r, ...patch } : r))
            )
          }
          onDeleteReminder={(id) => {
            setReminders((prev) => prev.filter((r) => r.id !== id));
            showToast('Reminder removed');
          }}
          onUpdateDraft={(id, patch) =>
            setDrafts((prev) =>
              prev.map((d) => (d.id === id ? { ...d, ...patch } : d))
            )
          }
          onCreateDraft={(draft) =>
            setDrafts((prev) => [{ id: `draft-${Date.now()}`, ...draft }, ...prev])
          }
          onAddMemory={(mem) => {
            setMemories((prev) => [{ id: `mem-${Date.now()}`, ...mem }, ...prev]);
            showToast('Memory saved');
          }}
          onUpdateMemory={(id, patch) =>
            setMemories((prev) =>
              prev.map((m) => (m.id === id ? { ...m, ...patch } : m))
            )
          }
          onDeleteMemory={(id) => {
            setMemories((prev) => prev.filter((m) => m.id !== id));
            showToast('Memory forgotten');
          }}
          onListenBriefing={handleListenBriefing}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-200">
      {/* Top Bar Contract: [Brand title] — [4 nav links] — [1 primary action] */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--canvas)]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#prototype"
            className="font-display text-xl font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0"
          >
            Kora
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-[13.5px] font-medium text-[var(--ink-muted)]"
          >
            <a
              href="#prototype"
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Prototype
            </a>
            <a
              href="#screens"
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Screens
            </a>
            <a
              href="#voice-states"
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Voice States
            </a>
            <a
              href="#design-system"
              className="hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Design System
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => runVoiceScenario(VOICE_SCENARIOS[0])}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] text-[13px] font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              Try Voice Demo
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Workspace & Interactive Prototype */}
      <main>
        <section id="prototype" className="py-10 md:py-14">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Product Philosophy & Live Prototype Controls */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="text-[13px] font-semibold text-[#0D6E52] dark:text-[#2FB88D]">
                  Mobile Design Concept · Nigeria & Global
                </p>
                <h1 className="mt-2.5 font-display text-4xl md:text-[52px] font-semibold leading-[1.06] tracking-tight text-balance">
                  Your personal assistant. Just talk.
                </h1>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink-muted)] max-w-xl">
                  A voice-first companion designed around warmth, low-friction daily action, and transparent personal memory. Built for Nigerian English, natural code-switching, and intermittent mobile data—without looking geographically narrow.
                </p>
              </div>

              {/* Workspace Controls Toolbar: Theme, OS Platform, & Mobile Edge-to-Edge */}
              <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsDark((d) => !d)}
                    className="min-h-[40px] px-3.5 rounded-xl bg-[var(--surface-subtle)] text-[12.5px] font-semibold flex items-center gap-2 cursor-pointer"
                  >
                    {isDark ? (
                      <Moon className="w-3.5 h-3.5 text-[#2FB88D]" />
                    ) : (
                      <Sun className="w-3.5 h-3.5 text-[#B87314]" />
                    )}
                    {isDark ? 'Nocturne Dark' : 'Mineral Light'}
                  </button>

                  <div className="flex items-center p-1 rounded-xl bg-[var(--surface-subtle)]">
                    {(['ios', 'android'] as PlatformOS[]).map((os) => (
                      <button
                        key={os}
                        type="button"
                        onClick={() => setPlatform(os)}
                        className={`px-3 py-1 rounded-lg text-[12px] font-semibold cursor-pointer transition-colors ${
                          platform === os
                            ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {os === 'ios' ? 'iOS' : 'Android'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveScreen('onboarding')}
                    className="min-h-[40px] px-3 rounded-xl border border-[var(--border-hairline)] text-[12.5px] font-medium flex items-center gap-1.5 hover:bg-[var(--surface-subtle)] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Onboarding
                  </button>

                  <button
                    type="button"
                    onClick={() => setMobileFullScreen(true)}
                    className="lg:hidden min-h-[40px] px-3 rounded-xl bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] text-[12.5px] font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    Full Screen
                  </button>
                </div>
              </div>

              {/* Screen Switcher Grid (All 10 Core Screens) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-[13px] font-semibold text-[var(--ink)]">
                    Jump to any screen
                  </h2>
                  <span className="text-[12px] text-[var(--ink-muted)]">
                    10 cohesive screens
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SCREEN_QUICK_PILLS.map((item) => {
                    const active = activeScreen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveScreen(item.id)}
                        className={`min-h-[36px] px-3 rounded-xl text-[12.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#0D6E52] dark:bg-[#2FB88D] text-white dark:text-[#072219] border-transparent'
                            : 'bg-[var(--surface)] border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Voice Scenario Triggers */}
              <div className="p-5 rounded-3xl bg-[var(--surface)] border border-[var(--border-hairline)] space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-[17px] font-semibold">
                    Simulate natural voice requests
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveScreen('voice');
                      handleStartLiveMic();
                    }}
                    className="text-[12px] font-semibold text-[#0D6E52] dark:text-[#2FB88D] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    Use real mic
                  </button>
                </div>
                <p className="text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  Trigger a realistic Lagos-to-global voice interaction and watch Kora stream live transcription, animate its Acoustic Orb, and create real tasks, drafts, or memories inside the phone.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {VOICE_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => runVoiceScenario(sc)}
                      className="p-3 rounded-2xl bg-[var(--surface-subtle)]/75 hover:bg-[var(--surface-subtle)] text-left transition-colors flex items-start gap-2.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 mt-0.5 text-[#0D6E52] dark:text-[#2FB88D] shrink-0" />
                      <div>
                        <div className="text-[12.5px] font-semibold text-[var(--ink)]">
                          {sc.label}
                        </div>
                        <div className="mt-0.5 text-[11.5px] text-[var(--ink-muted)] line-clamp-2">
                          “{sc.spokenText}”
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Five Design Principles Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
                {[
                  { title: 'Voice First', desc: 'Primary entry' },
                  { title: 'Personality', desc: 'Warm presence' },
                  { title: 'Low Friction', desc: 'One-hand speed' },
                  { title: 'Continuity', desc: 'Context aware' },
                  { title: 'Trust', desc: 'Owned memory' },
                ].map((p) => (
                  <div
                    key={p.title}
                    className="py-2.5 px-3 rounded-xl bg-[var(--surface)] border border-[var(--border-hairline)]"
                  >
                    <div className="text-[12.5px] font-semibold text-[var(--ink)]">
                      {p.title}
                    </div>
                    <div className="text-[11.5px] text-[var(--ink-muted)]">
                      {p.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Live Interactive Mobile Device Prototype */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <MobilePrototypeShell
                platform={platform}
                isDark={isDark}
                activeScreen={activeScreen}
                config={config}
                voiceState={voiceState}
                amplitude={amplitude}
                liveTranscript={liveTranscript}
                assistantSpeech={assistantSpeech}
                lastCreatedReminder={lastCreatedReminder}
                toastMessage={toastMessage}
                reminders={reminders}
                memories={memories}
                drafts={drafts}
                activities={activities}
                messages={messages}
                schedule={INITIAL_BRIEFING_SCHEDULE}
                onToggleTheme={() => setIsDark((d) => !d)}
                onNavigate={setActiveScreen}
                onUpdateConfig={(patch) =>
                  setConfig((c) => ({ ...c, ...patch }))
                }
                onSetVoiceState={(st) => {
                  clearVoiceTimers();
                  setActiveScreen('voice');
                  setVoiceState(st);
                }}
                onRunScenario={runVoiceScenario}
                onStartLiveMic={handleStartLiveMic}
                onInterrupt={handleInterrupt}
                onStopVoice={handleStopVoice}
                onSendMessage={handleSendMessage}
                onToggleReminder={handleToggleReminder}
                onAddReminder={(rem) => {
                  setReminders((prev) => [
                    { id: `rem-${Date.now()}`, ...rem },
                    ...prev,
                  ]);
                  showToast('Reminder added');
                }}
                onUpdateReminder={(id, patch) =>
                  setReminders((prev) =>
                    prev.map((r) => (r.id === id ? { ...r, ...patch } : r))
                  )
                }
                onDeleteReminder={(id) => {
                  setReminders((prev) => prev.filter((r) => r.id !== id));
                  showToast('Reminder removed');
                }}
                onUpdateDraft={(id, patch) =>
                  setDrafts((prev) =>
                    prev.map((d) => (d.id === id ? { ...d, ...patch } : d))
                  )
                }
                onCreateDraft={(draft) =>
                  setDrafts((prev) => [
                    { id: `draft-${Date.now()}`, ...draft },
                    ...prev,
                  ])
                }
                onAddMemory={(mem) => {
                  setMemories((prev) => [
                    { id: `mem-${Date.now()}`, ...mem },
                    ...prev,
                  ]);
                  showToast('Memory saved');
                }}
                onUpdateMemory={(id, patch) =>
                  setMemories((prev) =>
                    prev.map((m) => (m.id === id ? { ...m, ...patch } : m))
                  )
                }
                onDeleteMemory={(id) => {
                  setMemories((prev) => prev.filter((m) => m.id !== id));
                  showToast('Memory forgotten');
                }}
                onListenBriefing={handleListenBriefing}
              />

              <p className="mt-4 text-[12px] text-[var(--ink-muted)] text-center">
                Interactive prototype · {platform === 'ios' ? 'iOS conventions' : 'Android Material conventions'} · {isDark ? 'Nocturne Dark' : 'Warm Mineral Light'}
              </p>
            </div>
          </div>
        </section>

        {/* Deliverable Sections */}
        <ScreenAtlasSection
          activeScreen={activeScreen}
          onSelectScreen={setActiveScreen}
        />

        <VoiceStatesSection
          currentVoiceState={voiceState}
          onTestVoiceState={(st) => {
            clearVoiceTimers();
            setActiveScreen('voice');
            setVoiceState(st);
            if (st === 'listening') {
              setLiveTranscript('Remind me to call Chinedu tomorrow morning…');
              setAssistantSpeech('');
            } else if (st === 'speaking') {
              setLiveTranscript('Tell Tunde I’m delayed at Lekki toll');
              setAssistantSpeech('No wahala. I’ve drafted a warm WhatsApp update for Tunde.');
            } else if (st === 'processing') {
              setLiveTranscript('Abeg remind me to buy prepaid meter token');
              setAssistantSpeech('');
            } else {
              setLiveTranscript('');
              setAssistantSpeech('');
            }
          }}
        />

        <DesignSystemSection
          isDark={isDark}
          platform={platform}
          onToggleTheme={() => setIsDark((d) => !d)}
          onSetPlatform={setPlatform}
        />
      </main>

      <footer className="py-10 border-t border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[var(--ink-muted)]">
          <span>
            Kora — Voice-First Personal AI Assistant Design Concept
          </span>
          <span>
            Warm Mineral Light (Primary) & Nocturne Obsidian Dark · iOS & Android
          </span>
        </div>
      </footer>
    </div>
  );
}
