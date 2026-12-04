export interface MoralityNode {
  id: string;
  layer: number;
  title: string;
  statement: string;
  summary?: string;
  parentIds: string[];
  status: 'ratified' | 'proposed';
  upvotes?: number;
  maslow_tier?: string;
  color?: string;
}

export interface PerspectiveConstitution {
  article: string;
  excerpt: string;
  promise: string;
  enforcementInstance?: string;
  implementationMeter?: {
    percentage: number;
    label: string;
  };
  color: string;
}

export interface PerspectiveModernBuddha {
  value: string;
  humanStory: string;
  name: string;
  year: number;
  wikiUrl?: string;
  color: string;
}

export interface PerspectiveWangchuk {
  title: string;
  climateAction: string;
  fastDetails: string;
  quote: string;
  location: string;
  color: string;
}

export interface PerspectiveCritic {
  failure: string;
  failureYear: number;
  newsPublisher?: string;
  newsUrl?: string;
  positiveExample: string;
  positiveCountry: string;
  mechanism: string;
  color: string;
}

export interface DailyDilemma {
  scenario: string;
  clarity: string;
}

export interface NodePerspectives {
  constitution?: PerspectiveConstitution;
  modernBuddha?: PerspectiveModernBuddha;
  wangchuk?: PerspectiveWangchuk;
  critic?: PerspectiveCritic;
  dailyDilemma?: DailyDilemma;
}

export interface PrimitiveRoot {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  color: string;
  citation: string;
  waysToLive: Array<{
    area: string;
    action: string;
  }>;
}

export interface EpochBlindspot {
  society: string;
  missingRights?: string;
  upholdingAchievement?: string;
}

export interface HistoricalEpoch {
  id: string;
  name: string;
  years: string;
  startYear: number;
  endYear: number;
  summary: string;
  unrestScore: number;
  unrestCause: string;
  keyNodes: string[];
  violatedNodes: string[];
  societalBlindspots: EpochBlindspot[];
}

export interface NewsTaskCard {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  newsPublisher: string;
  newsUrl: string;
  violatedNodes: string[];
  violatedNodeTitles: string[];
  upholderStance: {
    headline: string;
    analysis: string;
  };
  devilsAdvocateStance: {
    headline: string;
    analysis: string;
  };
  triad_slot?: number;
  is_arc_update?: boolean;
  parent_story_title?: string;
  historical_analogue?: string;
  historical_consequences?: string;
  epoch_year?: number;
  trust_meter?: {
    trust_percent?: number;
    label?: string;
  };
  graph_rag?: {
    emotional_valence?: {
      dominant?: string;
    };
  };
  human_impact_profile?: {
    demographic_hurt: string;
    hurt_percentage: number;
    demographic_benefited: string;
    benefited_percentage: number;
    human_cost: string;
    value_of_human_life_assigned: string;
    life_valuation_formula?: string;
    life_valuation_why?: string;
    highest_dissonance_for?: string;
    dissonance_score?: number;
    apathy_disruption_index?: number;
    dissonance_rationale?: string;
    media_evidence: Array<{
      type: string;
      platform: string;
      title: string;
      url: string;
      proximity_score: number;
    }>;
  };
}

export type VizParadigm = 'tree' | 'prism' | 'ternary' | 'schemes' | 'simple_tree' | 'dreamer' | 'morality_tracker_3d';

export type CognitiveParadigm = 'unitary' | 'dialectical' | 'trialectical';

export type PoliticalIdentity = 'conservative' | 'reform_conservative' | 'apolitical' | 'liberal' | 'rights_activist';

export type TreeLens = 'moral' | 'action' | 'psychology';
export type PerspectiveLens = 'none' | 'constitution' | 'modernBuddha' | 'wangchuk' | 'critic' | 'psychology';
