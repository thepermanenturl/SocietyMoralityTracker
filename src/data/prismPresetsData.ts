// makeMoralityTrackable/src/data/prismPresetsData.ts
// Extracted from PrismView.tsx per Phase 2 Task 2.1

export interface PrismMoralityNode {
  id: string;
  title: string;
  layer: number;
  statement: string;
  dharmicPrinciple?: string;
}

export interface PrismPsychologyNode {
  id: string;
  title: string;
  mechanism: string;
  livedEmpathy: string;
  cognitiveBias?: string;
}

export interface PrismActionNode {
  id: string;
  title: string;
  actionDirective: string;
  protestsOrPolicy: string;
  linkedBillOrScheme?: string;
}

export interface PrismStanceData {
  title: string;
  spectrum: string;
  rationale: string;
  badgeColor?: string;
  moralityNodes: PrismMoralityNode[];
  psychologyNodes: PrismPsychologyNode[];
  actionNodes: PrismActionNode[];
  treeBranch?: Array<{ id: string; title: string; layer: number; statement: string; dharmicPrinciple?: string }>;
}

export interface DynamicSpectrumData {
  query?: string;
  traditional: PrismStanceData;
  progressive: PrismStanceData;
  syntheticResolution?: string;
  synthetic_resolution?: string;
  tensionLevel?: number;
  tension_level?: number;
}


export const FALLBACK_PRESETS: Record<string, DynamicSpectrumData> = {
  'PM-KISAN DBT & Farmer Income': {
    query: 'PM-KISAN Direct Benefit Transfer & Farmer Income Support',
    traditional: {
      title: 'Universal Livelihood Security & Direct Fiscal Delivery',
      spectrum: 'State Stewardship / Rural Financial Inclusion / Direct Transfer',
      rationale:
        'Guarantees timely, unconditional minimum income support to smallholders, eliminating corrupt middlemen through biometric Aadhaar-linked direct bank transfers to preserve agricultural productivity.',
      moralityNodes: [
        {
          id: 'A6',
          title: 'Material Equity & Livelihood Floor',
          layer: 0,
          statement: 'Agrarian producers possess inherent right to baseline financial protection from catastrophic market shocks.',
          dharmicPrinciple: 'Krishi Dharma (Duty to Agrarian Stewards)'
        },
        {
          id: 'R3',
          title: 'Harmonic Reciprocity',
          layer: -1,
          statement: 'Societal food security demands collective reciprocal investment in agricultural stability.',
          dharmicPrinciple: 'Kartavya (Mutual Societal Obligation)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_KISAN_ORDER',
          title: 'Need for Subsistence Predictability',
          mechanism: 'Certainty of cash inflow before sowing season alleviates acute financial distress and suicide ideation',
          livedEmpathy: 'The quiet dignity of purchasing quality seeds without begging predatory local moneylenders for usurious credit.',
          cognitiveBias: 'Status Quo Bias / Risk Aversion in Rural Economics'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_KISAN_DBT',
          title: 'Statutory DBT Disbursal & Anti-Intermediary Audits',
          actionDirective: 'Execute algorithmic Aadhaar-seeded Direct Benefit Transfers and CAG fraud cross-checks across 11 crore accounts',
          protestsOrPolicy: 'PM-KISAN Operational Guidelines & CAG Audit Verifications',
          linkedBillOrScheme: 'PM-KISAN DBT Scheme / PM Gati Shakti Portal'
        }
      ]
    },
    progressive: {
      title: 'Tenant Farmer Autonomy & Landless Labor Inclusion',
      spectrum: 'Agrarian Equity / Tenant Rights / Decentralized Verification',
      rationale:
        'Critiques landholding title criteria that systematically exclude millions of landless tenant farmers, sharecroppers, and adivasi cultivators from income safety nets while exposing them to algorithmic exclusions.',
      moralityNodes: [
        {
          id: 'P2_AGENCY',
          title: 'Agency & Inviolable Livelihood',
          layer: -1,
          statement: 'True moral equity requires recognizing actual physical labor over rigid ancestral title deeds.',
          dharmicPrinciple: 'Swatantrata (Self-Determination of Workers)'
        },
        {
          id: 'E1',
          title: 'Digital Privacy & Exclusion Safeguards',
          layer: 2,
          statement: 'Biometric and land-record mismatches must never deprive vulnerable cultivators of life sustenance.',
          dharmicPrinciple: 'Nyaya (Distributive Justice for the Margin)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_KISAN_AUTONOMY',
          title: 'Psychological Indignity of Administrative Invisibility',
          mechanism: 'Being barred from state support despite doing the hardest tilling fuels institutional alienation and distrust',
          livedEmpathy: 'Lived trauma of crop failure with zero relief because land ownership belongs to an absentee urban landlord.',
          cognitiveBias: 'Psychological Reactance / Loss of Perceived Self-Agency'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_KISAN_PROTEST',
          title: 'Farm Union Mobilizations & Tenant Rights Litigation',
          actionDirective: 'Mobilize panchayat-level manual verification drives and file Supreme Court PILs for tenant cultivator inclusion',
          protestsOrPolicy: 'Samyukta Kisan Morcha charter, Gram Sabha public audits, and state tenant farmer registrations',
          linkedBillOrScheme: 'Model Agricultural Land Leasing Act / State Tenancy Amendments'
        }
      ]
    },
    syntheticResolution:
      'Harmonize automated biometric DBT efficiency with mandatory offline Gram Sabha social audits that extend crop income safety nets to registered tenant sharecroppers.',
    tensionLevel: 68
  },

  'Ayushman Bharat Universal Health': {
    query: 'Ayushman Bharat PM-JAY & Public vs Private Healthcare',
    traditional: {
      title: 'Universal Health Risk-Pooling & Catastrophic Shield',
      spectrum: 'Public Health Stewardship / Risk-Pooling / Tertiary Access',
      rationale:
        'Constructs an insurance shield insuring 50 crore vulnerable citizens up to ₹5 lakh annually, harnessing private hospital capacity to stop medical poverty.',
      moralityNodes: [
        {
          id: 'A6',
          title: 'Material Equity & Public Health',
          layer: 0,
          statement: 'Universal health coverage is a baseline prerequisite for human flourishing and systemic civilizational resilience.',
          dharmicPrinciple: 'Arogya Dharma (Sovereign Duty to Heal)'
        },
        {
          id: 'D8',
          title: 'Democratic Healthcare Mandate',
          layer: 1,
          statement: 'The state coordinates public-private tertiary networks to shield citizens from bankruptcy.',
          dharmicPrinciple: 'Lok Kalyan (Universal Wellbeing)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_HEALTH_SECURITY',
          title: 'Relief from Catastrophic Medical Anxiety',
          mechanism: 'Fear of generational asset liquidation during acute illness is mitigated by institutional cash-less coverage',
          livedEmpathy: 'A parent able to secure life-saving heart surgery for their child without selling their home or taking bonded debt.',
          cognitiveBias: 'Loss Aversion & Institutional Trust Need'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_HEALTH_COMPLIANCE',
          title: 'Hospital Empanelment Audits & Anti-Ghost Verifications',
          actionDirective: 'Deploy real-time biometric claim validation and strict CAG hospital billing audits to eliminate fraudulent claims',
          protestsOrPolicy: 'National Health Authority anti-fraud unit notifications and hospital de-empanelment protocols',
          linkedBillOrScheme: 'Ayushman Bharat PM-JAY / National Digital Health Mission'
        }
      ]
    },
    progressive: {
      title: 'Public Health Infrastructure & Patient Choice Ray',
      spectrum: 'Primary Healthcare / Anti-Commercialization / Data Autonomy',
      rationale:
        'Argues insurance-centric models divert critical budget from primary community health centers into private commercial pockets, creating perverse incentives for unnecessary procedures.',
      moralityNodes: [
        {
          id: 'A4',
          title: 'Bodily Autonomy & Informed Health Choice',
          layer: 0,
          statement: 'Patients must be protected from exploitative commercial triage and unconsented digital health data sharing.',
          dharmicPrinciple: 'Swatantrata (Bodily Self-Ownership)'
        },
        {
          id: 'E5',
          title: 'Digital Health Privacy & Consent',
          layer: 2,
          statement: 'Centralized health data repositories must enforce cryptographic consent against corporate exploitation.',
          dharmicPrinciple: 'Adhikar (Inviolable Personal Privacy)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_HEALTH_SKEPTICISM',
          title: 'Distrust of Commercialized Medicine',
          mechanism: 'Fear of being denied emergency admission due to server outages or quota caps generates acute helplessness',
          livedEmpathy: 'The humiliation of standing outside an empanelled private hospital being turned away due to claim pre-authorization delays.',
          cognitiveBias: 'Algorithmic Skepticism / Perceived Disempowerment'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_HEALTH_RIGHTS',
          title: 'Right to Health Enactments & Primary Clinic Campaigns',
          actionDirective: 'Legislate non-negotiable statutory Right to Health and reallocate tertiary insurance budgets to strengthen PHCs',
          protestsOrPolicy: 'Public health doctor rallies, Rajasthan Right to Health Act implementation, and free essential drug litigation',
          linkedBillOrScheme: 'Rajasthan Right to Health Act / Clinical Establishments Act'
        }
      ]
    },
    syntheticResolution:
      'Mandate robust primary public clinic infrastructure as the non-negotiable foundation while utilizing capped-rate private insurance solely for specialized tertiary surgical interventions under transparent CAG audit scrutiny.',
    tensionLevel: 72
  },

  'Forest Clearances vs Tribal Rights': {
    query: 'Forest Clearances, Mining Corridors & Indigenous Rights',
    traditional: {
      title: 'Strategic Industrialization & National Mineral Sovereignty',
      spectrum: 'Strategic Development / Energy Security / National Infrastructure',
      rationale:
        'Domestic mining of coal, lithium, and iron ore is critical to avoid foreign energy dependency, power urban industrial corridors, and lift millions into modernized living standards.',
      moralityNodes: [
        {
          id: 'A6',
          title: 'Economic Expansion & Livelihood Creation',
          layer: 0,
          statement: 'Industrial development yields necessary capital and infrastructure for national welfare and strategic defense.',
          dharmicPrinciple: 'Rashtra Nirman (National Capacity Building)'
        },
        {
          id: 'D8',
          title: 'Democratic Economic Mandate',
          layer: 1,
          statement: 'Sovereign governance must utilize natural reserves to sustain collective industrial growth.',
          dharmicPrinciple: 'Sangathan (Collective Economic Strength)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_DEV_PRIDE',
          title: 'Aspiration for Modern Technological Infrastructure',
          mechanism: 'Belief in national industrial self-reliance drives support for mega energy and manufacturing projects',
          livedEmpathy: 'Desire for reliable 24/7 grid electricity, paved roads, and factory employment for upcoming youth.',
          cognitiveBias: 'Techno-Optimism / System Justification'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_FOREST_CLEARANCE',
          title: 'Fast-Track Statutory Clearance & Compensatory Afforestation',
          actionDirective: 'Accelerate Project Clearances under Forest Conservation Rules with mandatory CAMPA afforestation funds',
          protestsOrPolicy: 'Ministry of Environment fast-track portal notifications and district mining fund allocations',
          linkedBillOrScheme: 'Forest Conservation Amendment Act 2023 / MMDR Amendment'
        }
      ]
    },
    progressive: {
      title: 'Biocentric Stewardship & Indigenous Gram Sabha Sovereignty',
      spectrum: 'Ecological Integrity / Adivasi Rights / Intergenerational Justice',
      rationale:
        'Unregulated clear-felling destroys pristine ancient biospheres (e.g. Hasdeo Arand), violates inviolable Gram Sabha consent under FRA 2006, and drives irreversible climate vulnerability.',
      moralityNodes: [
        {
          id: 'A2',
          title: 'Biocentric Worth & Planetary Limits',
          layer: 0,
          statement: 'Natural ecosystems possess intrinsic non-negotiable value beyond commercial exploitation.',
          dharmicPrinciple: 'Prakriti Dharma (Sacred Ecological Balance)'
        },
        {
          id: 'D4',
          title: 'Indigenous Sovereignty & Habitat Rights',
          layer: 1,
          statement: 'Adivasi communities hold sacred stewardship rights over ancestral lands and water bodies.',
          dharmicPrinciple: 'Jal-Jangal-Jameen (Inalienable Habitat Sovereignty)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_ECOLOGICAL_GRIEF',
          title: 'Solastalgia & Ancestral Trauma of Displacement',
          mechanism: 'Severing deep spiritual and generational ties to the forest induces existential despair and cultural erasure',
          livedEmpathy: 'Watching sacred sal trees and ancestral worship groves bulldozed for an open-cast coal pit.',
          cognitiveBias: 'Loss Aversion & Sacred Value Incommensurability'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_ECO_PROTEST',
          title: 'Gram Sabha Padayatras & Supreme Court Environmental PILs',
          actionDirective: 'Enforce non-derogable Free Prior Informed Consent and litigate against arbitrary forest rule dilutions',
          protestsOrPolicy: 'Hasdeo Bachao Padayatra, Chipko-style tree hugging mobilizations, and National Green Tribunal stay petitions',
          linkedBillOrScheme: 'Forest Rights Act (FRA 2006) / PESA Act 1996'
        }
      ]
    },
    syntheticResolution:
      'Demarcate ecologically inviolable "No-Go" virgin forest zones where Gram Sabha veto is absolute, while requiring strict circular recycling and high-grade remediation benchmarks for existing industrial concessions.',
    tensionLevel: 88
  },

  'DPDP Privacy & State Surveillance': {
    query: 'Digital Personal Data Protection Act & State Surveillance Exemptions',
    traditional: {
      title: 'National Cyber Sovereignty & Threat Interception',
      spectrum: 'National Security / Sovereign Cyber Defense / Counter-Terrorism',
      rationale:
        'State intelligence agencies require statutory data access exemptions to intercept hostile foreign interference, dismantle dark-web narcotics rings, and protect digital infrastructure.',
      moralityNodes: [
        {
          id: 'A2',
          title: 'Biocentric Worth & Systems Integrity',
          layer: 0,
          statement: 'Sovereign public ecosystems possess inherent right to security against catastrophic destabilization.',
          dharmicPrinciple: 'Rashtra Raksha (Sovereign Protection)'
        },
        {
          id: 'R1',
          title: 'Fractality of Stewardship',
          layer: -1,
          statement: 'Institutional longevity requires pre-empting hostile infiltration through proactive intelligence.',
          dharmicPrinciple: 'Danda Niti (Pragmatic Institutional Defense)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_SECURITY_TRUST',
          title: 'Need for Public Order & Collective Protection',
          mechanism: 'Vulnerability to international cyber terror creates acceptance of robust state defense telemetry',
          livedEmpathy: 'Trusting that state cybersecurity teams are silently intercepting terror coordinates to keep public transit safe.',
          cognitiveBias: 'In-Group Defense Bias / Zero-Risk Bias'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_DATA_COMPLIANCE',
          title: 'Data Protection Board Oversight & Security Notices',
          actionDirective: 'Implement standard data fiduciary compliance with statutory exemptions under Section 17 for sovereign safety',
          protestsOrPolicy: 'DPDP statutory rules and CERT-In cybersecurity directive enforcement',
          linkedBillOrScheme: 'Digital Personal Data Protection Act 2023 / CERT-In Directions'
        }
      ]
    },
    progressive: {
      title: 'Bodily Autonomy & Anti-Surveillance Privacy Rights',
      spectrum: 'Fundamental Privacy / Bodily Autonomy / Democratic Accountability',
      rationale:
        'Blanket executive exemptions in Section 17 of DPDP dismantle the Puttaswamy privacy judgment, authorizing warrantless surveillance, chilling investigative journalism, and undermining citizen autonomy.',
      moralityNodes: [
        {
          id: 'P2_AGENCY',
          title: 'Agency & Inviolable Personal Privacy',
          layer: -1,
          statement: 'Sentient beings own their choices and digital footprints; unconsented state tracking breeds chilling compliance.',
          dharmicPrinciple: 'Swatantrata (Inviolable Personal Boundary)'
        },
        {
          id: 'E1',
          title: 'Digital Privacy & Encryption',
          layer: 2,
          statement: 'Protection against warrantless dragnet telecommunications and internet data harvesting.',
          dharmicPrinciple: 'Adhikar (Inviolable Constitutional Dignity)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_SURVEILLANCE_CHILL',
          title: 'Panoptic Chilling Effect on Dissent',
          mechanism: 'Awareness of potential dragnet surveillance inhibits authentic speech, inquiry, and peaceful organization',
          livedEmpathy: 'A journalist hesitating to investigate official wrongdoing out of fear their private communications are tapped.',
          cognitiveBias: 'Psychological Reactance / Panoptic Self-Censorship'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_PRIVACY_PETITIONS',
          title: 'Supreme Court Privacy Petitions & Encrypted Tooling',
          actionDirective: 'Challenge broad exemption clauses in the Supreme Court and deploy decentralized end-to-end encrypted protocols',
          protestsOrPolicy: 'Internet Freedom Foundation constitutional challenges, RTI advocacy campaigns, and open privacy audits',
          linkedBillOrScheme: 'Puttaswamy Privacy Judgment / Right to Information Act 2005'
        }
      ]
    },
    syntheticResolution:
      'Subject all executive surveillance and data access exemptions to prior independent judicial warrants, strict proportionality tests, and mandatory bi-annual parliamentary reporting.',
    tensionLevel: 84
  },

  'Uniform Civil Code & Family Rights': {
    query: 'Uniform Civil Code & Pluralist Family Laws',
    traditional: {
      title: 'Civilizational Cohesion & Gender Equality Ray',
      spectrum: 'Civilizational Unity / Uniform Constitutional Rights / Dharma Cohesion',
      rationale:
        'Advocates universal legal equality, elimination of patriarchal personal customs, and equal inheritance and divorce rights for all women regardless of religious identity.',
      moralityNodes: [
        {
          id: 'A6',
          title: 'Equity & Equal Rights',
          layer: 0,
          statement: 'Universal legal fairness protects vulnerable individuals and ensures equal civic protection.',
          dharmicPrinciple: 'Samata (Constitutional Equality)'
        },
        {
          id: 'R3',
          title: 'Harmonic Reciprocity',
          layer: -1,
          statement: 'Equal legal standing strengthens civilizational cohesion and dismantles discriminatory legal silos.',
          dharmicPrinciple: 'Kartavya (Common Civic Responsibility)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_EQUALITY_NEED',
          title: 'Desire for Universal Fairness & Non-Discrimination',
          mechanism: 'Moral aversion to differential legal treatment based on birth religion or gender drives support for uniformity',
          livedEmpathy: 'Relief of a divorced woman securing equal inheritance and alimony without being hindered by outdated patriarchal customs.',
          cognitiveBias: 'Egalitarian Heuristic / Fairness Bias'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_UCC_ENACTMENT',
          title: 'Statutory Uniform Code & Registry Systems',
          actionDirective: 'Legislate uniform civil codes with mandatory marriage, divorce, and succession registration mechanisms',
          protestsOrPolicy: 'Uttarakhand UCC Act implementation, Law Commission submissions, and uniform civil registry portals',
          linkedBillOrScheme: 'Uttarakhand Uniform Civil Code 2024 / Article 44 DPSP'
        }
      ]
    },
    progressive: {
      title: 'Pluralist Autonomy & Cultural Freedom Ray',
      spectrum: 'Multicultural Pluralism / Bodily Autonomy / Minority Consent',
      rationale:
        'Emphasizes voluntary self-determination, protection of indigenous and minority customs, and freedom from majoritarian state-mandated social engineering.',
      moralityNodes: [
        {
          id: 'A4',
          title: 'Value of Autonomy & Choice',
          layer: 0,
          statement: 'Voluntary cultural expression, faith practice, and personal lifestyle choices are inviolable.',
          dharmicPrinciple: 'Swatantrata (Self-Governed Cultural Life)'
        },
        {
          id: 'D4',
          title: 'Protection of Pluralist Identities',
          layer: 1,
          statement: 'Constitutional systems must shield minority customs and diverse communities from forced conformity.',
          dharmicPrinciple: 'Anekantavada (Many-Sided Truth & Pluralism)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_MINORITY_FEAR',
          title: 'Threat to Cultural Identity & Majoritarian Anxiety',
          mechanism: 'Perception that state standardization will erase unique tribal customs and minority autonomy creates intense resistance',
          livedEmpathy: 'An adivasi elder fearing that statutory uniform marriage laws will outlaw their community customary succession rituals.',
          cognitiveBias: 'In-Group Threat Bias / Cultural Preservation Bias'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_PLURALIST_LITIGATION',
          title: 'Constitutional Challenges & Pluralist Law Reforms',
          actionDirective: 'Pursue internal reform within personal laws while litigating against intrusive live-in relationship registry clauses',
          protestsOrPolicy: 'Tribal customary assemblies, All India Muslim Personal Law Board resolutions, and feminist civil rights petitions',
          linkedBillOrScheme: 'Article 25 Freedom of Religion / Sixth Schedule Protections'
        }
      ]
    },
    syntheticResolution:
      'Establish a non-negotiable floor of fundamental human rights (gender equality in inheritance, child marriage ban, monogamy) while allowing voluntary pluralist arbitration for non-coercive cultural traditions.',
    tensionLevel: 79
  },

  'Gig Workers Social Security Act': {
    query: 'Gig Workers Social Security, Platform Levies & Algorithmic Transparency',
    traditional: {
      title: 'Dynamic Platform Economy & Flexible Entrepreneurship',
      spectrum: 'Market Innovation / Low Friction Employment / Economic Agility',
      rationale:
        'Shields gig and platform enterprises from rigid labor quotas to encourage startup investment, flexible entry for migrant workers, and rapid urban delivery logistics.',
      moralityNodes: [
        {
          id: 'A6',
          title: 'Material Efficiency & Livelihood Access',
          layer: 0,
          statement: 'Frictionless economic markets create rapid employment opportunities for youth and informal labor.',
          dharmicPrinciple: 'Udyam (Enterprise & Productive Work)'
        },
        {
          id: 'D8',
          title: 'Democratic Economic Mandate',
          layer: 1,
          statement: 'The state fosters innovative digital platform ecosystems to boost consumer convenience and trade.',
          dharmicPrinciple: 'Vyapar (Dynamic Commercial Order)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_FLEXIBILITY_PRIDE',
          title: 'Aspiration for Schedule Autonomy',
          mechanism: 'Attraction of being one’s own boss and logging in when desired without rigid managerial oversight',
          livedEmpathy: 'A student earning evening income as a delivery partner on their own schedule to fund college education.',
          cognitiveBias: 'Optimism Bias in Gig Independence'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_GIG_BOARDS',
          title: 'Voluntary Welfare Registrations & Grievance Portals',
          actionDirective: 'Establish tripartite welfare boards with streamlined digital registration and minimal compliance burden',
          protestsOrPolicy: 'Code on Social Security e-Shram portal integrations and corporate voluntary welfare schemes',
          linkedBillOrScheme: 'Code on Social Security 2020 / e-Shram Portal'
        }
      ]
    },
    progressive: {
      title: 'Labor Dignity & Anti-Algorithmic Exploitation Ray',
      spectrum: 'Labor Rights / Algorithmic Explainability / Living Wage',
      rationale:
        'Dismantles the myth of independent contractors; gig workers endure 14-hour shifts, arbitrary algorithmic shadow-banning, and zero medical safety without collective bargaining rights.',
      moralityNodes: [
        {
          id: 'P1_HARM',
          title: 'Ahimsa & Prevention of Physical Burnout',
          layer: -1,
          statement: 'Workers must not be pushed into hazardous exhaustion and untreated road accidents by punitive dispatch algorithms.',
          dharmicPrinciple: 'Ahimsa (Non-Exploitation of Body)'
        },
        {
          id: 'P3_EQUITY',
          title: 'Nyaya & Fair Value Distribution',
          layer: -1,
          statement: 'Platform owners must not extract disproportionate surplus while offloading all fuel and health risks onto delivery drivers.',
          dharmicPrinciple: 'Nyaya (Fair Exchange of Labor)'
        }
      ],
      psychologyNodes: [
        {
          id: 'PSY_ALGO_HELPLESSNESS',
          title: 'Alienation & Algorithmic Anxiety',
          mechanism: 'Being managed by black-box algorithms that deduct pay or deactivate accounts without human appeal causes chronic distress',
          livedEmpathy: 'A delivery driver having their account permanently deactivated during monsoon rush due to a single fraudulent customer complaint.',
          cognitiveBias: 'Learned Helplessness / Disillusionment with Digital Capital'
        }
      ],
      actionNodes: [
        {
          id: 'ACT_GIG_STRIKES',
          title: 'Platform Strike Actions & Statutory Welfare Levies',
          actionDirective: 'Enact state-level welfare acts funded by dedicated platform transaction levies with algorithmic audit mandates',
          protestsOrPolicy: 'Gig and Platform Workers Union (TGPWU) strikes, flash boycotts, and Karnataka/Rajasthan Gig Worker bills',
          linkedBillOrScheme: 'Rajasthan Gig Workers Act 2023 / Karnataka Platform Workers Bill 2024'
        }
      ]
    },
    syntheticResolution:
      'Legislate dedicated transaction-based welfare levies to fund comprehensive accident and health insurance while mandating algorithmic transparency and human arbitration before any worker deactivation.',
    tensionLevel: 75
  }
};


export const PRESET_QUERIES = [
  'PM-KISAN DBT & Farmer Income',
  'Ayushman Bharat Universal Health',
  'Forest Clearances vs Tribal Rights',
  'DPDP Privacy & State Surveillance',
  'Uniform Civil Code & Family Rights',
  'Gig Workers Social Security Act'
];


