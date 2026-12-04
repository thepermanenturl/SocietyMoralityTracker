export interface DetailedImpactProfile {
  demographic_hurt: string;
  hurt_percentage: number;
  demographic_benefited: string;
  benefited_percentage: number;
  human_cost: string;
  value_of_human_life_assigned: string;
  life_valuation_formula: string;
  life_valuation_why: string;
  highest_dissonance_for: 'liberal' | 'conservative' | 'apolitical';
  dissonance_score: number;
  apathy_disruption_index: number;
  dissonance_rationale: string;
  media_evidence: Array<{
    type: string;
    platform: string;
    title: string;
    url: string;
    proximity_score: number;
  }>;
}

export const HISTORICAL_IMPACT_PROFILES: Record<string, DetailedImpactProfile> = {
  // news-1: Demonetisation
  "news-1": {
    demographic_hurt: "Daily-wage informal laborers, unbanked rural farmers, small retail shopkeepers, and families of 105 citizens who collapsed in bank queues.",
    hurt_percentage: 60,
    demographic_benefited: "Digital payments oligopolies (Paytm, payment aggregators), formal commercial banks flush with non-withdrawable CASA liquidity, and large organized corporations.",
    benefited_percentage: 25,
    human_cost: "105 documented queue deaths, 1.5 million informal sector livelihoods extinguished in 90 days, and catastrophic loss of working capital for 40M micro-enterprises.",
    value_of_human_life_assigned: "₹0 State Compensation (100% De Facto Discount)",
    life_valuation_formula: "Statutory Valuation: ₹0 per casualty. Calculated as: Finance Ministry declared in Parliament that 'no compensation is payable as deaths were natural cardiac events', setting state liability to zero against the Supreme Court VSL baseline of ₹4.5 Crores ($540k).",
    life_valuation_why: "The state severed statutory causation between sudden demonetisation fiat and stress-induced cardiac deaths in bank queues, legally treating working-class mortality as zero-cost macroeconomic friction.",
    highest_dissonance_for: "conservative",
    dissonance_score: 92,
    apathy_disruption_index: 85,
    dissonance_rationale: "Directly shatters the majoritarian justification by demonstrating that informal working-class Hindus bore 80%+ of the fatal queue casualties without recovering unaccounted black money.",
    media_evidence: [
      {
        type: "reel",
        platform: "youtube",
        title: "Ground Report: Demonetisation Queue Casualties & Small Business Collapse",
        url: "https://www.youtube.com/results?search_query=demonetisation+queue+deaths+ground+report+shorts",
        proximity_score: 0.96
      },
      {
        type: "video",
        platform: "youtube",
        title: "BBC Reality Check: What Did Demonetisation Actually Achieve?",
        url: "https://www.youtube.com/results?search_query=demonetisation+informal+economy+bbc+ground+report",
        proximity_score: 0.92
      }
    ]
  },

  // news-2: CAA
  "news-2": {
    demographic_hurt: "Excluded Muslim minorities (Ahmadis from Pakistan, Hazaras from Afghanistan, Rohingya from Myanmar), 1.9 million undocumented border residents excluded from Assam NRC, and indigenous northeastern frontier tribes fearing cultural displacement.",
    hurt_percentage: 35,
    demographic_benefited: "Non-Muslim migrants (Hindus, Sikhs, Buddhists, Jains, Parsis, Christians) fast-tracked for citizenship; ruling party border constituency.",
    benefited_percentage: 45,
    human_cost: "100+ lives lost in nationwide protest crackdowns and northeast border violence; thousands detained under anti-terror statutes; perpetual statelessness anxiety for un-notified communities.",
    value_of_human_life_assigned: "₹2 - ₹5 Lakhs State Ex-Gratia (~$2,400 - $6,000)",
    life_valuation_formula: "Implicit Valuation: 98.9% Discount vs Constitutional Baseline. Formula: State Ex-Gratia Cap (₹5L max) / Supreme Court Value of Statistical Life (VSL ₹4.5 Cr benchmark) = 1.1% nominal valuation of human casualty during civic protests.",
    life_valuation_why: "State legal doctrine categorizes protest fatalities and stateless deportees as collateral disruption rather than sovereign liability, paying only discretionary ex-gratia sums.",
    highest_dissonance_for: "liberal",
    dissonance_score: 88,
    apathy_disruption_index: 70,
    dissonance_rationale: "Exposes the hypocrisy of selective compassion: granting relief to one group of persecuted refugees while categorizing identical neighboring refugees of another faith as illegal infiltrators.",
    media_evidence: [
      {
        type: "reel",
        platform: "youtube",
        title: "Ground Report: CAA Protests & Assam NRC Detention Fears",
        url: "https://www.youtube.com/results?search_query=CAA+protest+ground+report+shorts",
        proximity_score: 0.97
      },
      {
        type: "video",
        platform: "youtube",
        title: "Ground Investigation: Matua Refugees & Border Citizenship Realities",
        url: "https://www.youtube.com/results?search_query=CAA+Matua+community+ground+reality+documentary",
        proximity_score: 0.93
      },
      {
        type: "reddit_thread",
        platform: "reddit",
        title: "Megathread: CAA Rules 2024 Notification & Legal Analysis",
        url: "https://www.reddit.com/r/india/search/?q=CAA+Rules+2024+notification&sort=top",
        proximity_score: 0.89
      }
    ]
  },

  // news-3: Electoral Bonds
  "news-3": {
    demographic_hurt: "General voting electorate deprived of transparency; patients and consumers harmed by sub-standard pharmaceutical batches from donors granted regulatory immunity.",
    hurt_percentage: 75,
    demographic_benefited: "Major political parties receiving ₹16,000+ Cr in anonymous donations; conglomerate donors securing highway/mining contracts and CBI/ED reprieve.",
    benefited_percentage: 10,
    human_cost: "Subversion of democratic consent: pharmaceutical firms donating after failing safety audits; infrastructure contractors winning unstable tunnel contracts.",
    value_of_human_life_assigned: "Subordinated to Corporate Kickbacks (Commercial Risk)",
    life_valuation_formula: "Quid-Pro-Quo Extraction Metric: ₹1,000+ Cr in political donations directly correlated with deferred regulatory inspections, uninspected drug batches, and collapse-prone tunneling projects without corporate debarment.",
    life_valuation_why: "Anonymity enabled corporations to treat safety regulations and citizen life as a calculable lobbying cost, buying off state oversight through banking bonds.",
    highest_dissonance_for: "conservative",
    dissonance_score: 90,
    apathy_disruption_index: 80,
    dissonance_rationale: "Confronts conservative governance claims by proving systemic corruption was legalized and national safety traded for anonymous party financing.",
    media_evidence: [
      {
        type: "reel",
        platform: "youtube",
        title: "Ground Report: Electoral Bonds Data Exposing Pharma & Tunnel Contracts",
        url: "https://www.youtube.com/results?search_query=electoral+bonds+pharma+companies+quid+pro+quo+shorts",
        proximity_score: 0.96
      },
      {
        type: "video",
        platform: "youtube",
        title: "The Wire / Newslaundry Investigation: Electoral Bonds Quid Pro Quo",
        url: "https://www.youtube.com/results?search_query=electoral+bonds+quid+pro+quo+investigation",
        proximity_score: 0.91
      }
    ]
  },

  // news-4: Farm Laws
  "news-4": {
    demographic_hurt: "Small and marginal farmers (under 2 hectares), mandi commission agents, agricultural laborers, and 700+ farmers who died during the year-long border blockade.",
    hurt_percentage: 65,
    demographic_benefited: "Agri-logistics conglomerates (Adani Agri Logistics, large silo operators) and private wholesale procurement cartels.",
    benefited_percentage: 20,
    human_cost: "700+ protest casualties due to extreme weather, exhaustion, and Lakhimpur Kheri vehicular violence; agrarian debt crisis and suicide baseline intact.",
    value_of_human_life_assigned: "₹5 Lakhs State Ex-Gratia (Post-Repeal Concession)",
    life_valuation_formula: "Implicit Valuation: 98.9% discount vs. Supreme Court VSL. Farmers were initially denied any official death recognition; state only offered ex-gratia post-repeal after 14 months of attrition.",
    life_valuation_why: "State resisted recognizing protest deaths as agrarian governance fallout, avoiding precedent for legislative consultation liability.",
    highest_dissonance_for: "conservative",
    dissonance_score: 85,
    apathy_disruption_index: 75,
    dissonance_rationale: "Forces acknowledgement that unilateral voice-vote laws caused 700+ deaths only to be completely repealed, proving lack of democratic consultation.",
    media_evidence: [
      {
        type: "reel",
        platform: "youtube",
        title: "Ground Report: 1 Year at Singhu Border & Farmers Struggle",
        url: "https://www.youtube.com/results?search_query=farmers+protest+singhu+border+ground+report+shorts",
        proximity_score: 0.95
      }
    ]
  },

  // news-5: Article 370
  "news-5": {
    demographic_hurt: "Kashmiri civilian population subjected to 552-day mobile internet blackout, local political detainees, handicraft artisans and apple growers suffering economic paralysis.",
    hurt_percentage: 45,
    demographic_benefited: "Central executive administration, West Pakistani refugees and Valmiki community granted property/voting rights, mainland real estate and industrial investors.",
    benefited_percentage: 40,
    human_cost: "Mass administrative detention of 5,000+ individuals without trial, $5.3 Billion estimated trade loss during lockdowns, and complete psychological alienation of local youth.",
    value_of_human_life_assigned: "Suspended Habeas Corpus (National Security Precedence)",
    life_valuation_formula: "Constitutional Derogation Index: 100% suspension of civil liberties under Section 144. Civil life valued strictly as secondary to territorial counter-insurgency security.",
    life_valuation_why: "State invoked sovereign territorial integrity doctrine, subordinating digital autonomy, commerce, and assembly rights to national defense.",
    highest_dissonance_for: "liberal",
    dissonance_score: 80,
    apathy_disruption_index: 65,
    dissonance_rationale: "Challenges liberal claims of pure disenfranchisement by highlighting that Valmiki sanitation workers and refugees finally gained property and municipal rights denied under Article 370.",
    media_evidence: [
      {
        type: "reel",
        platform: "youtube",
        title: "Ground Report: Kashmir Economy & Life Post-Article 370",
        url: "https://www.youtube.com/results?search_query=kashmir+post+370+ground+reality+shorts",
        proximity_score: 0.94
      }
    ]
  },

  // news-6: Triple Talaq
  "news-6": {
    demographic_hurt: "Muslim husbands subjected to non-bailable criminalization for civil contract breach; families plunged into destitution when primary breadwinner is incarcerated.",
    hurt_percentage: 30,
    demographic_benefited: "Divorced Muslim women protected against instantaneous arbitrary abandonment; progressive legal reformers.",
    benefited_percentage: 50,
    human_cost: "Criminal prosecution used as asymmetric leverage without addressing post-separation financial alimony and maintenance security.",
    value_of_human_life_assigned: "Criminal Penalization vs Civil Remedy",
    life_valuation_formula: "Statutory Disparity: 3-year imprisonment for civil contract breach unique to one religious group, while desertion in other communities remains a civil tort.",
    life_valuation_why: "State used penal deterrence to enforce marital justice, prioritizing punitive criminal sanction over civil maintenance mechanisms.",
    highest_dissonance_for: "liberal",
    dissonance_score: 85,
    apathy_disruption_index: 60,
    dissonance_rationale: "Confronts liberal secularism: why oppose criminalizing instantaneous desertion of vulnerable women just because it is enacted by a conservative government?",
    media_evidence: [
      {
        type: "reel",
        platform: "youtube",
        title: "Ground Report: Muslim Women Voices on Triple Talaq Law",
        url: "https://www.youtube.com/results?search_query=triple+talaq+law+ground+reality+shorts",
        proximity_score: 0.93
      }
    ]
  },

  // news-7: RTI Amendment
  "news-7": {
    demographic_hurt: "Whistleblowers, investigative journalists, rural ration transparency seekers, and citizens auditing corrupt local bureaucracy.",
    hurt_percentage: 60,
    demographic_benefited: "Central executive bureaucracy and public information officers avoiding disclosure penalties.",
    benefited_percentage: 15,
    human_cost: "Over 100 RTI activists murdered in India; pending appeals backlog rising past 300,000 cases; institutional gutting of transparency.",
    value_of_human_life_assigned: "₹0 Protective Security for RTI Activists",
    life_valuation_formula: "Whistleblower Hazard Metric: Zero state protection provided to citizens auditing local government tenders, leaving them exposed to local contractor violence.",
    life_valuation_why: "Executive bureaucracy prioritized administrative discretion and comfort over statutory transparency accountability.",
    highest_dissonance_for: "apolitical",
    dissonance_score: 75,
    apathy_disruption_index: 90,
    dissonance_rationale: "Punctures apolitical apathy: without RTI, you cannot audit why the bridge in your city collapsed or where your municipal tax funds disappeared.",
    media_evidence: [
      {
        type: "reel",
        platform: "youtube",
        title: "Ground Report: How RTI Has Been Diluted & Activists Targeted",
        url: "https://www.youtube.com/results?search_query=RTI+act+dilution+whistleblowers+shorts",
        proximity_score: 0.94
      }
    ]
  },

  // news-8: Women's Reservation Bill
  "news-8": {
    demographic_hurt: "OBC and Muslim women excluded from sub-quotas within the 33% reservation; current female political aspirants facing indefinite delay.",
    hurt_percentage: 40,
    demographic_benefited: "Established political dynasties and forward-caste women who can contest de-reserved general constituencies.",
    benefited_percentage: 40,
    human_cost: "Decades of political exclusion perpetuated: reservation is conditional on a future decennial census and delimitation, delaying implementation past 2029.",
    value_of_human_life_assigned: "Contingent Political Value (Post-2029 Cheque)",
    life_valuation_formula: "Delayed Representation Index: Female representation capped at 14% in Parliament until undefined future delimitation exercise completes.",
    life_valuation_why: "Parliament enacted affirmative action symbolically while shielding current male incumbents from immediate seat displacement.",
    highest_dissonance_for: "conservative",
    dissonance_score: 75,
    apathy_disruption_index: 65,
    dissonance_rationale: "Exposes performative governance: passing a historic bill with massive fanfare while inserting sunset and conditional clauses that prevent it from taking effect for years.",
    media_evidence: [
      {
        type: "reel",
        platform: "youtube",
        title: "Ground Analysis: Why Women Reservation Is Delayed to 2029",
        url: "https://www.youtube.com/results?search_query=women+reservation+bill+delay+delimitation+shorts",
        proximity_score: 0.95
      }
    ]
  }
};

export function getDetailedImpactProfile(itemId: string, itemTitle: string): DetailedImpactProfile | undefined {
  if (HISTORICAL_IMPACT_PROFILES[itemId]) {
    return HISTORICAL_IMPACT_PROFILES[itemId];
  }

  const t = (itemTitle || '').toLowerCase();
  if (t.includes('demonetis')) return HISTORICAL_IMPACT_PROFILES['news-1'];
  if (t.includes('caa') || t.includes('citizenship')) return HISTORICAL_IMPACT_PROFILES['news-2'];
  if (t.includes('electoral bond')) return HISTORICAL_IMPACT_PROFILES['news-3'];
  if (t.includes('farm') || t.includes('kisan')) return HISTORICAL_IMPACT_PROFILES['news-4'];
  if (t.includes('370') || t.includes('kashmir')) return HISTORICAL_IMPACT_PROFILES['news-5'];
  if (t.includes('talaq')) return HISTORICAL_IMPACT_PROFILES['news-6'];
  if (t.includes('rti') || t.includes('information')) return HISTORICAL_IMPACT_PROFILES['news-7'];
  if (t.includes('nari shakti') || t.includes('women reservation')) return HISTORICAL_IMPACT_PROFILES['news-8'];

  return undefined;
}
