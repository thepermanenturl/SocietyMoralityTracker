import React, { useState, useMemo } from 'react';
import { MoralityNode } from '../../types/morality';
import { ENRICHED_MORALITY_NODES, EnrichedMoralityNode } from '../../data/moralityNodesData';
import { useMoralityStore } from '../../store/useMoralityStore';
import { 
  X, 
  BookOpen, 
  Scroll, 
  Landmark, 
  Sparkles, 
  MessageSquare, 
  Check, 
  Sliders, 
  ShieldCheck,
  Compass
} from 'lucide-react';

interface AxiomShrineFocusProps {
  node: MoralityNode | null;
  isOpen: boolean;
  onClose: () => void;
  onEnterDialectic?: (node: MoralityNode) => void;
}

export const AxiomShrineFocus: React.FC<AxiomShrineFocusProps> = ({
  node,
  isOpen,
  onClose,
  onEnterDialectic
}) => {
  const { 
    isDarkMode, 
    toggleChat, 
    setChatInputPrompt,
    triggerAutoSendInquiry,
    setDialecticalConvictionReviewed,
    updateRigidityIndex,
    ideologyProfile
  } = useMoralityStore();

  const [convictionRating, setConvictionRating] = useState<number>(8);
  const [hasAffirmed, setHasAffirmed] = useState<boolean>(false);

  // Look up enriched details from master dataset
  const enrichedNode: EnrichedMoralityNode | undefined = useMemo(() => {
    if (!node) return undefined;
    return ENRICHED_MORALITY_NODES.find((en) => en.id === node.id);
  }, [node]);

  if (!isOpen || !node) return null;

  const parable = enrichedNode?.lenses?.parableAnchor;
  const constitution = enrichedNode?.lenses ? {
    title: enrichedNode.lenses.constitutionTitle,
    quote: enrichedNode.lenses.constitutionQuote
  } : null;

  const handleAffirmConviction = () => {
    setHasAffirmed(true);
    setDialecticalConvictionReviewed(true);
    // Lower rigidity slightly when introspectively calibrating conviction
    updateRigidityIndex(-3);
  };

  const handleLaunchDialectic = () => {
    if (onEnterDialectic) {
      onEnterDialectic(node);
    } else {
      const prompt = `Socrates, let us engage in a deep dialectical inquiry on Axiom [${node.id}] "${node.title}":\n"${node.statement}"\n\nWhat are the legitimate edge cases, moral trade-offs, and counter-perspectives that challenge this principle?`;
      triggerAutoSendInquiry({
        prompt,
        inquiryCard: {
          type: 'dialectical_examination',
          badge: '⚔️ Dialectical Examination',
          title: `[${node.id}] ${node.title}`,
          targetId: node.id,
          topic: node.statement,
          lens: `Layer ${node.layer} Unitary Bedrock`,
          rawPrompt: prompt
        }
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className={`w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden ${
          isDarkMode ? 'bg-stone-950 border-amber-500/50 text-stone-100' : 'bg-[#faf8f5] border-amber-600/50 text-stone-900'
        }`}
      >
        {/* Shrine Header */}
        <div className="px-6 py-4 border-b border-amber-500/30 flex items-center justify-between bg-gradient-to-r from-amber-950/40 via-stone-900/60 to-amber-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-500/60 flex items-center justify-center text-amber-400 shadow-md">
              <Scroll className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 bg-amber-950/80 border border-amber-800/60 px-2 py-0.5 rounded-full font-bold">
                  Layer {node.layer} Unitary Axiom • [{node.id}]
                </span>
                <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800/40">
                  Universal Bedrock
                </span>
              </div>
              <h2 className="text-lg font-black tracking-tight font-serif-axiom text-amber-200 mt-0.5">
                {node.title}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-stone-800/60 transition-colors"
            title="Close Shrine Focus"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shrine Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Core Axiom Statement */}
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/40 shadow-inner">
            <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Foundational Moral Truth</span>
            </div>
            <p className="text-base font-serif italic text-stone-200 leading-relaxed">
              "{node.statement}"
            </p>
            {(node.summary || enrichedNode?.summary2Liner) && (
              <div className="mt-2.5 pt-2 border-t border-amber-900/30 text-xs font-mono text-amber-300 flex items-center gap-1.5">
                <span className="font-semibold text-amber-500">Ethical Anchor:</span>
                <span>{node.summary || enrichedNode?.summary2Liner}</span>
              </div>
            )}
          </div>

          {/* Ancient Wisdom Parable Anchor */}
          {parable ? (
            <div className="p-4 rounded-xl bg-stone-900/80 border border-amber-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Civilizational Narrative: {parable.title}</span>
                </div>
                <span className="text-[10px] text-stone-400 font-mono italic">
                  {parable.source}
                </span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed font-serif">
                {parable.story}
              </p>
              <div className="pt-2 border-t border-stone-800 text-xs text-amber-300/90 font-medium italic">
                💡 <span className="font-bold">Moral Takeaway:</span> {parable.moralOneLiner}
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Civilizational Anchor</span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed font-serif">
                This bedrock axiom serves as a universal primitive upon which pluralist social covenants and constitutional rights are structured.
              </p>
            </div>
          )}

          {/* Constitutional / Statutory Anchor */}
          {constitution && (
            <div className="p-4 rounded-xl bg-sky-950/20 border border-sky-800/40 space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-wider text-sky-400 font-bold flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5" />
                <span>{constitution.title}</span>
              </div>
              <blockquote className="text-xs font-serif italic text-sky-200/90 pl-3 border-l-2 border-sky-600">
                "{constitution.quote}"
              </blockquote>
            </div>
          )}

          {/* Unitary Conviction Affirmation Slider */}
          <div className="p-4 rounded-xl bg-stone-900/90 border border-stone-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-stone-200">Personal Conviction Calibration</span>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-950/80 border border-amber-700/60 text-amber-300">
                {convictionRating} / 10 {convictionRating >= 9 ? '• Sacred Bedrock' : convictionRating >= 7 ? '• Strong Agreement' : convictionRating >= 5 ? '• Nuanced Acceptance' : '• Skeptical / Contested'}
              </span>
            </div>
            
            <input
              type="range"
              min={1}
              max={10}
              value={convictionRating}
              onChange={(e) => {
                setConvictionRating(Number(e.target.value));
                setHasAffirmed(false);
              }}
              className="w-full accent-amber-500 cursor-pointer"
            />
            
            <div className="flex items-center justify-between text-[10px] text-stone-500 font-mono">
              <span>1: Open to Falsification</span>
              <span>5: Context-Dependent</span>
              <span>10: Non-Negotiable Axiom</span>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <p className="text-[11px] text-stone-400">
                {hasAffirmed ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    Conviction recorded! Contributed to dialectical unlock progress.
                  </span>
                ) : (
                  <span>Rate how non-negotiable you hold this axiom in your personal moral framework.</span>
                )}
              </p>
              <button
                type="button"
                onClick={handleAffirmConviction}
                disabled={hasAffirmed}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow ${
                  hasAffirmed
                    ? 'bg-emerald-950/60 border border-emerald-700/60 text-emerald-300 cursor-default'
                    : 'bg-amber-600 hover:bg-amber-500 text-stone-950 font-black cursor-pointer active:scale-95'
                }`}
              >
                {hasAffirmed ? 'Affirmed ✓' : 'Affirm Conviction'}
              </button>
            </div>
          </div>
        </div>

        {/* Shrine Footer Controls */}
        <div className="px-6 py-3.5 border-t border-amber-900/30 bg-stone-950 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-400 hover:text-stone-200 hover:bg-stone-900 transition-colors"
          >
            Return to Canvas
          </button>

          <button
            type="button"
            onClick={handleLaunchDialectic}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-950 hover:bg-amber-900 border border-amber-600/80 text-amber-300 hover:text-amber-100 text-xs font-bold transition-all shadow-md active:scale-95"
            title="Take this unitary axiom into a dialectical inquiry with Socrates"
          >
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <span>Examine via Dialectics →</span>
          </button>
        </div>
      </div>
    </div>
  );
};
