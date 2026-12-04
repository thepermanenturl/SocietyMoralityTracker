// makeMoralityTrackable/src/types/ternary.ts
/**
 * Types for the Trialectical / Ternary Equilibrium Canvas.
 * Models three societal forces:
 * 1. State Capacity (Order, Macro-Stability, Statutory Enforcement)
 * 2. Civil Liberty (Individual Autonomy, Voluntary Consent, Minority Rights)
 * 3. Living Commons (Informal Labor 80%, Ecological Substrate, Intergenerational Debt)
 */

import { PrismStanceData } from '../data/prismPresetsData';

export type VertexKey = 'state' | 'liberty' | 'commons';

export interface TernaryVertex {
  id: VertexKey;
  label: string;
  sublabel: string;
  icon: string;
  color: string;
  borderColor: string;
  bgGlow: string;
  anchorNodes: string[];
  primaryCohorts: string[];
  quote: string;
}

export interface TernaryPosition {
  state: number;    // Barycentric weight 0.0 - 1.0 (state + liberty + commons = 1.0)
  liberty: number;
  commons: number;
}

export interface TernaryRefractionData {
  query: string;
  stateVertex: PrismStanceData;
  libertyVertex: PrismStanceData;
  commonsVertex: PrismStanceData;
  thirdspaceBreakthrough: string;
  equilibriumPoint: TernaryPosition;
  tensionTriangle: {
    stateFriction: number;
    libertyFriction: number;
    commonsFriction: number;
  };
}

export const TERNARY_VERTICES: Record<VertexKey, TernaryVertex> = {
  state: {
    id: 'state',
    label: 'State Capacity',
    sublabel: 'Macro-Stability & Statutory Enforcement',
    icon: '🏛️',
    color: '#f59e0b', // amber-500
    borderColor: 'border-amber-500/60',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    anchorNodes: ['R3', 'A2', 'D8', 'A6'],
    primaryCohorts: ['demo_rural_women', 'demo_msme_small_business'],
    quote: 'Without sovereign stability, rights dissolve into warlordism and economic chaos.'
  },
  liberty: {
    id: 'liberty',
    label: 'Civil Liberty',
    sublabel: 'Personal Autonomy & Voluntary Consent',
    icon: '🗽',
    color: '#0ea5e9', // sky-500
    borderColor: 'border-sky-500/60',
    bgGlow: 'rgba(14, 165, 233, 0.15)',
    anchorNodes: ['P2_AGENCY', 'A4', 'E3', 'D3'],
    primaryCohorts: ['demo_urban_tech_middle_class', 'demo_youth_students'],
    quote: 'The dignity of sentient life begins with uncoerced choice and bodily boundary.'
  },
  commons: {
    id: 'commons',
    label: 'Living Commons',
    sublabel: 'Informal Labor, Ecology & Subsistence Substrate',
    icon: '🌍',
    color: '#10b981', // emerald-500
    borderColor: 'border-emerald-500/60',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    anchorNodes: ['P1_HARM', 'D7', 'E12', 'A5'],
    primaryCohorts: ['demo_agrarian_farmers', 'demo_unorganized_laborers', 'demo_tribal_forest'],
    quote: 'Neither the state nor the market can eat if the living soil and informal hands perish.'
  }
};
