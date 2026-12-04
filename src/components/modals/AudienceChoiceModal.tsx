import React from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { Compass, Sparkles, Sprout, Scale, ArrowRight, ShieldCheck, X } from 'lucide-react';

export const AudienceChoiceModal: React.FC = () => {
  const {
    isAudienceModalOpen,
    setIsAudienceModalOpen,
    audienceMode,
    setAudienceMode,
    setActiveParadigm,
    setIsNewsSelectionModalOpen,
    clearChatMessages,
    addChatMessage,
    setSelectedNewsItem,
    setSelectedNode,
    setHighlightRationale,
    toggleChat
  } = useMoralityStore();

  if (!isAudienceModalOpen) return null;

  const handleSelectChild = () => {
    setAudienceMode('child');
    setActiveParadigm('simple_tree');
    setIsNewsSelectionModalOpen(false);
    setIsAudienceModalOpen(false);
    setSelectedNewsItem(null);
    setSelectedNode(null);
    setHighlightRationale(null);
    toggleChat(false);

    clearChatMessages();
    addChatMessage({
      id: 'welcome-child',
      sender: 'bot',
      text: "Hello young explorer! 🌟 Welcome to the Goodness Tree! You can ask me anything about sharing snacks, being a kind friend, or why we shouldn't hurt living things. What would you like to know?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    // Automatically revert tree to default view after dialog is closed
    setTimeout(() => {
      const iframe = document.querySelector('iframe');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ type: 'RESET_VIEW' }, '*');
      }
    }, 350);
  };

  const handleSelectAdult = () => {
    setAudienceMode('adult');
    setActiveParadigm('simple_tree');
    setIsAudienceModalOpen(false);
    setIsNewsSelectionModalOpen(true);

    clearChatMessages();
    addChatMessage({
      id: 'welcome-adult',
      sender: 'bot',
      text: "Greetings. I am the Socrates Ethics Vetting Agent. Select your political lens in the striation resolver to audit institutional claims against foundational axioms.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-stone-950/85 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-stone-900 border border-stone-700/60 rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col relative">
        {/* Close Button if track is already selected */}
        {audienceMode && (
          <button
            id="close-audience-modal-btn"
            onClick={() => setIsAudienceModalOpen(false)}
            className="absolute top-4 right-4 text-stone-400 hover:text-white p-2 rounded-xl hover:bg-stone-800 transition-colors z-10"
            title="Keep Current Track & Close"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Header */}
        <div className="p-6 sm:p-8 text-center border-b border-stone-800/80 bg-stone-950/60">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Session Perspective Selector</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-100 font-serif-axiom tracking-tight">
            How would you like to explore?
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 max-w-lg mx-auto mt-2">
            Select your workflow for this visit. No cookies or tracking markers are stored — this choice greets you fresh on each visit.
          </p>
        </div>

        {/* Options Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-5 bg-stone-900/40">
          {/* 1. Child Workflow */}
          <button
            id="btn-choose-child"
            onClick={handleSelectChild}
            className="group flex flex-col text-left p-6 rounded-2xl border-2 border-emerald-900/40 bg-gradient-to-b from-stone-950/80 to-emerald-950/20 hover:border-emerald-500 hover:bg-emerald-950/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] focus:outline-none cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-600/50 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
              <Sprout className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/50">
                Ages 8–12
              </span>
              <span className="text-[10px] text-stone-400">Gentle & Simple</span>
            </div>
            <h3 className="text-lg font-black text-stone-100 mt-2 mb-1.5 font-serif-axiom group-hover:text-emerald-300 transition-colors">
              Young Explorer (Child)
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed flex-1">
              Explore the 3D Goodness Tree with 16 story quizzes. Features simple values like <span className="text-emerald-300 font-medium">Do Not Hurt</span>, <span className="text-emerald-300 font-medium">Fairness</span>, and a friendly AI guide speaking in gentle everyday words.
            </p>
            <div className="mt-5 pt-3 border-t border-stone-800/80 text-xs font-semibold text-emerald-400 flex items-center justify-between group-hover:translate-x-1 transition-transform">
              <span>Enter Simple Tree</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* 2. Adult Workflow */}
          <button
            id="btn-choose-adult"
            onClick={handleSelectAdult}
            className="group flex flex-col text-left p-6 rounded-2xl border-2 border-amber-900/40 bg-gradient-to-b from-stone-950/80 to-amber-950/20 hover:border-amber-500 hover:bg-amber-950/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.2)] focus:outline-none cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-950/80 border border-amber-600/50 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/50">
                Citizens & Thinkers
              </span>
              <span className="text-[10px] text-stone-400">Axiomatic Rigor</span>
            </div>
            <h3 className="text-lg font-black text-stone-100 mt-2 mb-1.5 font-serif-axiom group-hover:text-amber-300 transition-colors">
              Citizen & Thinker (Adult)
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed flex-1">
              Navigate to the <span className="text-amber-300 font-medium">Striation Resolver</span>. Calibrate your ideological caricature (Andhbhakt, Liberal Coward, Apolitical Ostrich) to audit media dissonance, national policy schemes, and the 34-axiom tree.
            </p>
            <div className="mt-5 pt-3 border-t border-stone-800/80 text-xs font-semibold text-amber-400 flex items-center justify-between group-hover:translate-x-1 transition-transform">
              <span>Enter Striation Resolver</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>

        {/* Footer Note */}
        <div className="px-6 py-3 bg-stone-950/80 border-t border-stone-800/60 flex items-center justify-between text-[11px] text-stone-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Zero cookies stored. In-memory session state only.</span>
          </div>
          <span className="text-stone-400">Switch views anytime via top menu</span>
        </div>
      </div>
    </div>
  );
};
