import React, { useState, useEffect } from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { 
  X, 
  CheckCircle2, 
  MessageSquare, 
  Compass, 
  ShieldAlert, 
  Flame, 
  Eye, 
  Newspaper, 
  HelpCircle, 
  ArrowRight, 
  Layers,
  Trophy,
  Zap,
  Briefcase,
  Megaphone
} from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../../config';
import { NEWS_FEED_DATA } from '../../data/newsFeedData';
import { PoliticalIdentity } from '../../types/morality';
import { cleanCardTitle, 
  getCombativeQuestion, 
  getCardCategoryBadge, 
  buildChatInquiryPrompt,
  categorizeNewsForIdentity,
  extractVerifiedFact,
  extractFramingTactic,
  extractAxiomaticTension,
  formatNewsDate
} from '../../utils/newsFormatting';
import { getDetailedImpactProfile } from '../../data/humanImpactData';

// Pre-enriched fallback library ensuring the issue directory is NEVER blank
const ENRICHED_NEWS_FALLBACK = NEWS_FEED_DATA.map((item, idx) => {
  const detailed = getDetailedImpactProfile(item.id, item.title);
  
  let highest_dissonance_for: 'liberal' | 'conservative' | 'apolitical' = detailed?.highest_dissonance_for || 'apolitical';
  let dissonance_score = detailed?.dissonance_score || 75;
  let apathy_disruption_index = detailed?.apathy_disruption_index || 80;
  let dissonance_rationale = detailed?.dissonance_rationale || item.upholderStance?.analysis || item.summary;

  if (!detailed) {
    const t = (item.title + ' ' + (item.category || '')).toLowerCase();
    if (t.includes('caa') || t.includes('waqf') || t.includes('protest')) {
      highest_dissonance_for = 'liberal';
      dissonance_score = 85;
      apathy_disruption_index = 60;
    } else if (t.includes('demonetisation') || t.includes('electoral bond') || t.includes('farm') || t.includes('pegasus') || t.includes('manipur')) {
      highest_dissonance_for = 'conservative';
      dissonance_score = 90;
      apathy_disruption_index = 65;
    }
  }

  return {
    ...item,
    triad_slot: idx < 3 ? idx + 1 : undefined,
    highest_dissonance_for,
    dissonance_score,
    apathy_disruption_index,
    dissonance_rationale,
    human_impact_profile: detailed || {
      highest_dissonance_for,
      dissonance_score,
      apathy_disruption_index,
      dissonance_rationale,
      demographic_hurt: 'Marginalized Minorities & Vulnerable Citizens',
      hurt_percentage: 35,
      demographic_benefited: 'Executive Administration & Commercial Beneficiaries',
      benefited_percentage: 45,
      human_cost: item.summary,
      value_of_human_life_assigned: '₹0 - ₹5 Lakhs State Ex-Gratia (~$0 - $6k)',
      life_valuation_formula: 'Implicit Valuation: 98% discount relative to Supreme Court Value of Statistical Life benchmark (₹4.5 Cr).',
      life_valuation_why: 'State administrative doctrine treats civilian casualties and policy displacement as non-compensable macroeconomic friction.',
      media_evidence: [
        {
          type: 'reel',
          platform: 'youtube',
          title: `Ground Report: ${cleanCardTitle(item.title)}`,
          url: `https://www.youtube.com/results?search_query=${encodeURIComponent(cleanCardTitle(item.title) + ' ground report shorts')}&sp=EgIYAQ%253D%253D`,
          proximity_score: 0.95
        }
      ]
    }
  };
});

export const NewsSelectionModal: React.FC = () => {
  const { 
    isNewsSelectionModalOpen, 
    setIsNewsSelectionModalOpen, 
    setSelectedNewsItem,
    setStanceType,
    setChatInputPrompt,
    triggerAutoSendInquiry,
    toggleChat,
    setActiveDrawer,
    setAiMatchedNodeIds,
    setHighlightRationale,
    userPoliticalIdentity,
    setUserPoliticalIdentity,
    setMobileActiveTab,
    audienceMode,
    setIdeologyProfile
  } = useMoralityStore();

  const [isLoading, setIsLoading] = useState(true);
  const [newsPayload, setNewsPayload] = useState<{stories: any[], reddit_cards: any[]}>({stories: [], reddit_cards: []});
  const [showIdentityPicker, setShowIdentityPicker] = useState(true);
  const [stanceFilter, setStanceFilter] = useState<'all' | 'proud' | 'disagree'>('all');

  useEffect(() => {
    if (isNewsSelectionModalOpen) {
      setShowIdentityPicker(true);
    }
  }, [isNewsSelectionModalOpen]);

  const getBaseUrl = () => {
    if (typeof window !== 'undefined' && ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname)) {
      // Use relative path on localhost so Vite proxy forwards /api with zero CORS friction
      return '';
    }
    const savedSettings = localStorage.getItem('morality_agent_connection_settings_v1');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        const customUrl = parsed.localPortConfig?.url || parsed.remoteServerConfig?.url;
        if (customUrl) return customUrl.replace(/\/$/, '');
      } catch (e) {}
    }
    return (CONFIG.BRAIN_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
  };

  useEffect(() => {
    if (!isNewsSelectionModalOpen) return;
    
    const fetchNews = async () => {
      try {
        const baseUrl = getBaseUrl();
        const res = await axios.get(`${baseUrl}/api/news/triad`, { timeout: 4000 });
        if (res.data && res.data.status === 'ok') {
          setNewsPayload({
            stories: res.data.stories || [],
            reddit_cards: res.data.reddit_cards || []
          });
        }
      } catch (e) {
        console.warn("Notice: Live news fetch offline/timeout, utilizing sovereign backup directory:", e);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchNews();
  }, [isNewsSelectionModalOpen]);

  if (!isNewsSelectionModalOpen) return null;

  const handleIdentitySelect = (identity: PoliticalIdentity) => {
    setUserPoliticalIdentity(identity);
    setIdeologyProfile({
      selectedIdentity: identity,
      rigidityIndex: 85,
      nodesExploredOpposite: 0,
      convictionShifts: 0,
      sessionStart: new Date().toISOString()
    });
    setShowIdentityPicker(false);
  };

  const handleSelectNews = (item: any, stance: 'proud' | 'disagree') => {
    setSelectedNewsItem(item);
    setStanceType(stance);
    const violated = item.violatedNodes || item.violated_nodes || [];
    if (violated.length > 0) {
      setAiMatchedNodeIds(violated);
    }

    const isSocial = Boolean(item.is_reddit);
    const combativeQ = getCombativeQuestion(item);
    const displayTitle = cleanCardTitle(item.title);

    // Unveil contextual rationale on the canvas
    setHighlightRationale({
      title: displayTitle,
      icon: isSocial ? '💬' : (stance === 'proud' ? '🏆' : '⚡'),
      body: `[${stance === 'proud' ? 'Camp Pride' : 'Camp Opposition'}] Core Inquiry: "${combativeQ}"\n\nCategory: ${item.category || 'National Issue'} | Source: ${item.newsPublisher || item.source || (isSocial ? 'Community Discourse' : 'National Press')}.\n\n${item.summary || ''}`,
      nodeIds: violated
    });

    setIsNewsSelectionModalOpen(false);
    setActiveDrawer(null);
    setMobileActiveTab('chat');
    
    const prompt = buildChatInquiryPrompt(displayTitle, combativeQ, userPoliticalIdentity || 'apolitical', stance);

    triggerAutoSendInquiry({
      prompt,
      inquiryCard: {
        type: 'news_debate',
        badge: isSocial ? '💬 Discourse Audit' : (stance === 'proud' ? '🏆 Camp Pride Debate' : '⚡ Camp Opposition Debate'),
        title: displayTitle,
        topic: combativeQ,
        lens: `Tribe: ${getLensBadgeName()} (${stance === 'proud' ? 'Affirmation' : 'Opposition'})`,
        rawPrompt: prompt
      }
    });
  };

  // Combine live stories with sovereign fallback library so the directory is NEVER empty
  const availableStories = newsPayload.stories && newsPayload.stories.length > 0 
    ? [...newsPayload.stories, ...ENRICHED_NEWS_FALLBACK.filter(fb => !newsPayload.stories.some(s => (s.title || '').trim().toLowerCase() === (fb.title || '').trim().toLowerCase()))]
    : ENRICHED_NEWS_FALLBACK;

  const allCards = [...availableStories, ...newsPayload.reddit_cards].sort((a, b) => {
    if (!userPoliticalIdentity) return (a.triad_slot || 999) - (b.triad_slot || 999);

    const getScore = (item: any) => {
      const impact = item.human_impact_profile;
      if (userPoliticalIdentity === 'apolitical') {
        return (impact?.apathy_disruption_index || item.apathy_disruption_index || 40);
      }
      const targetMatch = (impact?.highest_dissonance_for || item.highest_dissonance_for) === userPoliticalIdentity;
      const baseDissonance = (impact?.dissonance_score || item.dissonance_score || 50);
      return targetMatch ? baseDissonance + 50 : baseDissonance;
    };

    return getScore(b) - getScore(a);
  });

  const { proudOf, disagreeWith } = categorizeNewsForIdentity(allCards, userPoliticalIdentity);

  const getLensBadgeName = () => {
    if (userPoliticalIdentity === 'conservative') return 'Andhbhakt';
    if (userPoliticalIdentity === 'reform_conservative') return 'Fence-Sitting Elitist';
    if (userPoliticalIdentity === 'liberal') return 'Liberal Coward';
    if (userPoliticalIdentity === 'rights_activist') return 'Urban Naxal';
    return 'Apolitical Ostrich';
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/85 backdrop-blur-md p-2 sm:p-6">
      <div className="bg-stone-900 border border-stone-700/50 rounded-2xl shadow-2xl w-full max-w-5xl h-[94vh] sm:h-auto sm:max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-stone-800/80 bg-stone-950/60">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-serif-axiom flex items-center gap-2.5">
              <Compass className="w-6 h-6 text-amber-400" />
              {showIdentityPicker ? "Adversarial Onboarding & Political Striation" : "National Pulse & Public Inquiries"}
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 mt-1">
              {showIdentityPicker 
                ? "Choose your political camp or opponent insult to calibrate targeted cognitive dissonance and test your moral conviction." 
                : "Select an issue to audit institutional claims against the Morality Tree and cross-examine convictions with Socrates."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!showIdentityPicker && userPoliticalIdentity && (
              <button
                onClick={() => setShowIdentityPicker(true)}
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-300 border border-stone-700/60 flex items-center gap-1.5 transition-colors"
                title="Change Adversarial Caricature"
              >
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-stone-400">Tribe:</span>
                <span className="font-semibold text-amber-300">{getLensBadgeName()}</span>
              </button>
            )}
            <button 
              onClick={() => setIsNewsSelectionModalOpen(false)}
              className="p-2 text-stone-400 hover:text-white bg-stone-800/50 hover:bg-stone-800 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto flex-1 bg-stone-900/40">
          {showIdentityPicker ? (
            /* STEP 1: Perspective Calibration */
            <div className="py-6 max-w-6xl mx-auto space-y-6">
              <div className="text-center mb-6">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400 bg-amber-950/60 border border-amber-800/60 px-3 py-1 rounded-full">
                  Step 1 of 2: Pick Your Tribal Caricature
                </span>
                <h3 className="text-lg font-bold text-stone-200 mt-3 font-serif-axiom">
                  Which political camp or opponent insult defines your bubble?
                </h3>
                <p className="text-xs text-stone-400 mt-1 max-w-2xl mx-auto">
                  We couple your party alignment with the visceral insult used by your opponents to puncture apathy, track ideological rigidity, and expose blindspots.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {/* 1. Conservative - Andhbhakt */}
                <button
                  onClick={() => handleIdentitySelect('conservative')}
                  className="group flex flex-col text-left p-4 rounded-xl border border-amber-900/50 bg-stone-950/70 hover:bg-amber-950/30 hover:border-amber-500/80 transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] relative"
                >
                  <div className="w-9 h-9 rounded-lg bg-amber-950/80 border border-amber-600/50 flex items-center justify-center text-amber-400 mb-2.5 group-hover:scale-105 transition-transform">
                    <Flame className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-amber-400 font-bold">BJP / NDA Loyalism</span>
                  <h4 className="text-sm font-black text-stone-100 mt-1 mb-1.5 font-serif-axiom group-hover:text-amber-300">
                    Andhbhakt
                  </h4>
                  <p className="text-[11px] text-stone-400 leading-relaxed flex-1">
                    Opponents brand you an uncritical majoritarian devotee. We challenge your blindspots: informal economy wreckage, regulatory dilution, corporate land grabs, and institutional silence.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-stone-800 text-[10px] font-semibold text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Enter as Andhbhakt</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>

                {/* 2. Reform Conservative - Fence-Sitting Elitist */}
                <button
                  onClick={() => handleIdentitySelect('reform_conservative')}
                  className="group flex flex-col text-left p-4 rounded-xl border border-purple-900/50 bg-stone-950/70 hover:bg-purple-950/30 hover:border-purple-500/80 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] relative"
                >
                  <div className="w-9 h-9 rounded-lg bg-purple-950/80 border border-purple-600/50 flex items-center justify-center text-purple-400 mb-2.5 group-hover:scale-105 transition-transform">
                    <Briefcase className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-purple-400 font-bold">Technocrat / Capitalist</span>
                  <h4 className="text-sm font-black text-stone-100 mt-1 mb-1.5 font-serif-axiom group-hover:text-purple-300">
                    Fence-Sitting Elitist
                  </h4>
                  <p className="text-[11px] text-stone-400 leading-relaxed flex-1">
                    Opponents brand you an insulated technocrat celebrating GDP while ignoring human precarity. We challenge your blindspots: crony monopolization, paper leaks, inequality, and regulatory capture.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-stone-800 text-[10px] font-semibold text-purple-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Enter as Elitist</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>

                {/* 3. Apolitical - Apolitical Ostrich */}
                <button
                  onClick={() => handleIdentitySelect('apolitical')}
                  className="group flex flex-col text-left p-4 rounded-xl border border-stone-700/50 bg-stone-950/70 hover:bg-stone-800/40 hover:border-emerald-500/80 transition-all duration-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] relative"
                >
                  <div className="w-9 h-9 rounded-lg bg-stone-900 border border-stone-600 flex items-center justify-center text-emerald-400 mb-2.5 group-hover:scale-105 transition-transform">
                    <Eye className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-400 font-bold">Privileged Bystander</span>
                  <h4 className="text-sm font-black text-stone-100 mt-1 mb-1.5 font-serif-axiom group-hover:text-emerald-300">
                    Apolitical Ostrich
                  </h4>
                  <p className="text-[11px] text-stone-400 leading-relaxed flex-1">
                    Both sides call you an ostrich with your head buried in the sand pretending politics doesn't affect you. We shatter your comfort: toxic air emergencies, bridge collapses, paper leak scandals, and inflation.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-stone-800 text-[10px] font-semibold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Enter as Ostrich</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>

                {/* 4. Liberal - Liberal Coward */}
                <button
                  onClick={() => handleIdentitySelect('liberal')}
                  className="group flex flex-col text-left p-4 rounded-xl border border-sky-900/50 bg-stone-950/70 hover:bg-sky-950/30 hover:border-sky-500/80 transition-all duration-300 hover:shadow-[0_0_20px_rgba(14,165,233,0.2)] relative"
                >
                  <div className="w-9 h-9 rounded-lg bg-sky-950/80 border border-sky-600/50 flex items-center justify-center text-sky-400 mb-2.5 group-hover:scale-105 transition-transform">
                    <ShieldAlert className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-sky-400 font-bold">Congress / Centrist Opp.</span>
                  <h4 className="text-sm font-black text-stone-100 mt-1 mb-1.5 font-serif-axiom group-hover:text-sky-300">
                    Liberal Coward
                  </h4>
                  <p className="text-[11px] text-stone-400 leading-relaxed flex-1">
                    Opponents brand you an armchair constitutionalist & selective secularist. We challenge your blindspots: appeasement double-standards, elitist detachment, and silence on opposition corruption.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-stone-800 text-[10px] font-semibold text-sky-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Enter as Liberal</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>

                {/* 5. Rights Activist - Urban Naxal */}
                <button
                  onClick={() => handleIdentitySelect('rights_activist')}
                  className="group flex flex-col text-left p-4 rounded-xl border border-rose-900/50 bg-stone-950/70 hover:bg-rose-950/30 hover:border-rose-500/80 transition-all duration-300 hover:shadow-[0_0_20px_rgba(244,63,94,0.2)] relative"
                >
                  <div className="w-9 h-9 rounded-lg bg-rose-950/80 border border-rose-600/50 flex items-center justify-center text-rose-400 mb-2.5 group-hover:scale-105 transition-transform">
                    <Megaphone className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-rose-400 font-bold">Grassroots / Civil Rights</span>
                  <h4 className="text-sm font-black text-stone-100 mt-1 mb-1.5 font-serif-axiom group-hover:text-rose-300">
                    Urban Naxal
                  </h4>
                  <p className="text-[11px] text-stone-400 leading-relaxed flex-1">
                    Opponents brand you an agitator obsessed with procedural obstruction. We challenge your blindspots: developmental paralysis, legal hyper-obstruction, romanticization of state weakness, and administrative gridlock.
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-stone-800 text-[10px] font-semibold text-rose-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Enter as Activist</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>
              </div>
            </div>
          ) : isLoading ? (
            /* Loading State */
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <div className="w-8 h-8 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin"></div>
              <p className="text-stone-400 text-sm font-medium animate-pulse">
                Loading national inquiries...
              </p>
            </div>
          ) : (
            /* STEP 2: Dual Categorized Sections (Proud vs Disagree) & Inversion CTA */
            <div className="space-y-6">
              
              {/* Filter Pills */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-950/80 border border-stone-800/80 rounded-xl p-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setStanceFilter('all')}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                      stanceFilter === 'all'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                        : 'bg-stone-800/60 text-stone-400 hover:text-stone-200 border border-transparent'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>All Issues</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-900 font-mono text-stone-300">
                      {proudOf.length + disagreeWith.length}
                    </span>
                  </button>

                  <button
                    onClick={() => setStanceFilter('proud')}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                      stanceFilter === 'proud'
                        ? 'bg-amber-500/25 text-amber-300 border border-amber-500/50 shadow-sm'
                        : 'bg-stone-800/60 text-stone-400 hover:text-stone-200 border border-transparent'
                    }`}
                  >
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    <span>Celebrated Policies</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-900 font-mono text-amber-300">
                      {proudOf.length}
                    </span>
                  </button>

                  <button
                    onClick={() => setStanceFilter('disagree')}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                      stanceFilter === 'disagree'
                        ? 'bg-rose-500/25 text-rose-300 border border-rose-500/50 shadow-sm'
                        : 'bg-stone-800/60 text-stone-400 hover:text-stone-200 border border-transparent'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 text-rose-400" />
                    <span>Dismissed Issues</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-900 font-mono text-rose-300">
                      {disagreeWith.length}
                    </span>
                  </button>
                </div>

                <div className="text-[11px] text-stone-400 hidden sm:block">
                  Truth Sandwich: Verified Fact → Framing Warning → Ethical Trade-Off
                </div>
              </div>

              {/* SECTION 1: Celebrated Policies (Explore Unseen Trade-Offs) */}
              {(stanceFilter === 'all' || stanceFilter === 'proud') && (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-amber-950/40 via-stone-950/40 to-stone-950/20 border border-amber-800/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-amber-200 font-serif-axiom flex items-center gap-2">
                          <span>Celebrated Policies (Explore Unseen Trade-Offs)</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-700/60">
                            {proudOf.length} Issues
                          </span>
                        </h3>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          Trophy policies celebrated by your camp. Select to explore causal mechanisms, unseen trade-offs, and ethical tensions with Socrates.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {proudOf.map((item, idx) => {
                      const isReddit = Boolean(item.is_reddit);
                      const combativeQ = getCombativeQuestion(item);
                      const displayTitle = cleanCardTitle(item.title);
                      const verifiedFact = extractVerifiedFact(item);
                      const framingTactic = extractFramingTactic(item, userPoliticalIdentity);
                      const sourceLabel = item.newsPublisher || item.source || (isReddit ? (item.title.includes('IndiaSpeaks') ? 'r/IndiaSpeaks' : 'r/india') : 'Verified Press');

                      return (
                        <div 
                          key={item.id || `proud-${idx}`}
                          onClick={() => handleSelectNews(item, 'proud')}
                          className="cursor-pointer group flex flex-col justify-between p-4 sm:p-5 rounded-xl border border-amber-800/40 bg-gradient-to-b from-stone-900/90 to-amber-950/20 hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.22)] transition-all duration-300 relative overflow-hidden"
                        >
                          <div>
                            {/* Header: Pride Badge & Source */}
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-700/60 bg-amber-950/80 text-amber-300 flex items-center gap-1.5 shadow-sm">
                                <Trophy className="w-3 h-3 text-amber-400" />
                                <span>Camp Pride</span>
                              </span>

                              <span className="text-[10px] font-medium text-stone-400 truncate max-w-[140px]" title={sourceLabel}>
                                {sourceLabel}
                              </span>
                            </div>

                            {/* Truth Sandwich Element 1: Headline & Verified Fact */}
                            <h3 className="text-sm sm:text-base font-black leading-snug font-serif-axiom mb-1.5 text-stone-100 group-hover:text-amber-300 transition-colors">
                              {displayTitle}
                            </h3>
                            <p className="text-[11px] text-stone-400 leading-relaxed line-clamp-2 mb-2">
                              {verifiedFact}
                            </p>

                            {/* Truth Sandwich Element 2: Subtle Framing & Tactic Warning Banner */}
                            <div className="my-2.5 px-3 py-2 rounded-lg bg-stone-950/70 border border-amber-900/30 text-stone-300 text-[11px] italic flex items-start gap-2">
                              <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                              <span className="leading-snug">{framingTactic}</span>
                            </div>

                            {/* Truth Sandwich Element 3: Axiomatic Ethical Tension / Ground Question */}
                            <div className="p-3 rounded-xl border border-amber-900/40 bg-amber-950/20 text-amber-200 group-hover:border-amber-700/60 text-xs font-serif-axiom leading-relaxed flex items-start gap-2.5 transition-colors">
                              <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                              <p className="italic font-medium">"{combativeQ}"</p>
                            </div>
                          </div>

                          {/* Footer CTA */}
                          <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-[11px]">
                            <span className="text-[10px] font-mono font-semibold text-stone-300">
                              {formatNewsDate(item)}
                            </span>
                            
                            <div className="flex items-center gap-1.5 font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                              <Compass className="w-3.5 h-3.5 text-amber-400" />
                              <span>Explore Causal Mechanism</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SECTION 2: Dismissed Issues (Explore Ground Suffering) */}
              {(stanceFilter === 'all' || stanceFilter === 'disagree') && (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-rose-950/40 via-stone-950/40 to-stone-950/20 border border-rose-800/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-rose-200 font-serif-axiom flex items-center gap-2">
                          <span>Dismissed Issues (Explore Ground Suffering)</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-700/60">
                            {disagreeWith.length} Issues
                          </span>
                        </h3>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          Controversies, rulings, & protests your camp resists or dismisses. Select to explore causal mechanisms and acknowledge unexamined ground suffering.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {disagreeWith.map((item, idx) => {
                      const isReddit = Boolean(item.is_reddit);
                      const combativeQ = getCombativeQuestion(item);
                      const displayTitle = cleanCardTitle(item.title);
                      const verifiedFact = extractVerifiedFact(item);
                      const framingTactic = extractFramingTactic(item, userPoliticalIdentity);
                      const sourceLabel = item.newsPublisher || item.source || (isReddit ? (item.title.includes('IndiaSpeaks') ? 'r/IndiaSpeaks' : 'r/india') : 'Verified Press');

                      return (
                        <div 
                          key={item.id || `disagree-${idx}`}
                          onClick={() => handleSelectNews(item, 'disagree')}
                          className="cursor-pointer group flex flex-col justify-between p-4 sm:p-5 rounded-xl border border-rose-900/40 bg-gradient-to-b from-stone-900/90 to-rose-950/20 hover:border-rose-400 hover:shadow-[0_0_25px_rgba(244,63,94,0.22)] transition-all duration-300 relative overflow-hidden"
                        >
                          <div>
                            {/* Header: Opposition Badge & Source */}
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-rose-800/60 bg-rose-950/80 text-rose-300 flex items-center gap-1.5 shadow-sm">
                                <Zap className="w-3 h-3 text-rose-400" />
                                <span>Camp Opposition</span>
                              </span>

                              <span className="text-[10px] font-medium text-stone-400 truncate max-w-[140px]" title={sourceLabel}>
                                {sourceLabel}
                              </span>
                            </div>

                            {/* Truth Sandwich Element 1: Headline & Verified Fact */}
                            <h3 className="text-sm sm:text-base font-black leading-snug font-serif-axiom mb-1.5 text-stone-100 group-hover:text-rose-300 transition-colors">
                              {displayTitle}
                            </h3>
                            <p className="text-[11px] text-stone-400 leading-relaxed line-clamp-2 mb-2">
                              {verifiedFact}
                            </p>

                            {/* Truth Sandwich Element 2: Subtle Framing & Tactic Warning Banner */}
                            <div className="my-2.5 px-3 py-2 rounded-lg bg-stone-950/70 border border-rose-900/30 text-stone-300 text-[11px] italic flex items-start gap-2">
                              <Compass className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                              <span className="leading-snug">{framingTactic}</span>
                            </div>

                            {/* Truth Sandwich Element 3: Axiomatic Ethical Tension / Ground Question */}
                            <div className="p-3 rounded-xl border border-rose-900/40 bg-rose-950/20 text-rose-200 group-hover:border-rose-700/60 text-xs font-serif-axiom leading-relaxed flex items-start gap-2.5 transition-colors">
                              <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                              <p className="italic font-medium">"{combativeQ}"</p>
                            </div>
                          </div>

                          {/* Footer CTA */}
                          <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-[11px]">
                            <span className="text-[10px] font-mono font-semibold text-stone-300">
                              {formatNewsDate(item)}
                            </span>
                            
                            <div className="flex items-center gap-1.5 font-bold text-rose-400 group-hover:translate-x-1 transition-transform">
                              <Compass className="w-3.5 h-3.5 text-rose-400" />
                              <span>Explore Causal Mechanism</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
        
        {/* Modal Footer */}
        <div className="p-4 border-t border-stone-800/80 bg-stone-950/60 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Active Framework: 34-Node Morality Tree & Public Inquiry Engine</span>
          </div>
          <button 
            onClick={() => setIsNewsSelectionModalOpen(false)}
            className="text-xs text-stone-400 hover:text-white underline underline-offset-2"
          >
            Skip to Canvas
          </button>
        </div>
      </div>
    </div>
  );
};
