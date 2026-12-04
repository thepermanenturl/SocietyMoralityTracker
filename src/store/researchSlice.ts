import { StateCreator } from 'zustand';
import { MoralityStore, ResearchSlice } from './types';

export const createResearchSlice: StateCreator<MoralityStore, [], [], ResearchSlice> = (set) => ({
  isDarkMode: true,
  forceDesktop: false,
  connectionMode: 'cloud',
  cloudApiKey: '',
  userPoliticalIdentity:
    (typeof localStorage !== 'undefined' &&
      (localStorage.getItem('user_political_identity') as any)) ||
    null,
  abTestPersona: (() => {
    if (typeof localStorage === 'undefined') return 'socratic_gentle';
    let p = localStorage.getItem('ab_test_persona') as any;
    if (p) return p;
    let sid =
      localStorage.getItem('session_uuid') ||
      (typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : 'sid-' + Date.now());
    let hash = 0;
    for (let i = 0; i < sid.length; i++) {
      hash = (hash << 5) - hash + sid.charCodeAt(i);
      hash |= 0;
    }
    p = Math.abs(hash) % 2 === 0 ? 'devils_advocate_combative' : 'socratic_gentle';
    localStorage.setItem('ab_test_persona', p);
    return p;
  })(),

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

  toggleForceDesktop: () => set((state) => ({ forceDesktop: !state.forceDesktop })),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setConnectionMode: (mode) => set({ connectionMode: mode }),
  setCloudApiKey: (key) => set({ cloudApiKey: key }),
});
