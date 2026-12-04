import React, { useState, useEffect } from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { Sparkles, Activity, Newspaper, TrendingUp, AlertCircle, X } from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../../config';

interface SalienceItem {
  id: string;
  tag: string;
  topic: string;
  salience: number;
  linked_nodes: string[];
}

const DEFAULT_HEADLINES: SalienceItem[] = [
  {
    id: 's1',
    tag: 'CONSTITUTION',
    topic: 'Supreme Court Collegium & Judicial Independence Deliberations',
    salience: 92,
    linked_nodes: ['A4', 'P2_AGENCY']
  },
  {
    id: 's2',
    tag: 'COMMONS',
    topic: 'Air Quality Emergency AQI 360 & Crop Residue Commons Strain',
    salience: 89,
    linked_nodes: ['P1_HARM', 'B6']
  },
  {
    id: 's3',
    tag: 'LABOR',
    topic: 'Gig Worker Social Security Code & Precarity Protections',
    salience: 84,
    linked_nodes: ['C4', 'P3_EQUITY']
  },
  {
    id: 's4',
    tag: 'AGRARIAN',
    topic: 'Minimum Support Price (MSP) Statutory Guarantee Demand',
    salience: 88,
    linked_nodes: ['A5', 'P1_HARM']
  }
];

interface NationalSalienceStripProps {
  onDismiss?: () => void;
}

export const NationalSalienceStrip: React.FC<NationalSalienceStripProps> = ({ onDismiss }) => {
  const { 
    isDarkMode, 
    toggleChat, 
    setChatInputPrompt, 
    setIsNewsSelectionModalOpen,
    setSelectedNode,
    setAiMatchedNodeIds,
    setHighlightRationale,
    setActiveParadigm
  } = useMoralityStore();

  const [headlines, setHeadlines] = useState<SalienceItem[]>(DEFAULT_HEADLINES);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const getBaseUrl = () => {
    if (typeof window !== 'undefined' && ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname)) {
      return '';
    }
    return (CONFIG.BRAIN_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
  };

  useEffect(() => {
    const fetchNationalTrends = async () => {
      try {
        const baseUrl = getBaseUrl();
        const res = await axios.get(`${baseUrl}/api/trends/national`, { timeout: 3500 });
        if (res.data && res.data.ambient_headlines && res.data.ambient_headlines.length > 0) {
          setHeadlines(res.data.ambient_headlines);
        }
      } catch (e) {
        // Fallback to embedded default headlines
      }
    };

    fetchNationalTrends();
  }, []);

  // Rotate ambient headline smoothly every 6.5s
  useEffect(() => {
    if (headlines.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % headlines.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [headlines]);

  const activeItem = headlines[activeIndex] || DEFAULT_HEADLINES[0];

  const handleHeadlineClick = (item: SalienceItem) => {
    setChatInputPrompt(
      `Socrates, examine the national moral salience of "${item.topic}":\n` +
      `• Category: ${item.tag}\n` +
      `• Salience Score: ${item.salience}%\n` +
      `• Linked Axiom Nodes: [${item.linked_nodes.join(', ')}]\n\n` +
      `How does this national dilemma reflect underlying ethical foundations and lived public precarity?`
    );
    toggleChat(true);
  };

  return (
    <div className={`fixed top-0 left-0 right-0 h-7 z-50 flex items-center justify-between px-3 sm:px-6 select-none border-b text-[11px] font-mono backdrop-blur-md transition-colors ${
      isDarkMode 
        ? 'bg-stone-950/95 border-amber-900/40 text-stone-300' 
        : 'bg-[#ede8df]/95 border-amber-900/25 text-stone-800'
    }`}>
      {/* Left: Live Salience Ticker Headline */}
      <div className="flex items-center gap-2 overflow-hidden flex-1 mr-4">
        <span className="flex items-center gap-1 shrink-0 text-amber-400 font-bold uppercase tracking-wider text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping inline-block" />
          <span>Salience:</span>
        </span>

        <button
          type="button"
          onClick={() => handleHeadlineClick(activeItem)}
          className="truncate text-left hover:text-amber-300 hover:underline transition-colors flex items-center gap-1.5 cursor-pointer"
          title={`Click to inquire about "${activeItem.topic}" in Socratic Chat`}
        >
          <span className="text-[9px] px-1 py-0.2 rounded bg-amber-950/80 border border-amber-800/60 text-amber-300 font-bold uppercase">
            {activeItem.tag}
          </span>
          <span className="truncate">{activeItem.topic}</span>
        </button>
      </div>

      {/* Right: Quick Action & Demographic Strain Indicator */}
      <div className="flex items-center gap-3 shrink-0 text-[10px]">
        <div className="hidden md:flex items-center gap-2 text-stone-400">
          <span>🌾 Agrarian: <strong className="text-amber-300">76%</strong></span>
          <span className="text-stone-600">•</span>
          <span>👥 Youth: <strong className="text-sky-300">82%</strong></span>
        </div>

        <button
          type="button"
          onClick={() => setIsNewsSelectionModalOpen(true)}
          className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-stone-900/80 hover:bg-amber-950/60 border border-stone-700/60 hover:border-amber-600 text-stone-300 hover:text-amber-300 transition-all cursor-pointer"
          title="Browse All Front-Page News & Ideology Striation"
        >
          <Newspaper className="w-3 h-3 text-amber-400" />
          <span className="hidden sm:inline">Front-Page</span>
        </button>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="p-1 rounded hover:bg-stone-800 text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
            title="Dismiss Top Salience Strip (Reclaims 28px Viewport Height)"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
