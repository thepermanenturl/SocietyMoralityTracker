// makeMoralityTrackable/src/data/demographicCohorts.ts
/**
 * 7 Key Indian Demographic Cohorts & Conscience Weighting Framework.
 * Grounded in electorate_demographics.py.
 * Used by the Ternary Canvas to recalculate sociological impact in real-time
 * as the user moves the Conscience Puck.
 */

export interface DemographicCohort {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  populationSharePct: number;
  region: string;
  corePriorities: string[];
  primaryMoralNodes: string[];
  conscienceWeights: Record<string, number>;
  historicalMemory: string;
  typicalVotingPreferences: string[];
  vertexTendency: 'state' | 'liberty' | 'commons';
}

export const INDIAN_DEMOGRAPHIC_COHORTS: DemographicCohort[] = [
  {
    id: 'demo_agrarian_farmers',
    name: 'Agrarian & Small Farmers',
    shortName: 'Farmers',
    icon: '🌾',
    populationSharePct: 42.0,
    region: 'Rural North, West & South India',
    corePriorities: [
      'Minimum Support Price (MSP)',
      'Agricultural Credit Relief',
      'Irrigation & Fertilizer Subsidy',
      'Crop Insurance'
    ],
    primaryMoralNodes: ['D7', 'P1_HARM', 'E8', 'A1'],
    conscienceWeights: {
      P1_HARM: 0.95,
      D7: 0.90, // Basic Needs & Shelter
      E8: 0.85, // Future Generations & Soil
      E10: 0.80, // Equitable Wealth & Relief
      A4: 0.70 // Farmer Autonomy
    },
    historicalMemory: '1960s Green Revolution, 2020-2021 Farm Law Protests, Land Ceiling Acts, Drought Crises',
    typicalVotingPreferences: ['Support Price Guarantee', 'Debt Waiver Policies', 'Rural Infrastructure'],
    vertexTendency: 'commons'
  },
  {
    id: 'demo_unorganized_laborers',
    name: 'Unorganized Laborers & Daily Wage Earners',
    shortName: 'Informal Labor',
    icon: '🛠️',
    populationSharePct: 22.0,
    region: 'Peri-Urban & Rural Migrant Belts',
    corePriorities: [
      'Food Security (PDS Ration)',
      'Minimum Wage Security',
      'MGNREGA Rural Employment Guarantee',
      'Affordable Housing'
    ],
    primaryMoralNodes: ['D7', 'E4', 'D5', 'P1_HARM'],
    conscienceWeights: {
      D7: 0.98,
      E4: 0.92, // Fair Wages & Labor Protection
      D5: 0.88, // Public Healthcare
      P1_HARM: 0.90
    },
    historicalMemory: '2020 Lockdown Migrant Crisis, MGNREGA Enactment 2005, Food Security Act 2013',
    typicalVotingPreferences: ['Universal Ration & Welfare', 'Guaranteed Work Days', 'Free Medical Care'],
    vertexTendency: 'commons'
  },
  {
    id: 'demo_urban_tech_middle_class',
    name: 'Urban Tech & Salaried Middle Class',
    shortName: 'Salaried Tech',
    icon: '💻',
    populationSharePct: 18.0,
    region: 'Tier-1 & Tier-2 Metros (Bengaluru, NCR, Mumbai, Hyderabad, Pune, Chennai)',
    corePriorities: [
      'Income Tax Slab Relief',
      'Urban Transit & Air Quality',
      'Digital Privacy & Tech Infrastructure',
      'Ease of Living'
    ],
    primaryMoralNodes: ['E3', 'E11', 'E6', 'D2', 'P2_AGENCY'],
    conscienceWeights: {
      E3: 0.90, // Digital Privacy & Anti-Surveillance
      E11: 0.88, // Universal Public Infrastructure
      E6: 0.82, // Clean Air & Ecology
      D2: 0.80, // Institutional Integrity & Transparency
      P2_AGENCY: 0.85
    },
    historicalMemory: '1991 Economic Liberalization, IT Revolution, 2016 Demonetization, GST Implementation',
    typicalVotingPreferences: ['Tax Efficiency', 'Digital Governance', 'Environmental Clean Air', 'Free Market Innovation'],
    vertexTendency: 'liberty'
  },
  {
    id: 'demo_youth_students',
    name: 'Youth & University Students',
    shortName: 'Students',
    icon: '🎓',
    populationSharePct: 25.0,
    region: 'Pan-India University & Job-Seeking Belts',
    corePriorities: [
      'Job Creation & Apprenticeships',
      'Public University Funding',
      'Recruitment Exam Transparency',
      'Digital Freedom'
    ],
    primaryMoralNodes: ['D4', 'D8', 'D3', 'E7'],
    conscienceWeights: {
      D4: 0.94, // Universal Education & Critical Thinking
      D8: 0.90, // Government Accountability & Exam Integrity
      D3: 0.85, // Free Speech & Peaceful Assembly
      E7: 0.80 // Future AI & Tech Regulation
    },
    historicalMemory: 'Paper Leak Crises (NEET/SSC), Anti-Unemployment Protests, Digital India Movement',
    typicalVotingPreferences: ['Job Creation Guarantees', 'Fair Exams', 'Educational Subsidy'],
    vertexTendency: 'liberty'
  },
  {
    id: 'demo_rural_women',
    name: 'Rural Women & Self-Help Groups (SHGs)',
    shortName: 'Women & SHGs',
    icon: '🪷',
    populationSharePct: 20.0,
    region: 'Rural Pan-India',
    corePriorities: [
      'Clean Cooking Fuel (Ujjwala)',
      'Sanitation & Tap Water (Jal Jeevan)',
      'Safety & Alcohol Regulation',
      'Micro-Credit Access'
    ],
    primaryMoralNodes: ['A2', 'D7', 'P1_HARM', 'D5'],
    conscienceWeights: {
      A2: 0.95, // Human Dignity & Personal Safety
      D7: 0.92, // Clean Water & Clean Cooking Energy
      D5: 0.88, // Maternal Healthcare
      P1_HARM: 0.90
    },
    historicalMemory: 'Jal Jeevan Mission, Ujjwala Yojna, Prohibition Movements, SHG Bank Linkage',
    typicalVotingPreferences: ['Direct Benefit Transfer (DBT)', 'Drinking Water Infrastructure', 'Women Safety Enforcement'],
    vertexTendency: 'state'
  },
  {
    id: 'demo_msme_small_business',
    name: 'Small Business & MSME Merchants',
    shortName: 'Small MSME',
    icon: '🏪',
    populationSharePct: 10.0,
    region: 'Urban & Semi-Urban Commercial Hubs',
    corePriorities: [
      'GST Compliance Simplification',
      'Formal Credit Access',
      'Protection from Monopoly Overreach',
      'Deregulated Licensing'
    ],
    primaryMoralNodes: ['P2_AGENCY', 'A4', 'E10', 'D8'],
    conscienceWeights: {
      P2_AGENCY: 0.90, // Entrepreneurial Choice
      A4: 0.88, // Individual Freedom & Less Red Tape
      E10: 0.75, // Fair Competition & Anti-Monopoly
      D8: 0.80 // Regulatory Accountability
    },
    historicalMemory: '2016 Demonetization, 2017 GST Rollout, Post-COVID Credit Guarantees',
    typicalVotingPreferences: ['Tax Simplification', 'Anti-Monopoly Fair Trade', 'Local Business Incentives'],
    vertexTendency: 'state'
  },
  {
    id: 'demo_tribal_forest',
    name: 'Tribal & Forest Dwellers (Adivasi)',
    shortName: 'Forest Dwellers',
    icon: '🏹',
    populationSharePct: 8.6,
    region: 'Central, Eastern & North-Eastern Forest Belts (Jharkhand, Odisha, Chhattisgarh, MP, NE)',
    corePriorities: [
      'Forest Rights Act (FRA) Recognition',
      'Protection of Ancestral Land',
      'Minor Forest Produce Support',
      'Environmental Stewardship'
    ],
    primaryMoralNodes: ['E12', 'A4', 'A5', 'E6'],
    conscienceWeights: {
      E12: 0.98, // Indigenous Land & Treaty Sovereignty
      A5: 0.95, // Ecosystem Preservation
      A4: 0.90, // Community Autonomy
      E6: 0.85 // Climate & Biodiversity
    },
    historicalMemory: 'Forest Rights Act 2006, PESA Act 1996, Mining Displacement Debates, Chipko Precedent',
    typicalVotingPreferences: ['Land Rights Protection', 'Anti-Displacement Guarantees', 'Forest Autonomy'],
    vertexTendency: 'commons'
  }
];
