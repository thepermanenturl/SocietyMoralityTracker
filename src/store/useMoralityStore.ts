import { create } from 'zustand';
import { MoralityNode, VizParadigm, TreeLens } from '../types/morality';
import { MORALITY_NODES } from '../data/moralityData';

export interface CardQueueItem {
  id: string;
  title: string;
  summary: string;
  type: 'node' | 'news' | 'epoch' | 'prism';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

interface HighlightRationale {
  title: string;
  icon: string;
  body: string;
  nodeIds: string[];
}

interface MoralityState {
  nodes: MoralityNode[];
  selectedNode: MoralityNode | null;
  activeParadigm: VizParadigm;
  treeLens: TreeLens;
  isDarkMode: boolean;
  activeDrawer: 'inspector' | 'news' | 'electorate' | 'condorcet' | null;
  searchQuery: string;
  aiMatchedNodeIds: string[];
  highlightRationale: HighlightRationale | null;
  isChatOpen: boolean;
  isSettingsOpen: boolean;
  chatInputPrompt: string;
  isPhoneSimulatorOpen: boolean;
  isEpochTimelineMinimized: boolean;
  isPulseNotificationDismissed: boolean;
  isNewsSelectionModalOpen: boolean;
  selectedNewsItem: any | null;
  userPoliticalIdentity: 'liberal' | 'conservative' | 'apolitical' | null;
  abTestPersona: 'devils_advocate_combative' | 'socratic_gentle' | null;
  sessionUUID: string;
  convictionScore: number | null;
  cardQueue: CardQueueItem[];
  chatMessages: ChatMessage[];

  connectionMode: 'local' | 'cloud' | 'offline';
  cloudApiKey: string;

  // Actions
  setUserPoliticalIdentity: (id: 'liberal' | 'conservative' | 'apolitical' | null) => void;
  setAbTestPersona: (persona: 'devils_advocate_combative' | 'socratic_gentle' | null) => void;
  setSessionUUID: (uuid: string) => void;
  setConvictionScore: (score: number | null) => void;
  setIsNewsSelectionModalOpen: (open: boolean) => void;
  setSelectedNewsItem: (item: any | null) => void;
  setConnectionMode: (mode: 'local' | 'cloud' | 'offline') => void;
  setCloudApiKey: (key: string) => void;
  setSelectedNode: (node: MoralityNode | null) => void;
  setActiveParadigm: (paradigm: VizParadigm) => void;
  setTreeLens: (lens: TreeLens) => void;
  toggleDarkMode: () => void;
  togglePhoneSimulator: (open?: boolean) => void;
  setActiveDrawer: (drawer: 'inspector' | 'news' | 'electorate' | 'condorcet' | null) => void;
  setSearchQuery: (query: string) => void;
  setAiMatchedNodeIds: (nodeIds: string[]) => void;
  setHighlightRationale: (rationale: HighlightRationale | null) => void;
  toggleChat: (open?: boolean) => void;
  toggleSettings: (open?: boolean) => void;
  setChatInputPrompt: (prompt: string) => void;
  toggleEpochTimelineMinimized: () => void;
  dismissPulseNotification: () => void;
  addCardToQueue: (card: CardQueueItem) => void;
  removeCardFromQueue: (id: string) => void;
  clearCardQueue: () => void;
  addChatMessage: (msg: ChatMessage) => void;
  clearChatMessages: () => void;
  resetAll: () => void;
}

export const useMoralityStore = create<MoralityState>((set) => ({
  nodes: MORALITY_NODES,
  selectedNode: null,
  activeParadigm: 'tree',
  treeLens: 'moral',
  isDarkMode: true,
  isPhoneSimulatorOpen: false,
  activeDrawer: null,
  searchQuery: '',
  aiMatchedNodeIds: [],
  highlightRationale: null,
  isChatOpen: false,
  isSettingsOpen: false,
  chatInputPrompt: '',
  isEpochTimelineMinimized: true,
  isPulseNotificationDismissed: false,
  isNewsSelectionModalOpen: true,
  selectedNewsItem: null,
  userPoliticalIdentity: (typeof localStorage !== 'undefined' && (localStorage.getItem('user_political_identity') as any)) || null,
  abTestPersona: (() => {
    if (typeof localStorage === 'undefined') return 'socratic_gentle';
    let p = localStorage.getItem('ab_test_persona') as any;
    if (p) return p;
    let sid = localStorage.getItem('session_uuid') || (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : 'sid-' + Date.now());
    let hash = 0;
    for (let i = 0; i < sid.length; i++) { hash = (hash << 5) - hash + sid.charCodeAt(i); hash |= 0; }
    p = Math.abs(hash) % 2 === 0 ? 'devils_advocate_combative' : 'socratic_gentle';
    localStorage.setItem('ab_test_persona', p);
    return p;
  })(),
  sessionUUID: (() => {
    if (typeof localStorage === 'undefined') return 'session-fallback';
    let sid = localStorage.getItem('session_uuid');
    if (!sid) {
      sid = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : 'session-' + Math.random().toString(36).substring(2, 11) + '-' + Date.now();
      localStorage.setItem('session_uuid', sid);
    }
    return sid;
  })(),
  convictionScore: null,
  chatMessages: [
    {
      id: 'welcome',
      sender: 'bot',
      text: "Greetings. I am the Socrates Ethics Vetting Agent. Ask me to analyze any moral claim, governance policy, or derivation path against foundational axioms.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ],
  cardQueue: [],
  connectionMode: 'local',
  cloudApiKey: '',
  setUserPoliticalIdentity: (id) => {
    if (typeof localStorage !== 'undefined' && id) {
      localStorage.setItem('user_political_identity', id);
    }
    set({ userPoliticalIdentity: id });
  },
  setAbTestPersona: (persona) => {
    if (typeof localStorage !== 'undefined' && persona) {
      localStorage.setItem('ab_test_persona', persona);
    }
    set({ abTestPersona: persona });
  },
  setSessionUUID: (uuid) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('session_uuid', uuid);
    }
    set({ sessionUUID: uuid });
  },
  setConvictionScore: (score) => set({ convictionScore: score }),
  setIsNewsSelectionModalOpen: (open) => set({ isNewsSelectionModalOpen: open }),
  setSelectedNewsItem: (item) => set({ selectedNewsItem: item }),
  setConnectionMode: (mode) => set({ connectionMode: mode }),
  setCloudApiKey: (key) => set({ cloudApiKey: key }),

  setSelectedNode: (nodeOrPartial) => set((state) => {
    let resolvedNode: MoralityNode | null = null;
    if (nodeOrPartial) {
      const targetId = typeof nodeOrPartial === 'string' ? nodeOrPartial : nodeOrPartial.id;
      resolvedNode = MORALITY_NODES.find(n => n.id === targetId) || (typeof nodeOrPartial === 'object' ? nodeOrPartial : null);
    }

    return {
      selectedNode: resolvedNode,
      activeDrawer: resolvedNode ? 'inspector' : state.activeDrawer === 'inspector' ? null : state.activeDrawer,
      isChatOpen: resolvedNode ? false : state.isChatOpen,
      highlightRationale: resolvedNode ? {
        title: `Selected Node: [${resolvedNode.id}]`,
        icon: '📌',
        body: `${resolvedNode.title}: ${resolvedNode.statement}`,
        nodeIds: [resolvedNode.id]
      } : state.highlightRationale
    };
  }),

  setActiveParadigm: (paradigm) => set((state) => {
    if (paradigm === 'action_tree') {
      return { activeParadigm: 'tree', treeLens: 'action' };
    }
    if (paradigm === 'psychology_tree') {
      return { activeParadigm: 'tree', treeLens: 'psychology' };
    }
    return { activeParadigm: paradigm };
  }),
  setTreeLens: (lens) => set({ treeLens: lens, activeParadigm: 'tree' }),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  togglePhoneSimulator: (open) => set((state) => ({ isPhoneSimulatorOpen: open !== undefined ? open : !state.isPhoneSimulatorOpen })),
  setActiveDrawer: (drawer) => set((state) => {
    const nextDrawer = state.activeDrawer === drawer ? null : drawer;
    return {
      activeDrawer: nextDrawer,
      selectedNode: drawer === null ? null : state.selectedNode,
      isChatOpen: nextDrawer !== null ? false : state.isChatOpen
    };
  }),

  setSearchQuery: (query) => set({ searchQuery: query }),
  setAiMatchedNodeIds: (nodeIds) => set({ aiMatchedNodeIds: nodeIds || [] }),
  setHighlightRationale: (rationale) => set({ highlightRationale: rationale }),
  toggleChat: (open) => set((state) => {
    const nextOpen = open !== undefined ? open : !state.isChatOpen;
    return {
      isChatOpen: nextOpen,
      activeDrawer: nextOpen ? null : state.activeDrawer
    };
  }),
  toggleSettings: (open) => set((state) => ({ isSettingsOpen: open !== undefined ? open : !state.isSettingsOpen })),
  setChatInputPrompt: (prompt) => set({ chatInputPrompt: prompt }),
  toggleEpochTimelineMinimized: () => set((state) => ({ isEpochTimelineMinimized: !state.isEpochTimelineMinimized })),
  dismissPulseNotification: () => set({ isPulseNotificationDismissed: true }),

  addCardToQueue: (card) => set((state) => {
    const exists = state.cardQueue.some(c => c.id === card.id);
    if (exists) return state;
    const newQueue = [...state.cardQueue, card].slice(-3); // Keep up to 3 cards for comparison
    const combinedPrompt = `Socrates, compare these items against foundational moral axioms:\n` +
      newQueue.map((c, i) => `${i + 1}. [${c.type.toUpperCase()}] ${c.title}: ${c.summary}`).join('\n');
    return { cardQueue: newQueue, chatInputPrompt: combinedPrompt, isChatOpen: true, activeDrawer: null };
  }),

  removeCardFromQueue: (id) => set((state) => {
    const newQueue = state.cardQueue.filter(c => c.id !== id);
    const combinedPrompt = newQueue.length > 0
      ? `Socrates, compare these items against foundational moral axioms:\n` +
        newQueue.map((c, i) => `${i + 1}. [${c.type.toUpperCase()}] ${c.title}: ${c.summary}`).join('\n')
      : '';
    return { cardQueue: newQueue, chatInputPrompt: combinedPrompt };
  }),

  clearCardQueue: () => set({ cardQueue: [], chatInputPrompt: '' }),

  addChatMessage: (msg) => set((state) => ({ chatMessages: [...state.chatMessages, msg] })),
  clearChatMessages: () => set({ chatMessages: [] }),

  resetAll: () => set({
    selectedNode: null,
    activeDrawer: null,
    searchQuery: '',
    aiMatchedNodeIds: [],
    highlightRationale: null,
    isChatOpen: false,
    isSettingsOpen: false,
    chatInputPrompt: '',
    isEpochTimelineMinimized: false,
    cardQueue: []
  })
}));
