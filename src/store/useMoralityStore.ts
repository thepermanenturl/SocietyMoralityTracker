import { create } from 'zustand';
import { MoralityStore } from './types';
import { createViewSlice } from './viewSlice';
import { createChatSlice } from './chatSlice';
import { createDrawerSlice } from './drawerSlice';
import { createResearchSlice } from './researchSlice';

export * from './types';

export const useMoralityStore = create<MoralityStore>()((set, get, store) => ({
  ...createViewSlice(set, get, store),
  ...createChatSlice(set, get, store),
  ...createDrawerSlice(set, get, store),
  ...createResearchSlice(set, get, store),

  resetAll: () =>
    set({
      selectedNode: null,
      activeDrawer: null,
      searchQuery: '',
      aiMatchedNodeIds: [],
      highlightRationale: null,
      isChatOpen: false,
      isSettingsOpen: false,
      chatInputPrompt: '',
      isEpochTimelineMinimized: false,
      cardQueue: [],
    }),
}));

if (typeof window !== 'undefined') {
  (window as any).__MORALITY_STORE__ = useMoralityStore;
}
