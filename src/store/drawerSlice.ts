import { StateCreator } from 'zustand';
import { MoralityStore, DrawerSlice } from './types';

export const createDrawerSlice: StateCreator<MoralityStore, [], [], DrawerSlice> = (set) => ({
  activeDrawer: null,
  isChatOpen: false,
  isSettingsOpen: false,
  isPhoneSimulatorOpen: false,
  isAudienceModalOpen: true,
  isNewsSelectionModalOpen: false,
  isEpochTimelineMinimized: true,
  isPulseNotificationDismissed: false,
  mobileActiveTab: 'feed',

  setActiveDrawer: (drawer) =>
    set((state) => {
      const nextDrawer = state.activeDrawer === drawer ? null : drawer;
      return {
        activeDrawer: nextDrawer,
        selectedNode: drawer === null ? null : state.selectedNode,
        isChatOpen: nextDrawer !== null ? false : state.isChatOpen,
      };
    }),

  toggleChat: (open) =>
    set((state) => {
      const nextOpen = open !== undefined ? open : !state.isChatOpen;
      return {
        isChatOpen: nextOpen,
        activeDrawer: nextOpen ? null : state.activeDrawer,
      };
    }),

  toggleSettings: (open) =>
    set((state) => ({ isSettingsOpen: open !== undefined ? open : !state.isSettingsOpen })),
  togglePhoneSimulator: (open) =>
    set((state) => ({
      isPhoneSimulatorOpen: open !== undefined ? open : !state.isPhoneSimulatorOpen,
    })),
  setIsAudienceModalOpen: (open) => set({ isAudienceModalOpen: open }),
  setIsNewsSelectionModalOpen: (open) => set({ isNewsSelectionModalOpen: open }),
  toggleEpochTimelineMinimized: () =>
    set((state) => ({ isEpochTimelineMinimized: !state.isEpochTimelineMinimized })),
  dismissPulseNotification: () => set({ isPulseNotificationDismissed: true }),
  setMobileActiveTab: (tab) => set({ mobileActiveTab: tab }),
});
