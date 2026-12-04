// makeMoralityTrackable/src/types/consciousness.ts
/**
 * Types for the Public Consciousness & Organism Empathy Layer.
 * Represents:
 * 1. National Salience data from live trends
 * 2. Organism Empathy state (engine, budget, curiosity opinion, historical anchor, somatic pulse)
 * 3. User Ideology Rigidity Profile
 */

import { PoliticalIdentity } from './morality';

export interface TrendingTopic {
  title: string;
  searchVolume?: string | number;
  trendDirection: 'rising' | 'stable' | 'falling';
  category?: string;
  linkedMoralityNodes: string[];
}

export interface NationalSalienceData {
  topics: TrendingTopic[];
  lastRefreshed: string;
  source: string;
}

export interface OrganismEmpathyState {
  currentEngine: string;
  dailyBudgetUsd: number;
  totalSpendTodayUsd: number;
  topTrendingTopic: string | null;
  organismOpinion: {
    topic: string;
    confidenceLevel: string;
    evidenceWeight: number;
    opinionStatement: string;
    linkedNodes: string[];
  } | null;
  historicalAnchor: {
    epochName: string;
    parallelEvent: string;
    lessonLearned: string;
  } | null;
  somaticPulse: {
    disequilibriumDelta: number;
    mood: string;
    dominantEmotion: string;
  } | null;
  fatigueSignal: string | null;
}

export interface IdeologyProfile {
  selectedIdentity: PoliticalIdentity;
  rigidityIndex: number;           // 0 (completely fluid) to 100 (rigid echo chamber)
  nodesExploredOpposite: number;
  convictionShifts: number;
  sessionStart: string;
}
