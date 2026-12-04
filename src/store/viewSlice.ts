import { StateCreator } from 'zustand';
import { MoralityNode } from '../types/morality';
import { MORALITY_NODES } from '../data/moralityNodesData';
import { MoralityStore, ViewSlice } from './types';

export const createViewSlice: StateCreator<MoralityStore, [], [], ViewSlice> = (set) => ({
  nodes: MORALITY_NODES,
  selectedNode: null,
  activeParadigm: 'simple_tree',
  treeLens: 'moral',
  searchQuery: '',
  aiMatchedNodeIds: [],
  highlightRationale: null,

  dialecticalComplete: false,
  dialecticalChatCount: 0,
  dialecticalConvictionReviewed: false,
  activeCohortLens: null,
  nationalSalienceData: null,
  ideologyProfile: null,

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

  setActiveParadigm: (paradigm) => set({
    activeParadigm: paradigm,
    activeDrawer: null,
    isChatOpen: false,
    selectedNode: null,
    isNewsSelectionModalOpen: false,
    highlightRationale: null
  }),
  setTreeLens: (lens) => set({
    treeLens: lens,
    activeParadigm: 'tree',
    activeDrawer: null,
    isChatOpen: false
  }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setAiMatchedNodeIds: (nodeIds) => set({ aiMatchedNodeIds: nodeIds || [] }),
  setHighlightRationale: (rationale) => set({ highlightRationale: rationale }),

  incrementDialecticalChat: () => set((state) => {
    const nextCount = state.dialecticalChatCount + 1;
    const isComplete = nextCount >= 1 && state.dialecticalConvictionReviewed;
    return {
      dialecticalChatCount: nextCount,
      dialecticalComplete: isComplete,
    };
  }),

  setDialecticalConvictionReviewed: (reviewed) => set((state) => {
    const isComplete = state.dialecticalChatCount >= 1 && reviewed;
    return {
      dialecticalConvictionReviewed: reviewed,
      dialecticalComplete: isComplete,
    };
  }),

  setActiveCohortLens: (cohortId) => set({ activeCohortLens: cohortId }),
  setNationalSalienceData: (data) => set({ nationalSalienceData: data }),
  setIdeologyProfile: (profile) => set({ ideologyProfile: profile }),
  updateRigidityIndex: (delta) => set((state) => {
    if (!state.ideologyProfile) return {};
    const nextIndex = Math.max(0, Math.min(100, state.ideologyProfile.rigidityIndex + delta));
    return {
      ideologyProfile: {
        ...state.ideologyProfile,
        rigidityIndex: nextIndex,
      },
    };
  }),
});
