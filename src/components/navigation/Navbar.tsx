import React, { useState } from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { VizParadigm } from '../../types/morality';
import { Sparkles, Moon, Sun, Newspaper, Bot, Settings, Vote, HelpCircle, Building2, Smartphone, Compass, Sprout, ChevronDown, ChevronUp, Layers, Clock } from 'lucide-react';

interface NavbarProps {
  isSalienceVisible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isSalienceVisible = false }) => {
  const {
    activeParadigm,
    setActiveParadigm,
    audienceMode,
    setIsAudienceModalOpen,
    isDarkMode,
    toggleDarkMode,
    isPhoneSimulatorOpen,
    togglePhoneSimulator,
    searchQuery,
    setSearchQuery,
    activeDrawer,
    setActiveDrawer,
    toggleChat,
    toggleSettings,
    toggleEpochTimelineMinimized,
    resetAll,
    ideologyProfile,
    userPoliticalIdentity
  } = useMoralityStore();



  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toggleChat(true);
    }
  };

  const triggerGuidedTour = () => {
    if ((window as any).startGuidedTour) {
      (window as any).startGuidedTour();
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 h-16 transition-all duration-300 ${isDarkMode ? 'bg-stone-900/95 text-stone-100 border-amber-900/40' : 'bg-[#f0ece4]/95 text-stone-900 border-orange-900/25'} backdrop-blur-md border-b z-40 px-3 sm:px-6 flex items-center justify-between shadow-sm`}>
      {/* Brand Logo & Reset Button */}
      <div 
        onClick={resetAll}
        className="flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0"
        title="Click to Reset All Views & Selections"
      >
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-600 to-amber-800 flex items-center justify-center text-white font-extrabold text-base sm:text-lg shadow-md group-hover:scale-105 transition-transform border border-amber-500/50">
          ⚖️
        </div>
        <div>
          <h1 className="text-xs sm:text-base font-black tracking-tight bg-gradient-to-r from-amber-500 via-orange-400 to-amber-300 bg-clip-text text-transparent truncate max-w-[140px] sm:max-w-none font-serif-axiom">
            Society Morality Tracker
          </h1>
          <p className={`text-[9px] sm:text-[10px] ${isDarkMode ? 'text-stone-400' : 'text-stone-700'} font-semibold hidden sm:block`}>6 Moral Foundations & Ground Reality Engine</p>
        </div>
      </div>

      {/* Global AI Search Bar (Desktop) */}
      <form id="tour-search" onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-6 relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Ask AI or search moral axioms (e.g. healthcare, consent)..."
          className={`w-full ${isDarkMode ? 'bg-stone-950/80 border-amber-900/40 text-stone-200' : 'bg-[#faf8f5] border-amber-900/30 text-stone-900 font-semibold'} border rounded-full py-1.5 pl-4 pr-10 text-xs placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-all`}
        />
        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-500 hover:text-amber-500">
          <Sparkles className="w-4 h-4 text-amber-400" />
        </button>
      </form>

      {/* 4 Primary Navigation Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* 1. Perspective / Track Switcher */}
        <button
          id="btn-track-switcher"
          onClick={() => setIsAudienceModalOpen(true)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-sm cursor-pointer ${
            audienceMode === 'child'
              ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300 hover:bg-emerald-900/60 hover:border-emerald-400'
              : 'bg-amber-950/80 border-amber-500/60 text-amber-300 hover:bg-amber-900/60 hover:border-amber-400'
          }`}
          title="Current Perspective Track. Click to switch between Young Explorer (Child) and Citizen & Thinker (Adult)."
        >
          {audienceMode === 'child' ? (
            <>
              <Sprout className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="hidden sm:inline">🌱 Child View</span>
              <span className="text-[10px] text-emerald-300 font-semibold bg-emerald-900/60 px-1.5 py-0.5 rounded border border-emerald-700/50">Change</span>
            </>
          ) : (
            <>
              <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="hidden sm:inline">🏛️ Adult View</span>
              <span className="text-[10px] text-amber-300 font-semibold bg-amber-900/60 px-1.5 py-0.5 rounded border border-amber-700/50">Change</span>
            </>
          )}
        </button>

        {/* Rigidity Gauge (visible if user has selected a political caricature) */}
        {userPoliticalIdentity && (
          <div 
            className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono font-bold shadow-sm ${
              (ideologyProfile?.rigidityIndex ?? 85) > 65
                ? 'bg-rose-950/70 border-rose-800/60 text-rose-300'
                : (ideologyProfile?.rigidityIndex ?? 85) > 40
                ? 'bg-amber-950/70 border-amber-800/60 text-amber-300'
                : 'bg-emerald-950/70 border-emerald-800/60 text-emerald-300'
            }`}
            title={`Ideological Rigidity Index: ${ideologyProfile?.rigidityIndex ?? 85}%. Decreases as you converse with opposing viewpoints, engage in Socratic dialectics, and review convictions.`}
          >
            <span className="text-[11px]">🫧</span>
            <span className="text-[10px] uppercase tracking-wider text-stone-400">Rigidity:</span>
            <span>{ideologyProfile?.rigidityIndex ?? 85}%</span>
          </div>
        )}

        {/* 2. Paradigm Selector (3 Clustered Groups) */}
        <select
          id="tour-paradigm-selector"
          value={activeParadigm}
          onChange={(e) => setActiveParadigm(e.target.value as VizParadigm)}
          className={`hidden sm:block ${isDarkMode ? 'bg-stone-800 border-amber-900/40 text-stone-200' : 'bg-white border-amber-300 text-stone-800'} border text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none cursor-pointer`}
        >
          <optgroup label="🌿 Axiomatic Foundations" className="font-bold text-amber-400 bg-stone-900">
            <option value="simple_tree">🌱 Simple Goodness Tree</option>
            <option value="tree">🌳 Axiomatic Morality Tree (2D)</option>
            <option value="morality_tracker_3d">🌌 Axiomatic Morality Tree (3D)</option>
          </optgroup>
          <optgroup label="⚖️ Ground Reality & Policy" className="font-bold text-sky-400 bg-stone-900">
            <option value="prism">💎 Refractive Prism & Scheme Engine</option>
            <option value="schemes">📊 Scheme Audit Table</option>
            <option value="ternary">🔺 Trialectical Ternary Canvas</option>
          </optgroup>
          <optgroup label="💭 Societal Foresight" className="font-bold text-purple-400 bg-stone-900">
            <option value="dreamer">💭 Dreamer Simulation Engine</option>
          </optgroup>
        </select>

        {/* 4. Settings & Theme Controls */}
        <div className="flex items-center gap-1">
          <button
            id="tour-theme-toggle"
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg ${isDarkMode ? 'bg-stone-800 border-amber-900/40 text-stone-300' : 'bg-white border-amber-300 text-amber-900'} border hover:border-amber-500 transition-colors`}
            title={isDarkMode ? 'Switch to Sandalwood Parchment Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-700" />}
          </button>

          <button
            id="tour-settings"
            onClick={() => toggleSettings(true)}
            className={`p-2 rounded-lg ${isDarkMode ? 'bg-stone-800 border-amber-900/40 text-stone-300' : 'bg-white border-amber-300 text-stone-800'} border hover:text-amber-400 transition-colors`}
            title="Agent Connection Details & Portable Morality Context"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            id="tour-help"
            onClick={triggerGuidedTour}
            className={`hidden md:block p-2 rounded-lg ${isDarkMode ? 'bg-stone-800 border-amber-900/40 text-amber-300 hover:bg-stone-700' : 'bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200'} border transition-all`}
            title="Start Guided Tour & Feature Overview"
          >
            <HelpCircle className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>
    </header>
  );
};
