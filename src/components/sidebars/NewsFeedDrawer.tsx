import React, { useState, useEffect } from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { NEWS_FEED_DATA } from '../../data/newsFeedData';
import { formatNewsDate } from '../../utils/newsFormatting';
import { X, RefreshCw, ExternalLink, Filter, History, Zap, AlertTriangle, Bot } from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../../config';

export const NewsFeedDrawer: React.FC = () => {
  const {
    activeDrawer,
    setActiveDrawer,
    selectedNode,
    setAiMatchedNodeIds,
    setHighlightRationale, setSelectedNewsItem,
    setChatInputPrompt,
    toggleChat,
    isPulseNotificationDismissed,
    dismissPulseNotification,
    isDarkMode
  } = useMoralityStore();

  const [activeTab, setActiveTab] = useState<'historical' | 'live'>('live');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isBackendOffline, setIsBackendOffline] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [historicalNews] = useState(NEWS_FEED_DATA.filter(item => item.title && !item.title.trim().startsWith('Untitled')));
  const [liveNews, setLiveNews] = useState<typeof NEWS_FEED_DATA>([]);

  const getBaseUrl = () => {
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

  // Background Heartbeat for connection auto-recovery
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const baseUrl = getBaseUrl();
        const res = await axios.get(`${baseUrl}/api/health`, { timeout: 2500 });
        if (res.status === 200) {
          setIsBackendOffline(false);
        }
      } catch (e) {
        setIsBackendOffline(true);
      }
    };

    checkConnection();
    const interval = setInterval(checkConnection, 15000);
    return () => clearInterval(interval);
  }, []);

  // Auto-fetch live breaking news / Daily Triad when drawer opens or on mount
  useEffect(() => {
    if (activeDrawer === 'news' && liveNews.length === 0) {
      handleRefreshLiveNews();
    }
  }, [activeDrawer]);

  if (activeDrawer !== 'news') return null;

  const handleSelectNewsCard = (item: any) => {
    if (!item) return;
    const violated = item.violatedNodes || item.violated_nodes || [];
    setAiMatchedNodeIds(violated);

    const upholderHeadline = item.upholderStance?.headline || item.upholder_stance?.headline || '🛡️ Rights Upholder';
    const upholderAnalysis = item.upholderStance?.analysis || item.upholder_stance?.analysis || '';
    const stanceText = upholderAnalysis ? `\n\n${upholderHeadline}: ${upholderAnalysis}` : '';

    setSelectedNewsItem(item);
    setHighlightRationale({
      title: `Governance News: ${item.title || 'Untitled Story'}`,
      icon: '📰',
      body: `Category: ${item.category || 'General'} | Source: ${item.newsPublisher || item.source || 'News Wire'}. ${item.summary || ''}${stanceText}`,
      nodeIds: violated
    });
  };

  const handleDebateNews = (item: any) => {
    if (!item) return;
    const violated = item.violatedNodes || item.violated_nodes || [];
    setAiMatchedNodeIds(violated);

    const upholderHeadline = item.upholderStance?.headline || item.upholder_stance?.headline || '🛡️ Rights Upholder';
    const upholderAnalysis = item.upholderStance?.analysis || item.upholder_stance?.analysis || '';
    const stanceText = upholderAnalysis ? `\n\n${upholderHeadline}: ${upholderAnalysis}` : '';

    setHighlightRationale({
      title: `News Debate: ${item.title || 'Untitled Story'}`,
      icon: '⚔️',
      body: `Category: ${item.category || 'General'} | Source: ${item.newsPublisher || item.source || 'News Wire'}. ${item.summary || ''}${stanceText}`,
      nodeIds: violated
    });
    setChatInputPrompt(
      `Socrates, let's debate the ethical implications of this breaking news: "${item.title || ''}". Summary: ${item.summary || ''}. Which fundamental moral axioms and constitutional rights are in conflict?`
    );
    toggleChat(true);
  };

  const LIVE_FALLBACK_CARDS = [
    {
      id: "LIVE-SC-BIOMETRIC",
      triad_slot: 1,
      title: "Supreme Court Bench Directs Immediate Judicial Audit of Biometric Data Retention",
      summary: "Constitutional bench mandates independent auditing of state biometric servers to ensure strict compliance with right to autonomy and data minimization doctrines under Article 21.",
      category: "privacy",
      violatedNodes: ["A4", "D2", "E5", "D4"],
      violatedNodeTitles: ["[A4] Autonomy", "[D2] Bodily Integrity", "[E5] Digital Privacy", "[D4] Non-Discrimination"],
      date: "Today (Daily Triad #1)",
      newsPublisher: "Legal Wire Live",
      newsUrl: "https://main.sci.gov.in",
      historical_analogue: "1975 Indian Emergency Telegraph & Privacy Censorship",
      epoch_year: "1975",
      historical_consequences: "Unchecked administrative surveillance led to landmark constitutional privacy jurisprudence establishing autonomy as a non-derogable right.",
      upholderStance: {
        headline: "🛡️ Digital Autonomy Upholder",
        analysis: "Safeguards bodily and informational privacy against indefinite administrative surveillance retention."
      },
      devilsAdvocateStance: {
        headline: "😈 Administrative State Pragmatist",
        analysis: "Argues biometric centralized deduplication prevents welfare leakages and identity fraud in massive subsidy distributions."
      }
    },
    {
      id: "LIVE-AI-SAFETY-ACCORD",
      triad_slot: 2,
      title: "Global AI Safety Accord Enforces Mandatory Red-Teaming for Frontier Autonomous Agents",
      summary: "International regulatory body establishes mandatory multi-stakeholder safety audits and kill-switch verification for high-risk autonomous reasoning models.",
      category: "ai",
      violatedNodes: ["A1", "A4", "X5", "D6"],
      violatedNodeTitles: ["[A1] Suffering Avoidance", "[A4] Autonomy", "[X5] AGI Alignment", "[D6] Harm Principle"],
      date: "Today (Daily Triad #2)",
      newsPublisher: "AI Policy Dispatch",
      newsUrl: "https://oecd.ai",
      historical_analogue: "1975 Asilomar Conference on Recombinant DNA Protocols",
      epoch_year: "1975",
      historical_consequences: "Voluntary scientist moratorium prevented irreversible biological biohazards without killing genetic therapy innovation.",
      upholderStance: {
        headline: "🛡️ Existential Risk Ethicist",
        analysis: "Prioritizes precautionary safeguards and human oversight to prevent irreversible algorithmic externalities."
      },
      devilsAdvocateStance: {
        headline: "😈 Accelerationist Innovator",
        analysis: "Cautions that excessive regulatory friction may centralize AI power among legacy monopolies and suppress open source compute."
      }
    },
    {
      id: "LIVE-HEALTH-EMERGENCY-BILL",
      triad_slot: 3,
      title: "Emergency Healthcare Guarantee Bill Passed to Prevent Medical Debt Insolvency",
      summary: "Legislature enacts universal emergency triage and lifesaving medicine access across all registered hospitals, barring refusal of care based on upfront financial solvency.",
      category: "health",
      violatedNodes: ["A1", "A5", "D1", "E2"],
      violatedNodeTitles: ["[A1] Suffering Avoidance", "[A5] Basic Needs", "[D1] Universal Healthcare", "[E2] Fair Wage"],
      date: "Today (Daily Triad #3)",
      newsPublisher: "National Health Record",
      newsUrl: "https://mohfw.gov.in",
      historical_analogue: "1948 UK National Health Service Act & UDHR Article 25",
      epoch_year: "1948",
      historical_consequences: "Established the universal principle that emergency medical triage overrides commercial contract debt collection.",
      upholderStance: {
        headline: "🛡️ Right to Life Advocate",
        analysis: "Ensures the inviolable right to emergency medical treatment overrides commercial hospital debt collection."
      },
      devilsAdvocateStance: {
        headline: "😈 Private Healthcare Operator",
        analysis: "Questions state reimbursement timeliness and fiscal sustainability for private hospitals without dedicated subsidy backing."
      }
    },
    {
      id: "LIVE-ENVIRONMENT-POLLUTION",
      triad_slot: 4,
      is_arc_update: true,
      arc_label: "Developing Story Arc Update",
      parent_story_title: "River Basin Industrial Effluent & Closure Mandates",
      title: "Environmental Audit Reveals Industrial Effluent in River Basin; Closure Notices Issued",
      summary: "State pollution board issues immediate operational suspensions to industrial manufacturing units exceeding toxic heavy metal discharge thresholds into regional water reservoirs.",
      category: "environment",
      violatedNodes: ["A1", "D5", "E1", "E6"],
      violatedNodeTitles: ["[A1] Suffering Avoidance", "[D5] Education & Science", "[E1] Environmental Duty", "[E6] Whistleblower Protection"],
      date: "Watchlist Update (Day 2)",
      newsPublisher: "Eco Monitor Live",
      newsUrl: "https://cpcb.nic.in",
      historical_analogue: "1984 Bhopal Disaster & 1986 Environment Protection Act",
      epoch_year: "1984",
      historical_consequences: "Spurred absolute liability doctrines and mandatory closure powers for industries threatening common-pool aquifers.",
      upholderStance: {
        headline: "🛡️ Ecological Justice Guardian",
        analysis: "Protects public health, clean water common-pool resources, and intergenerational ecological integrity."
      },
      devilsAdvocateStance: {
        headline: "😈 Industrial Employment Defender",
        analysis: "Points to sudden plant shutdowns causing localized unemployment and economic supply chain bottlenecks without transition windows."
      }
    },
    {
      id: "LIVE-ELECTORAL-TRANSPARENCY",
      title: "Electoral Reform Tribunal Mandates Full Disclosure of Anonymous Political Financing",
      summary: "Tribunal enforces citizen right to truth and informed franchise by ordering unredacted disclosure of corporate donations and lobbying expenditures.",
      category: "governance",
      violatedNodes: ["A4", "A6", "D8", "E10"],
      violatedNodeTitles: ["[A4] Autonomy", "[A6] Equity & Fairness", "[D8] Democratic Consent", "[E10] Anti-Corruption"],
      date: "Live Wire",
      newsPublisher: "Democracy Watch",
      newsUrl: "https://eci.gov.in",
      upholderStance: {
        headline: "🛡️ Democratic Integrity Defender",
        analysis: "Guarantees voter transparency to prevent dark money and corporate state capture from distorting public elections."
      },
      devilsAdvocateStance: {
        headline: "😈 Donor Privacy Pragmatist",
        analysis: "Argues donor disclosure exposes contributors to partisan retribution and harassment by whichever administration takes power."
      }
    }
  ];

  const handleRefreshLiveNews = async () => {
    setIsRefreshing(true);
    try {
      const baseUrl = getBaseUrl();
      let triadStories: any[] = [];

      // 1. Fetch fast Daily Triad endpoint first (Top 3 Stories of Day + 4th Developing Arc)
      try {
        const triadRes = await axios.get(`${baseUrl}/api/news/triad`, { timeout: 3500 });
        triadStories = triadRes.data?.stories || [];
      } catch {}

      // 2. Fetch additional recent wire stories for the secondary feed
      let otherStories: any[] = [];
      try {
        const feedRes = await axios.get(`${baseUrl}/api/feed?genre=${selectedGenre}`, { timeout: 3500 });
        otherStories = feedRes.data?.stories || feedRes.data?.news || [];
      } catch {
        try {
          const newsRes = await axios.get(`${baseUrl}/api/news`, { timeout: 3500 });
          otherStories = newsRes.data?.news || [];
        } catch {}
      }

      // Combine Triad stories with additional stories, avoiding duplicates
      let incoming: any[] = [];
      if (triadStories.length > 0) {
        const triadTitles = new Set(triadStories.map((s: any) => (s.title || '').trim().toLowerCase()));
        const uniqueOthers = otherStories.filter((s: any) => !triadTitles.has((s.title || '').trim().toLowerCase()));
        incoming = [...triadStories, ...uniqueOthers];
      } else if (otherStories.length > 0) {
        incoming = otherStories;
      }

      // If empty or offline, fallback to structured live cards
      if (!incoming || incoming.length === 0) {
        incoming = LIVE_FALLBACK_CARDS;
      }

      const formattedLive = incoming.map((item: any, idx: number) => {
        // Guarantee top 3 items hold triad_slot, and 4th is arc if tagged
        const slot = item.triad_slot || (idx < 3 ? idx + 1 : (item.is_arc_update ? 4 : undefined));
        const isArc = item.is_arc_update || slot === 4;
        return {
          ...item,
          triad_slot: slot,
          is_arc_update: isArc,
          date: item.date && !item.date.includes("Just now") ? item.date : new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }),
          devilsAdvocateStance: item.devilsAdvocateStance || item.devilsStance || item.devils_stance || {
            headline: item.critic_warning ? '⚠️ Critical / Dialectical Warning' : '😈 Policy Pragmatist',
            analysis: item.critic_warning || 'Considers administrative trade-offs and civil liberty constraints.'
          },
          upholderStance: item.upholderStance || {
            headline: item.proponent_warning ? '🛡️ Proponent / Rights Stance' : '🛡️ Rights Upholder',
            analysis: item.proponent_warning || item.summary || 'Guarantees constitutional protections.'
          }
        };
      });

      setLiveNews(formattedLive);
      handleSelectNewsCard(formattedLive[0]);
    } catch (e) {
      console.warn("Live news load notice:", e);
      setLiveNews(LIVE_FALLBACK_CARDS as any);
      handleSelectNewsCard(LIVE_FALLBACK_CARDS[0]);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Sort helper: strictly positions Top 3 Daily Triad cards and 4th Developing Arc at the very top of the feed!
  const sortNewsWithTriadFirst = (items: any[]) => {
    return [...items].sort((a, b) => {
      const getPriority = (item: any) => {
        if (item.triad_slot === 1) return 1;
        if (item.triad_slot === 2) return 2;
        if (item.triad_slot === 3) return 3;
        if (item.is_arc_update || item.triad_slot === 4) return 4;
        return 999;
      };
      return getPriority(a) - getPriority(b);
    });
  };

  const currentDisplayedNews = activeTab === 'historical'
    ? (selectedGenre === 'all' ? historicalNews : historicalNews.filter(n => n.category === selectedGenre))
    : sortNewsWithTriadFirst(
        selectedGenre === 'all'
          ? liveNews
          : [
              ...liveNews.filter(n => n.triad_slot === 1 || n.triad_slot === 2 || n.triad_slot === 3 || n.is_arc_update || n.triad_slot === 4),
              ...liveNews.filter(n => !((n.triad_slot && n.triad_slot <= 4) || n.is_arc_update) && n.category === selectedGenre)
            ]
      );

  return (
    <aside className="fixed top-16 right-0 w-full max-w-full sm:w-[440px] h-[calc(100vh-64px)] bg-stone-900/95 backdrop-blur-xl border-l border-amber-900/40 text-stone-100 z-50 flex flex-col shadow-2xl overflow-y-auto">
      {/* Drawer Header */}
      <div className="p-4 border-b border-amber-900/30 space-y-3 sticky top-0 bg-stone-900/95 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">📰</span>
            <div>
              <h2 className="text-sm font-extrabold text-white font-serif-axiom">Governance & Policy Feed</h2>
              {selectedNode && (
                <p className="text-[10px] text-amber-400 font-medium">
                  Context lock: <span className="font-bold">[{selectedNode.id}] {selectedNode.title}</span>
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => setActiveDrawer(null)}
            className="p-1 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Conscience Pulse Offline Banner (Closeable) */}
        {isBackendOffline && !isPulseNotificationDismissed && (
          <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-800 text-amber-300 text-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Global Conscience Pulse unavailable. Loaded 30-Yr Historical Archive.</span>
            </div>
            <button
              onClick={dismissPulseNotification}
              className="p-0.5 rounded text-amber-400 hover:text-white hover:bg-amber-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 2 Main Navigation Tabs */}
        <div className="grid grid-cols-2 p-1 bg-stone-950 rounded-xl border border-amber-900/40 text-xs font-bold">
          <button
            onClick={() => setActiveTab('historical')}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              activeTab === 'historical'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-950/50'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <History className="w-3.5 h-3.5 text-amber-200" />
            <span>30-Yr Major Events</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('live');
              if (liveNews.length === 0 && !isBackendOffline) handleRefreshLiveNews();
            }}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              activeTab === 'live'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-950/50'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>Live Breaking News</span>
          </button>
        </div>

        {/* Genre Selector & Refresh Button */}
        <div className="flex items-center gap-2 pt-1">
          <div className="flex items-center gap-1.5 flex-1 bg-stone-950 border border-amber-900/40 rounded-lg px-2.5 py-1.5">
            <Filter className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="bg-transparent text-xs font-bold text-stone-200 focus:outline-none cursor-pointer w-full"
            >
              <option value="all">🌐 All News Genres</option>
              <option value="governance">🏛️ Governance & Bills</option>
              <option value="ai">🤖 AI Ethics & Safety</option>
              <option value="privacy">🔐 Digital Privacy & Rights</option>
              <option value="health">🏥 Universal Healthcare</option>
              <option value="environment">🌿 Environment & Climate</option>
            </select>
          </div>

          {/* Refresh Button ONLY Enabled on Live Breaking News Tab */}
          {activeTab === 'live' && (
            <button
              onClick={handleRefreshLiveNews}
              disabled={isRefreshing}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md ${
                isRefreshing
                  ? 'bg-stone-800 text-stone-500 opacity-60 cursor-not-allowed'
                  : 'bg-amber-600 hover:bg-amber-500 text-white cursor-pointer shadow-amber-950/50'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Parsing...' : 'Refresh Live News'}</span>
            </button>
          )}
        </div>
      </div>

      {/* News Cards List */}
      <div className="p-4 space-y-4">
        {currentDisplayedNews.length === 0 ? (
          <div className="text-center py-10 space-y-2 text-stone-400">
            <p className="text-xs">No news cards currently loaded for this tab.</p>
            {activeTab === 'live' && (
              <button
                onClick={handleRefreshLiveNews}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold"
              >
                Fetch Live News
              </button>
            )}
          </div>
        ) : (
          currentDisplayedNews.map((item, idx) => {
            const violatedNodes = item.violatedNodes || (item as any).violated_nodes || [];
            const violatedNodeTitles = item.violatedNodeTitles || (item as any).violated_node_titles || [];
            const isRelatedToSelectedNode = !selectedNode || violatedNodes.includes(selectedNode.id);
            const isShadedOut = selectedNode !== null && !isRelatedToSelectedNode;

            const isTriad123 = item.triad_slot === 1 || item.triad_slot === 2 || item.triad_slot === 3;
            const isArc = item.is_arc_update || item.triad_slot === 4;
            const isTopPinned = isTriad123 || isArc;

            return (
              <React.Fragment key={item.id || item.newsUrl || (item as any).url || `card-${idx}`}>
                {/* Section Header for Top Stories */}
                {activeTab === 'live' && idx === 0 && isTopPinned && (
                  <div className="flex items-center justify-between pb-1 text-[11px] font-extrabold text-amber-400 border-b border-amber-900/40 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <span>🌟</span>
                      <span>Top 3 Stories of the Day & Developing Arc</span>
                    </span>
                    <span className="text-[9px] font-mono text-stone-400 font-normal">12h Snapshot</span>
                  </div>
                )}
                {/* Section Header when transitioning to additional wire stories */}
                {activeTab === 'live' && idx > 0 && !isTopPinned && (currentDisplayedNews[idx - 1]?.triad_slot <= 4 || currentDisplayedNews[idx - 1]?.is_arc_update) && (
                  <div className="flex items-center gap-2 pt-3 pb-1 text-[10px] font-bold text-stone-400 border-t border-amber-900/30 uppercase tracking-wider">
                    <span>🗞️ Additional News Wire Feed</span>
                  </div>
                )}

                <div
                  onClick={() => handleSelectNewsCard(item)}
                  className={`rounded-xl p-4 space-y-3 cursor-pointer transition-all duration-300 border ${
                    isShadedOut
                      ? 'opacity-25 grayscale border-stone-900 bg-stone-950/60 shadow-none scale-98 hover:opacity-100 hover:scale-100 hover:grayscale-0'
                      : selectedNode && isRelatedToSelectedNode
                      ? 'bg-stone-900 border-amber-400/90 ring-2 ring-amber-400/80 shadow-lg shadow-amber-950/60 scale-[1.01]'
                      : isTriad123
                      ? 'bg-stone-950 border-amber-500/60 hover:border-amber-400 shadow-md shadow-amber-950/40 ring-1 ring-amber-500/30'
                      : isArc
                      ? 'bg-stone-950 border-cyan-500/60 hover:border-cyan-400 shadow-md shadow-cyan-950/40 ring-1 ring-cyan-500/30'
                      : 'bg-stone-950/80 border-amber-900/40 hover:border-amber-500/60 hover:scale-[1.01]'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {/* Priority Badges for Top 3 + Developing Arc */}
                      {isTriad123 && (
                        <span className="text-[10px] font-black text-amber-300 bg-amber-950 px-2 py-0.5 rounded border border-amber-500/80 flex items-center gap-1 shadow-sm">
                          <span>🌟</span>
                          <span>Daily Triad #{item.triad_slot}</span>
                        </span>
                      )}
                      {isArc && (
                        <span className="text-[10px] font-black text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/80 flex items-center gap-1 shadow-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                          <span>📡 Developing Story Arc</span>
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800 uppercase">
                        {item.category || 'General'}
                      </span>
                      {(item as any).trust_meter?.trust_percent && (
                        <span className="text-[10px] font-extrabold text-emerald-300 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">
                          🛡️ {(item as any).trust_meter.trust_percent}% Trust
                        </span>
                      )}
                      {(item as any).graph_rag?.emotional_valence?.dominant && (
                        <span className="text-[10px] font-bold text-amber-300 bg-amber-950 px-1.5 py-0.5 rounded border border-amber-800">
                          🎭 {(item as any).graph_rag.emotional_valence.dominant}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-amber-300 font-mono font-semibold">{formatNewsDate(item)}</span>
                  </div>

                  {/* Developing Story Arc Watchlist Tracker Banner */}
                  {isArc && (item as any).parent_story_title && (
                    <div className="text-[10px] text-cyan-300/90 bg-cyan-950/40 border border-cyan-900/60 px-2.5 py-1 rounded flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                      <span className="truncate">Tracking 5-day Arc: <strong className="text-cyan-200">{(item as any).parent_story_title}</strong></span>
                    </div>
                  )}

                  <h3 className="text-xs font-extrabold text-white leading-snug font-serif-axiom">{item.title || 'Untitled'}</h3>
                  <p className="text-xs text-stone-300 line-clamp-3 leading-relaxed">{item.summary || ''}</p>

                  {/* 2,500-Year Historical Analogue & Precedent Banner */}
                  {(item as any).historical_analogue && (
                    <div className="p-2.5 rounded-lg bg-stone-900/90 border border-amber-900/50 text-[11px] space-y-1">
                      <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                        <span>🏛️ 2,500-Yr Historical Precedent:</span>
                        <span className="text-amber-100 font-semibold">
                          {(item as any).epoch_year ? `(${(item as any).epoch_year}) ` : ''}
                          {(item as any).historical_analogue}
                        </span>
                      </div>
                      {(item as any).historical_consequences && (
                        <p className="text-stone-400 text-[10px] leading-relaxed">
                          <span className="font-semibold text-stone-300">Consequence: </span>
                          {(item as any).historical_consequences}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1 pt-1">
                    {violatedNodeTitles.map((tag: string, i: number) => (
                      <span key={`tag-${i}`} className="text-[10px] font-semibold bg-red-950/80 border border-red-800 text-red-300 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-amber-900/30 flex flex-wrap justify-between items-center gap-2 text-[10px]">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDebateNews(item);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-[11px] flex items-center gap-1 shadow-sm active:scale-95 transition-all"
                        title="Initiate Socratic dialogue on the ethical tensions of this story"
                      >
                        <Bot className="w-3.5 h-3.5" />
                        <span>⚔️ Debate with Socrates</span>
                      </button>
                      <span className="text-stone-400">Source: {item.newsPublisher || (item as any).source || 'Wire'}</span>
                    </div>
                    <a
                      href={item.newsUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-amber-400 hover:underline flex items-center gap-0.5 text-stone-400"
                    >
                      <span>Read Original</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </React.Fragment>
            );
          })
        )}
      </div>
    </aside>
  );
};
