import { MoralityNode, VizParadigm, TreeLens, PoliticalIdentity } from '../types/morality';
import { NationalSalienceData, IdeologyProfile } from '../types/consciousness';

export interface CardQueueItem {
  id: string;
  title: string;
  summary: string;
  type: 'node' | 'news' | 'epoch' | 'prism';
}

export interface ChatInquiryCard {
  type: 'axiom_vetting' | 'parable_reflection' | 'historical_anchor' | 'policy_dialectic' | 'general' | 'dialectical_examination' | 'news_debate' | 'personal_reflection';
  badge: string;
  title: string;
  targetId?: string;
  topic?: string;
  lens?: string;
  rawPrompt?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  inquiryCard?: ChatInquiryCard;
  model?: string;
  matchedNodeIds?: string[];
}

export interface HighlightRationale {
  title: string;
  icon: string;
  body: string;
  nodeIds: string[];
}

export interface ViewSlice {
  nodes: MoralityNode[];
  selectedNode: MoralityNode | null;
  activeParadigm: VizParadigm;
  treeLens: TreeLens;
  searchQuery: string;
  aiMatchedNodeIds: string[];
  highlightRationale: HighlightRationale | null;

  // Cognitive Ladder & Gated Trialectical Unlock State
  dialecticalComplete: boolean;
  dialecticalChatCount: number;
  dialecticalConvictionReviewed: boolean;

  // Public Consciousness & Cohort Overlays
  activeCohortLens: string | null;
  nationalSalienceData: NationalSalienceData | null;
  ideologyProfile: IdeologyProfile | null;

  setSelectedNode: (nodeOrPartial: MoralityNode | string | null) => void;
  setActiveParadigm: (paradigm: VizParadigm) => void;
  setTreeLens: (lens: TreeLens) => void;
  setSearchQuery: (query: string) => void;
  setAiMatchedNodeIds: (nodeIds: string[]) => void;
  setHighlightRationale: (rationale: HighlightRationale | null) => void;

  incrementDialecticalChat: () => void;
  setDialecticalConvictionReviewed: (reviewed: boolean) => void;
  setActiveCohortLens: (cohortId: string | null) => void;
  setNationalSalienceData: (data: NationalSalienceData | null) => void;
  setIdeologyProfile: (profile: IdeologyProfile | null) => void;
  updateRigidityIndex: (delta: number) => void;
}

export interface ChatSlice {
  chatMessages: ChatMessage[];
  chatInputPrompt: string;
  cardQueue: CardQueueItem[];
  audienceMode: 'child' | 'adult' | null;
  sessionUUID: string;
  convictionScore: number | null;
  stanceType: 'proud' | 'disagree' | null;
  selectedNewsItem: any | null;

  setAudienceMode: (mode: 'child' | 'adult' | null) => void;
  setSessionUUID: (uuid: string) => void;
  setConvictionScore: (score: number | null) => void;
  setSelectedNewsItem: (item: any | null) => void;
  setStanceType: (stance: 'proud' | 'disagree' | null) => void;
  setChatInputPrompt: (prompt: string) => void;
  addCardToQueue: (card: CardQueueItem) => void;
  removeCardFromQueue: (id: string) => void;
  clearCardQueue: () => void;
  addChatMessage: (msg: ChatMessage) => void;
  clearChatMessages: () => void;
  pendingAutoSend: { prompt: string; inquiryCard: ChatInquiryCard; customSystemPrompt?: string } | null;
  triggerAutoSendInquiry: (inquiry: { prompt: string; inquiryCard: ChatInquiryCard; customSystemPrompt?: string } | null) => void;
  geminiApiKey: string;
  setGeminiApiKey: (key: string) => void;
}

export interface DrawerSlice {
  activeDrawer: 'inspector' | 'news' | 'electorate' | 'condorcet' | null;
  isChatOpen: boolean;
  isSettingsOpen: boolean;
  isPhoneSimulatorOpen: boolean;
  isAudienceModalOpen: boolean;
  isNewsSelectionModalOpen: boolean;
  isEpochTimelineMinimized: boolean;
  isPulseNotificationDismissed: boolean;
  mobileActiveTab: 'chat' | 'graph' | 'feed';

  setActiveDrawer: (drawer: 'inspector' | 'news' | 'electorate' | 'condorcet' | null) => void;
  toggleChat: (open?: boolean) => void;
  toggleSettings: (open?: boolean) => void;
  togglePhoneSimulator: (open?: boolean) => void;
  setIsAudienceModalOpen: (open: boolean) => void;
  setIsNewsSelectionModalOpen: (open: boolean) => void;
  toggleEpochTimelineMinimized: () => void;
  dismissPulseNotification: () => void;
  setMobileActiveTab: (tab: 'chat' | 'graph' | 'feed') => void;
}

export interface ResearchSlice {
  userPoliticalIdentity: PoliticalIdentity | null;
  abTestPersona: 'devils_advocate_combative' | 'socratic_gentle' | null;
  isDarkMode: boolean;
  forceDesktop: boolean;
  toggleForceDesktop: () => void;
  connectionMode: 'local' | 'cloud' | 'offline';
  cloudApiKey: string;

  setUserPoliticalIdentity: (id: PoliticalIdentity | null) => void;
  setAbTestPersona: (persona: 'devils_advocate_combative' | 'socratic_gentle' | null) => void;
  toggleDarkMode: () => void;
  setConnectionMode: (mode: 'local' | 'cloud' | 'offline') => void;
  setCloudApiKey: (key: string) => void;
}

export interface MoralityStore extends ViewSlice, ChatSlice, DrawerSlice, ResearchSlice {
  resetAll: () => void;
}
