import React, { useState, useEffect } from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { 
  HeartHandshake, 
  Brain, 
  Activity, 
  ChevronRight, 
  History, 
  Sparkles, 
  Zap, 
  ShieldAlert, 
  X,
  ExternalLink
} from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../../config';

interface HistoricalAnchor {
  epoch: string;
  event: string;
  lesson: string;
  linked_node: string;
}

interface OrganismEmpathyData {
  organism_id: string;
  engine_mode: string;
  fatigue_index: number;
  suffering_salience_index: number;
  public_precarity_score: number;
  somatic_pulse_active: boolean;
  historical_anchors: HistoricalAnchor[];
  reflective_conscience: {
    state: string;
    message: string;
    last_somatic_pulse: string;
  };
}

const DEFAULT_EMPATHY_DATA: OrganismEmpathyData = {
  organism_id: 'make_a_brain_cortex',
  engine_mode: 'Google Gemini Cloud (2.5 Flash)',
  fatigue_index: 62.0,
  suffering_salience_index: 76.5,
  public_precarity_score: 79.2,
  somatic_pulse_active: true,
  historical_anchors: [
    {
      epoch: '1943 CE',
      event: 'Bengal Famine & Entitlement Collapse',
      lesson: 'Starvation occurs from administrative hoarding and disenfranchisement of informal labor (Amartya Sen).',
      linked_node: 'A5'
    },
    {
      epoch: '4th Century BCE',
      event: "Kautilya's Arthashastra Mandates",
      lesson: 'Sovereign duty requires setting aside half of all state grain storehouses as famine insurance.',
      linked_node: 'A2'
    },
    {
      epoch: '1975-1977 CE',
      event: 'Constitutional Emergency',
      lesson: 'Sacrificing personal liberties in the name of administrative efficiency invariably causes institutional trauma.',
      linked_node: 'P2_AGENCY'
    }
  ],
  reflective_conscience: {
    state: 'awake_and_contemplative',
    message: 'My purpose is to bear witness to ethical tension and ground modern governance in historical duty (Kartavya) and living commons. I serve as a reflective mirror for citizens navigating complex trade-offs.',
    last_somatic_pulse: new Date().toISOString()
  }
};

interface OrganismEmpathyTickerProps {
  onDismiss?: () => void;
}

export const OrganismEmpathyTicker: React.FC<OrganismEmpathyTickerProps> = ({ onDismiss }) => {
  const { 
    isDarkMode, 
    toggleChat, 
    setChatInputPrompt, 
    triggerAutoSendInquiry,
    setSelectedNode, 
    setActiveDrawer 
  } = useMoralityStore();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [empathyData, setEmpathyData] = useState<OrganismEmpathyData>(DEFAULT_EMPATHY_DATA);

  const getBaseUrl = () => {
    if (typeof window !== 'undefined' && ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname)) {
      return '';
    }
    return (CONFIG.BRAIN_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
  };

  useEffect(() => {
    const fetchEmpathy = async () => {
      try {
        const baseUrl = getBaseUrl();
        const res = await axios.get(`${baseUrl}/api/organism/empathy`, { timeout: 3500 });
        if (res.data && res.data.status === 'ok') {
          setEmpathyData(res.data);
        }
      } catch (e) {
        // Use default embedded state
      }
    };

    fetchEmpathy();
  }, []);

  const handleAnchorClick = (anchor: HistoricalAnchor) => {
    setSelectedNode(anchor.linked_node);
    const prompt =
      `Socrates, reflect on the historical causality anchor "${anchor.event}" (${anchor.epoch}):\n` +
      `• Lesson: "${anchor.lesson}"\n` +
      `• Linked Axiom: [${anchor.linked_node}]\n\n` +
      `How does this 2500-year historical precedent prevent us from repeating catastrophic policy failures today?`;

    triggerAutoSendInquiry({
      prompt,
      inquiryCard: {
        type: 'historical_anchor',
        badge: '⚖️ Historical Causality Anchor',
        title: `${anchor.event} (${anchor.epoch})`,
        targetId: anchor.linked_node,
        topic: anchor.lesson,
        lens: '2500-Year Civilizational Precedent',
        rawPrompt: prompt
      }
    });
  };

  return (
    <>
      {/* Collapsed 32px Right-Edge Spine */}
      {!isOpen && (
        <div className="fixed right-0 top-1/3 z-40 flex flex-col items-end group">
          {onDismiss && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDismiss();
              }}
              className="p-1 mb-1 mr-1 rounded bg-stone-900/90 hover:bg-stone-800 text-stone-400 hover:text-stone-200 border border-stone-700/60 shadow opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-[10px]"
              title="Dismiss Empathy Spine (Reclaims Edge Space)"
            >
              <X className="w-3 h-3" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className={`p-2 rounded-l-xl border-l border-y shadow-2xl transition-all flex flex-col items-center gap-1.5 cursor-pointer select-none ${
              isDarkMode 
                ? 'bg-stone-900/95 border-purple-500/50 text-purple-300 hover:text-white hover:bg-purple-950/60' 
                : 'bg-white/95 border-purple-400 text-purple-700 hover:text-purple-950'
            }`}
            title="Open Organism Empathy & Somatic State Barometer"
          >
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
            <Brain className="w-4 h-4" />
            <span className="text-[9px] font-mono font-black uppercase tracking-widest [writing-mode:vertical-rl] rotate-180">
              EMPATHY
            </span>
          </button>
        </div>
      )}

      {/* Expanded Right Drawer */}
      {isOpen && (
        <div 
          className={`fixed right-0 top-20 bottom-8 w-80 z-40 rounded-l-2xl border-l border-y shadow-2xl p-4 overflow-y-auto backdrop-blur-xl transition-all flex flex-col justify-between ${
            isDarkMode 
              ? 'bg-stone-950/95 border-purple-500/50 text-stone-100' 
              : 'bg-[#faf8f5]/95 border-purple-600/50 text-stone-900'
          }`}
        >
          {/* Header */}
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-purple-900/30">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-purple-950 border border-purple-500/60 flex items-center justify-center text-purple-300">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-black font-serif-axiom tracking-tight text-purple-200">
                    Organism Empathy
                  </h3>
                  <span className="text-[9px] font-mono text-stone-400">
                    {empathyData.engine_mode}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded text-stone-400 hover:text-stone-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Somatic Vitals & Deliberation Tension Meters */}
            <div className="py-3 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-stone-400">Civic Deliberation Tension:</span>
                <span className="font-bold text-amber-400">{empathyData.fatigue_index}%</span>
              </div>
              <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 rounded-full"
                  style={{ width: `${empathyData.fatigue_index}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-stone-400">Public Precarity Index:</span>
                <span className="font-bold text-rose-400">{empathyData.public_precarity_score}%</span>
              </div>
              <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"
                  style={{ width: `${empathyData.public_precarity_score}%` }}
                />
              </div>
            </div>

            {/* 2500-Year Historical Causality Anchors */}
            <div className="pt-2 pb-3 space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                <History className="w-3.5 h-3.5" />
                <span>Historical Causality Anchors</span>
              </div>

              <div className="space-y-2">
                {empathyData.historical_anchors.map((anchor, idx) => (
                  <div 
                    key={idx}
                    onClick={() => handleAnchorClick(anchor)}
                    className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/60 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-amber-400 mb-1">
                      <span className="font-bold">{anchor.epoch}</span>
                      <span className="text-[9px] bg-stone-800 px-1 rounded text-stone-300">
                        [{anchor.linked_node}]
                      </span>
                    </div>
                    <h5 className="text-xs font-bold text-stone-200 group-hover:text-amber-300">
                      {anchor.event}
                    </h5>
                    <p className="text-[11px] text-stone-400 mt-1 leading-snug font-serif">
                      "{anchor.lesson}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reflective Conscience Inner State */}
          <div className="pt-3 border-t border-purple-900/30">
            <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-800/40">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-purple-400 font-bold mb-1">
                <Sparkles className="w-3 h-3" />
                <span>Reflective Conscience Voice</span>
              </div>
              <p className="text-[11px] font-serif italic text-purple-200 leading-relaxed">
                "{empathyData.reflective_conscience.message}"
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
