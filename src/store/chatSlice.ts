import { StateCreator } from 'zustand';
import { MoralityStore, ChatSlice } from './types';

const CHAT_STORAGE_KEY = 'socrates_chat_session_history_v1';

const loadPersistedMessages = () => {
  if (typeof sessionStorage === 'undefined') {
    return [
      {
        id: 'welcome',
        sender: 'bot',
        text: 'Greetings. I am the Socrates Ethics Vetting Agent. Ask me to analyze any moral claim, governance policy, or derivation path against foundational axioms.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  }
  try {
    const raw = sessionStorage.getItem(CHAT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('[CHAT PERSISTENCE] Could not load stored chat history:', e);
  }
  return [
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Greetings. I am the Socrates Ethics Vetting Agent. Ask me to analyze any moral claim, governance policy, or derivation path against foundational axioms.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ];
};

const savePersistedMessages = (messages: any[]) => {
  if (typeof sessionStorage !== 'undefined') {
    try {
      sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      console.warn('[CHAT PERSISTENCE] Could not persist messages to sessionStorage:', e);
    }
  }
};

export const createChatSlice: StateCreator<MoralityStore, [], [], ChatSlice> = (set) => ({
  audienceMode: null,
  selectedNewsItem: null,
  stanceType: null,
  sessionUUID: (() => {
    if (typeof localStorage === 'undefined') return 'session-fallback';
    let sid = localStorage.getItem('session_uuid');
    if (!sid) {
      sid =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : 'session-' + Math.random().toString(36).substring(2, 11) + '-' + Date.now();
      localStorage.setItem('session_uuid', sid);
    }
    return sid;
  })(),
  convictionScore: null,
  chatInputPrompt: '',
  cardQueue: [],
  chatMessages: loadPersistedMessages(),

  setAudienceMode: (mode) => set({ audienceMode: mode }),
  setSessionUUID: (uuid) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('session_uuid', uuid);
    }
    set({ sessionUUID: uuid });
  },
  setConvictionScore: (score) => set({ convictionScore: score }),
  setSelectedNewsItem: (item) => set({ selectedNewsItem: item }),
  setStanceType: (stance) => set({ stanceType: stance }),
  setChatInputPrompt: (prompt) => set({ chatInputPrompt: prompt }),

  addCardToQueue: (card) =>
    set((state) => {
      const exists = state.cardQueue.some((c) => c.id === card.id);
      if (exists) return state;
      const newQueue = [...state.cardQueue, card].slice(-3);
      const combinedPrompt =
        'Socrates, compare these items against foundational moral axioms:\n' +
        newQueue.map((c, i) => `${i + 1}. [${c.type.toUpperCase()}] ${c.title}: ${c.summary}`).join('\n');
      return { cardQueue: newQueue, chatInputPrompt: combinedPrompt, isChatOpen: true, activeDrawer: null };
    }),

  removeCardFromQueue: (id) =>
    set((state) => {
      const newQueue = state.cardQueue.filter((c) => c.id !== id);
      const combinedPrompt =
        newQueue.length > 0
          ? 'Socrates, compare these items against foundational moral axioms:\n' +
            newQueue.map((c, i) => `${i + 1}. [${c.type.toUpperCase()}] ${c.title}: ${c.summary}`).join('\n')
          : '';
      return { cardQueue: newQueue, chatInputPrompt: combinedPrompt };
    }),

  clearCardQueue: () => set({ cardQueue: [], chatInputPrompt: '' }),
  addChatMessage: (msg) =>
    set((state) => {
      const updated = [...state.chatMessages, msg];
      savePersistedMessages(updated);
      return { chatMessages: updated };
    }),
  clearChatMessages: () => {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem(CHAT_STORAGE_KEY);
    }
    set({ chatMessages: [] });
  },

  pendingAutoSend: null,
  triggerAutoSendInquiry: (inquiry) =>
    set({
      pendingAutoSend: inquiry,
      isChatOpen: true,
      activeDrawer: null
    }),

  geminiApiKey: typeof localStorage !== 'undefined' ? localStorage.getItem('gemini_api_key') || '' : '',
  setGeminiApiKey: (key) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('gemini_api_key', key);
    }
    set({ geminiApiKey: key });
  }
});
