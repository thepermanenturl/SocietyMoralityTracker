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
  Layers 
} from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../../config';
import { NEWS_FEED_DATA } from '../../data/newsFeedData';
import { 
  cleanCardTitle, 
  getCombativeQuestion, 
  getCardCategoryBadge, 
  buildChatInquiryPrompt 
} from '../../utils/newsFormatting';

// Pre-enriched fallback library ensuring the issue directory is NEVER blank
const ENRICHED_NEWS_FALLBACK = NEWS_FEED_DATA.map((item, idx) => {
  let highest_dissonance_for: 'liberal' | 'conservative' | 'apolitical' = 'apolitical';
  let dissonance_score = 75;
  let apathy_disruption_index = 80;
  let dissonance_rationale = item.upholderStance?.analysis || item.summary;

  const t = (item.title + ' ' + (item.category || '')).toLowerCase();
  if (t.includes('caa') || t.includes('waqf') || t.includes('protest')) {
    highest_dissonance_for = 'liberal';
    dissonance_score = 85;
    apathy_disruption_index = 60;
  } else if (t.includes('demonetisation') || t.includes('electoral bond') || t.includes('farm') || t.includes('pegasus') || t.includes('manipur')) {
    highest_dissonance_for = 'conservative';
    dissonance_score = 90;
    apathy_disruption_index = 65;
  } else {
    highest_dissonance_for = 'apolitical';
    dissonance_score = 70;
    apathy_disruption_index = 95;
  }

  return {
    ...item,
    triad_slot: idx < 3 ? idx + 1 : undefined,
    highest_dissonance_for,
    dissonance_score,
    apathy_disruption_index,
    dissonance_rationale,
    human_impact_profile: {
      highest_dissonance_for,
      dissonance_score,
      apathy_disruption_index,
      dissonance_rationale,
      demographic_hurt: item.violatedNodeTitles ? item.violatedNodeTitles.join(', ') : 'Civil Society & Daily Wage Workers',
      hurt_percentage: 25,
      demographic_benefited: 'Executive & State Bureaucracy',
      benefited_percentage: 45,
      human_cost: item.summary,
      value_of_human_life_assigned: 'Collateral consequence of macro-governance policy.',
      media_evidence: []
    }
  };
});

export const NewsSelectionModal: React.FC = () => {
  const { 
    isNewsSelectionModalOpen, 
    setIsNewsSelectionModalOpen, 
    setSelectedNewsItem,
    setChatInputPrompt,
    toggleChat,
    setActiveDrawer,
    setAiMatchedNodeIds,
    setHighlightRationale,
    userPoliticalIdentity,
    setUserPoliticalIdentity
  } = useMoralityStore();

  const [isLoading, setIsLoading] = useState(true);
  const [newsPayload, setNewsPayload] = useState<{stories: any[], reddit_cards: any[]}>({stories: [], reddit_cards: []});
  const [showIdentityPicker, setShowIdentityPicker] = useState(!userPoliticalIdentity);
  const [filterTab, setFilterTab] = useState<'all' | 'news' | 'social'>('all');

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

  const handleIdentitySelect = (identity: 'liberal' | 'conservative' | 'apolitical') => {
    setUserPoliticalIdentity(identity);
    setShowIdentityPicker(false);
  };

  const handleSelectNews = (item: any) => {
    setSelectedNewsItem(item);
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
      icon: isSocial ? '💬' : '📰',
      body: `Core Inquiry: "${combativeQ}"\n\nCategory: ${item.category || 'National Issue'} | Source: ${item.newsPublisher || item.source || (isSocial ? 'Community Discourse' : 'National Press')}.\n\n${item.summary || ''}`,
      nodeIds: violated
    });

    setIsNewsSelectionModalOpen(false);
    setActiveDrawer(null);
    
    setChatInputPrompt(
      buildChatInquiryPrompt(displayTitle, combativeQ, userPoliticalIdentity || 'apolitical')
    );
    toggleChat(true);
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

  const newsCount = allCards.filter(c => !c.is_reddit).length;
  const socialCount = allCards.filter(c => c.is_reddit).length;

  const displayedCards = allCards.filter(item => {
    if (filterTab === 'news') return !item.is_reddit;
    if (filterTab === 'social') return item.is_reddit;
    return true;
  });

  const getLensBadgeName = () => {
    if (userPoliticalIdentity === 'conservative') return 'Sovereignty';
    if (userPoliticalIdentity === 'liberal') return 'Progressive';
    return 'Civic Welfare';
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/85 backdrop-blur-md p-2 sm:p-6">
      <div className="bg-stone-900 border border-stone-700/50 rounded-2xl shadow-2xl w-full max-w-5xl h-[94vh] sm:h-auto sm:max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-stone-800/80 bg-stone-950/60">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-100 font-serif-axiom flex items-center gap-2.5">
              <Compass className="w-6 h-6 text-amber-400" />
              {showIdentityPicker ? "Select Your Civic Perspective" : "National Pulse & Public Inquiries"}
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 mt-1">
              {showIdentityPicker 
                ? "Choose an interpretive lens to prioritize issues and examine counter-arguments against standard orthodoxies." 
                : "Select an issue to audit institutional claims, explore conflicting perspectives, and unpack constitutional ethics."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!showIdentityPicker && userPoliticalIdentity && (
              <button
                onClick={() => setShowIdentityPicker(true)}
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-300 border border-stone-700/60 flex items-center gap-1.5 transition-colors"
                title="Change Perspective Lens"
              >
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-stone-400">Lens:</span>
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
            <div className="py-6 max-w-3xl mx-auto space-y-6">
              <div className="text-center mb-6">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400 bg-amber-950/60 border border-amber-800/60 px-3 py-1 rounded-full">
                  Step 1 of 2: Calibrate Perspective
                </span>
                <h3 className="text-lg font-bold text-stone-200 mt-3 font-serif-axiom">
                  Which civic viewpoint shapes your news diet?
                </h3>
                <p className="text-xs text-stone-400 mt-1">
                  We calibrate inquiries based on your perspective to surface critical blindspots and counter-arguments.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. Progressive / Civil Liberties */}
                <button
                  onClick={() => handleIdentitySelect('liberal')}
                  className="group flex flex-col text-left p-5 rounded-xl border border-sky-900/50 bg-stone-950/70 hover:bg-sky-950/30 hover:border-sky-500/80 transition-all duration-300 hover:shadow-[0_0_25px_rgba(14,165,233,0.2)] relative"
                >
                  <div className="w-10 h-10 rounded-lg bg-sky-950/80 border border-sky-600/50 flex items-center justify-center text-sky-400 mb-3 group-hover:scale-105 transition-transform">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold">Civil Rights & Pluralism</span>
                  <h4 className="text-base font-black text-stone-100 mt-1 mb-2 font-serif-axiom group-hover:text-sky-300">
                    Civil Liberties Lens
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed flex-1">
                    Prioritizes individual autonomy, minority safeguards, democratic dissent, and rigorous checks on executive overreach and corporate monopoly.
                  </p>
                  <div className="mt-4 pt-3 border-t border-stone-800 text-[11px] font-semibold text-sky-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Apply Perspective</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>

                {/* 2. Sovereignty / Governance */}
                <button
                  onClick={() => handleIdentitySelect('conservative')}
                  className="group flex flex-col text-left p-5 rounded-xl border border-amber-900/50 bg-stone-950/70 hover:bg-amber-950/30 hover:border-amber-500/80 transition-all duration-300 hover:shadow-[0_0_25px_rgba(245,158,11,0.2)] relative"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-950/80 border border-amber-600/50 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-105 transition-transform">
                    <Flame className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">State Capacity & Security</span>
                  <h4 className="text-base font-black text-stone-100 mt-1 mb-2 font-serif-axiom group-hover:text-amber-300">
                    Sovereignty Lens
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed flex-1">
                    Prioritizes national security, economic formalization, administrative efficiency, and long-term state integrity against institutional paralysis.
                  </p>
                  <div className="mt-4 pt-3 border-t border-stone-800 text-[11px] font-semibold text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Apply Perspective</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>

                {/* 3. Civic Infrastructure / Independent */}
                <button
                  onClick={() => handleIdentitySelect('apolitical')}
                  className="group flex flex-col text-left p-5 rounded-xl border border-stone-700/50 bg-stone-950/70 hover:bg-stone-800/40 hover:border-emerald-500/80 transition-all duration-300 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)] relative"
                >
                  <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-600 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-105 transition-transform">
                    <Eye className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">Independent & Pragmatic</span>
                  <h4 className="text-base font-black text-stone-100 mt-1 mb-2 font-serif-axiom group-hover:text-emerald-300">
                    Civic Welfare Lens
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed flex-1">
                    Prioritizes public health, air quality, infrastructure safety, basic economic survival, and direct accountability in everyday governance.
                  </p>
                  <div className="mt-4 pt-3 border-t border-stone-800 text-[11px] font-semibold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Apply Perspective</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
            /* STEP 2: Categorized, Uncluttered Issues Grid */
            <div className="space-y-4">
              
              {/* Categorization Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-950/80 border border-stone-800/80 rounded-xl p-2.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setFilterTab('all')}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                      filterTab === 'all'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                        : 'bg-stone-800/60 text-stone-400 hover:text-stone-200 border border-transparent'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>All Issues</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-900 font-mono text-stone-300">
                      {allCards.length}
                    </span>
                  </button>

                  <button
                    onClick={() => setFilterTab('news')}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                      filterTab === 'news'
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                        : 'bg-stone-800/60 text-stone-400 hover:text-stone-200 border border-transparent'
                    }`}
                  >
                    <Newspaper className="w-3.5 h-3.5 text-sky-400" />
                    <span>Verified News & Policy</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-900 font-mono text-sky-300">
                      {newsCount}
                    </span>
                  </button>

                  <button
                    onClick={() => setFilterTab('social')}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                      filterTab === 'social'
                        ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40 shadow-sm'
                        : 'bg-stone-800/60 text-stone-400 hover:text-stone-200 border border-transparent'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-orange-400" />
                    <span>Social Media Discourse</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-900 font-mono text-orange-300">
                      {socialCount}
                    </span>
                  </button>
                </div>

                <div className="text-[11px] text-stone-400 hidden sm:block">
                  Click any card to unveil moral breakdown & debate
                </div>
              </div>

              {/* Cards Grid: Only Headline & Combative Question */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedCards.map((item, idx) => {
                  const isReddit = Boolean(item.is_reddit);
                  const combativeQ = getCombativeQuestion(item);
                  const displayTitle = cleanCardTitle(item.title);
                  const sourceLabel = item.newsPublisher || item.source || (isReddit ? (item.title.includes('IndiaSpeaks') ? 'r/IndiaSpeaks' : 'r/india') : 'Verified Press');

                  return (
                    <div 
                      key={item.id || idx}
                      onClick={() => handleSelectNews(item)}
                      className={`cursor-pointer group flex flex-col justify-between p-4 sm:p-5 rounded-xl border transition-all duration-300 relative overflow-hidden ${
                        isReddit 
                          ? 'bg-gradient-to-b from-stone-900 to-stone-950 border-orange-900/40 hover:border-orange-500/80 hover:shadow-[0_0_25px_rgba(249,115,22,0.18)]' 
                          : 'bg-gradient-to-b from-stone-900 to-stone-950 border-slate-800 hover:border-sky-500/80 hover:shadow-[0_0_25px_rgba(56,189,248,0.18)]'
                      }`}
                    >
                      <div>
                        {/* Header: Color-Coded Type Badge & Source */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          {(() => {
                            const badge = getCardCategoryBadge(item);
                            return (
                              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${badge.badgeClass}`}>
                                {isReddit ? (
                                  <MessageSquare className="w-3 h-3 text-orange-400" />
                                ) : (
                                  <Newspaper className="w-3 h-3 text-sky-400" />
                                )}
                                <span>{badge.label}</span>
                              </span>
                            );
                          })()}

                          <span className="text-[10px] font-medium text-stone-400 truncate max-w-[140px]" title={sourceLabel}>
                            {sourceLabel}
                          </span>
                        </div>

                        {/* Stated Headline */}
                        <h3 className="text-sm sm:text-base font-black leading-snug font-serif-axiom mb-3 text-stone-100 group-hover:text-amber-300 transition-colors">
                          {displayTitle}
                        </h3>

                        {/* Combative Question Callout */}
                        <div className={`p-3.5 rounded-xl border text-xs font-serif-axiom leading-relaxed flex items-start gap-2.5 transition-colors ${
                          isReddit
                            ? 'bg-orange-950/20 border-orange-900/40 text-orange-200 group-hover:border-orange-700/60'
                            : 'bg-sky-950/20 border-sky-900/40 text-sky-200 group-hover:border-sky-700/60'
                        }`}>
                          <HelpCircle className={`w-4 h-4 shrink-0 mt-0.5 ${isReddit ? 'text-orange-400' : 'text-sky-400'}`} />
                          <p className="italic font-medium">"{combativeQ}"</p>
                        </div>
                      </div>

                      {/* Card Footer: Date & Unveil Trigger */}
                      <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-[11px]">
                        <span className="text-[10px] font-mono text-stone-400">
                          {item.date || 'Active Discussion'}
                        </span>
                        
                        <div className="flex items-center gap-1 font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                          <span>Unveil Breakdown</span>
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
