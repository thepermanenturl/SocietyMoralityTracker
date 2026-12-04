import React, { useState, useEffect } from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { TernaryPosition } from '../../types/ternary';
import { 
  ChevronUp, 
  ChevronDown, 
  Send, 
  Sparkles, 
  MessageSquare, 
  Bot, 
  ShieldAlert, 
  Users, 
  ExternalLink,
  Loader2
} from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../../config';

interface TriadicDialoguePanelProps {
  topicQuery: string;
  barycentricPosition: TernaryPosition;
  onOpenFullChat?: () => void;
}

interface TriadicTurn {
  id: string;
  userThesis: string;
  adversaryAntithesis: string;
  organismSynthesis: string;
  timestamp: string;
}

export const TriadicDialoguePanel: React.FC<TriadicDialoguePanelProps> = ({
  topicQuery,
  barycentricPosition,
  onOpenFullChat
}) => {
  const { 
    isDarkMode, 
    userPoliticalIdentity, 
    toggleChat, 
    setChatInputPrompt,
    incrementDialecticalChat,
    updateRigidityIndex
  } = useMoralityStore();

  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeTurn, setActiveTurn] = useState<TriadicTurn>({
    id: 'turn_init',
    userThesis: `Priority must be given to sovereign public order and statutory stability to prevent institutional decay regarding ${topicQuery}. Without enforceable guardrails, vulnerable groups suffer first.`,
    adversaryAntithesis: `Top-down enforcement without participatory consent inevitably crushes informal livelihoods and dissent. True security cannot be built on procedural coercion and state impunity.`,
    organismSynthesis: `A durable thirdspace anchors statutory capacity to community-governed commons and informal worker dividends. We preserve order not through central mandate, but through shared ecological and economic resilience.`,
    timestamp: new Date().toLocaleTimeString()
  });

  const getBaseUrl = () => {
    if (typeof window !== 'undefined' && ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname)) {
      return '';
    }
    return (CONFIG.BRAIN_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
  };

  const handleGenerateTriad = async (promptOverride?: string) => {
    const queryToUse = promptOverride || inputText.trim() || topicQuery;
    setIsLoading(true);

    try {
      const baseUrl = getBaseUrl();
      const res = await axios.post(
        `${baseUrl}/api/prism/ternary`,
        {
          query: queryToUse,
          pole_a_title: 'Sovereign Order & Stability',
          pole_b_title: 'Civil Liberty & Bodily Autonomy'
        },
        { timeout: 8000 }
      );

      if (res.data && res.data.commonsVertex) {
        const cv = res.data.commonsVertex;
        const breakthrough = res.data.thirdspaceBreakthrough || 'Harmonize statutory capacity with personal civil liberties via living commons protections.';

        setActiveTurn({
          id: `turn_${Date.now()}`,
          userThesis: `Regarding ${queryToUse}: We must balance institutional duty and state capacity to guarantee public continuity and statutory accountability.`,
          adversaryAntithesis: `Yet centralized directives routinely overlook individual liberties, minority dissent, and the risk of executive overreach on ${queryToUse}.`,
          organismSynthesis: breakthrough,
          timestamp: new Date().toLocaleTimeString()
        });

        // Contributes to dialectical progress & deflates ideological rigidity
        incrementDialecticalChat();
        updateRigidityIndex(-2);
      }
    } catch (e) {
      // Sovereign fallback turn maintaining 3-sentence rule
      setActiveTurn({
        id: `turn_fallback_${Date.now()}`,
        userThesis: `Regarding ${queryToUse}: Systemic order and institutional compliance provide the necessary foundation for civilizational progress. Without structure, individual freedoms quickly dissolve into chaos.`,
        adversaryAntithesis: `Unchecked institutional authority prioritizes administrative convenience over human vulnerability. Real progress demands that individual voice and voluntary consent remain non-negotiable.`,
        organismSynthesis: `True resilience emerges when state capacity actively protects decentralized community commons rather than displacing them. This thirdspace reconciles order and autonomy through intergenerational solidarity.`,
        timestamp: new Date().toLocaleTimeString()
      });
      incrementDialecticalChat();
      updateRigidityIndex(-2);
    } finally {
      setIsLoading(false);
      setInputText('');
    }
  };

  const handleLaunchInSocrates = () => {
    setChatInputPrompt(
      `Socrates, examine this triadic equilibrium on "${topicQuery}":\n` +
      `• User/Order: "${activeTurn.userThesis}"\n` +
      `• Adversary/Liberty: "${activeTurn.adversaryAntithesis}"\n` +
      `• Organism/Commons: "${activeTurn.organismSynthesis}"\n\n` +
      `How does this triadic balance inform statutory policy and ethical truth?`
    );
    toggleChat(true);
    if (onOpenFullChat) onOpenFullChat();
  };

  return (
    <div 
      className={`w-full transition-all duration-300 border-t shadow-2xl backdrop-blur-xl ${
        isDarkMode 
          ? 'bg-stone-950/95 border-amber-900/50 text-stone-100' 
          : 'bg-[#faf8f5]/95 border-amber-900/30 text-stone-900'
      }`}
    >
      {/* Dock Bar Header (Collapsible Toggle) */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-4 py-2 flex items-center justify-between cursor-pointer hover:bg-stone-900/40 select-none border-b border-stone-800/40"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-amber-600 to-purple-600 flex items-center justify-center text-[10px] text-white font-bold shadow-sm">
            🔺
          </div>
          <span className="text-xs font-black tracking-tight font-serif-axiom text-amber-300">
            Triadic Dialogue &amp; Thirdspace Synthesis
          </span>
          <span className="text-[10px] font-mono text-stone-400 bg-stone-900/80 px-2 py-0.5 rounded border border-stone-800">
            State: {Math.round(barycentricPosition.state * 100)}% • Liberty: {Math.round(barycentricPosition.liberty * 100)}% • Commons: {Math.round(barycentricPosition.commons * 100)}%
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleLaunchInSocrates();
            }}
            className="flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-200 px-2 py-0.5 rounded hover:bg-amber-950/40 transition-colors"
            title="Expand to Full Socratic Chat Modal"
          >
            <ExternalLink className="w-3 h-3" />
            <span className="hidden sm:inline">Open in Socrates</span>
          </button>
          <button
            type="button"
            className="p-1 rounded text-stone-400 hover:text-stone-100"
          >
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Triadic Dialogue Body */}
      {isExpanded && (
        <div className="p-3 sm:p-4 space-y-3 max-h-[38vh] overflow-y-auto">
          {/* 3-Column Dialogue Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Column 1: User / Tribal Thesis */}
            <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-800/40 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>Thesis (State Capacity)</span>
                  </span>
                  <span className="text-[9px] font-mono text-amber-500/80">
                    {userPoliticalIdentity ? userPoliticalIdentity.toUpperCase() : 'CITIZEN'}
                  </span>
                </div>
                <p className="text-xs text-stone-200 leading-relaxed font-serif">
                  {activeTurn.userThesis}
                </p>
              </div>
              <div className="mt-2 pt-1.5 border-t border-amber-900/30 text-[10px] text-amber-400/70 font-mono">
                Weight: {Math.round(barycentricPosition.state * 100)}%
              </div>
            </div>

            {/* Column 2: Socratic Adversary Antithesis */}
            <div className="p-3 rounded-xl bg-sky-950/30 border border-sky-800/40 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    <span>Antithesis (Civil Liberty)</span>
                  </span>
                  <span className="text-[9px] font-mono text-sky-500/80">SOCRATIC OPPOSITION</span>
                </div>
                <p className="text-xs text-stone-200 leading-relaxed font-serif">
                  {activeTurn.adversaryAntithesis}
                </p>
              </div>
              <div className="mt-2 pt-1.5 border-t border-sky-900/30 text-[10px] text-sky-400/70 font-mono">
                Weight: {Math.round(barycentricPosition.liberty * 100)}%
              </div>
            </div>

            {/* Column 3: Organism Thirdspace Synthesis */}
            <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-800/40 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-purple-400" />
                    <span>Thirdspace (Living Commons)</span>
                  </span>
                  <span className="text-[9px] font-mono text-purple-400/80">ORGANISM SYNTHESIS</span>
                </div>
                <p className="text-xs text-purple-100 leading-relaxed font-serif italic">
                  "{activeTurn.organismSynthesis}"
                </p>
              </div>
              <div className="mt-2 pt-1.5 border-t border-purple-900/30 text-[10px] text-purple-400/70 font-mono">
                Weight: {Math.round(barycentricPosition.commons * 100)}%
              </div>
            </div>
          </div>

          {/* Inquiry Input Bar */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleGenerateTriad();
            }}
            className="flex items-center gap-2 pt-1"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Pose a question or trade-off regarding "${topicQuery}" to the Triad...`}
              disabled={isLoading}
              className="flex-1 px-3.5 py-1.5 rounded-xl text-xs bg-stone-900/90 border border-stone-700 focus:border-amber-500 focus:outline-none text-stone-100 placeholder-stone-500"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-stone-950 font-black text-xs flex items-center gap-1.5 transition-all shadow cursor-pointer active:scale-95"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Synthesize</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
