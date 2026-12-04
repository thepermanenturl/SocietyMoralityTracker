import React, { useState, useEffect } from 'react';
import { useMoralityStore } from './store/useMoralityStore';
import { Navbar } from './components/navigation/Navbar';
import { NationalSalienceStrip } from './components/navigation/NationalSalienceStrip';
import { OrganismEmpathyTicker } from './components/navigation/OrganismEmpathyTicker';
import { FloatingChatBubble } from './components/navigation/FloatingChatBubble';
import { TreeView } from './components/canvas/TreeView';
import { PrismView } from './components/canvas/PrismView';
import { TernaryCanvasView } from './components/canvas/TernaryCanvasView';
import { SchemeTrackerPage } from './components/schemes/SchemeTrackerPage';
import { MobileView } from './components/mobile/MobileView';
import { PhoneSimulatorWorkbench } from './components/mobile/PhoneSimulatorWorkbench';
import { NodeDetailDrawer } from './components/sidebars/NodeDetailDrawer';
import { NewsFeedDrawer } from './components/sidebars/NewsFeedDrawer';
import { NewsImpactSidebar } from './components/sidebars/NewsImpactSidebar';
import { ElectorateLegislatureDrawer } from './components/sidebars/ElectorateLegislatureDrawer';
import { HighlightRationaleCard } from './components/sidebars/HighlightRationaleCard';
import { AIChatbotModal } from './components/modals/AIChatbotModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { NewsSelectionModal } from './components/modals/NewsSelectionModal';
import { AudienceChoiceModal } from './components/modals/AudienceChoiceModal';
import { GuidedTour } from './components/onboarding/GuidedTour';
import { ENRICHED_MORALITY_NODES } from './data/moralityNodesData';

import { ReactFlowProvider } from '@xyflow/react';

const detectMobile = (): boolean => {
  if (typeof window === 'undefined') return false;

  const ua = (navigator && navigator.userAgent) || '';
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua);

  // Viewport & Screen Dimensions
  const isSmallScreen = window.innerWidth < 820;

  return isMobileUA || isSmallScreen;
};

export const App: React.FC = () => {
  const {
    activeParadigm,
    setActiveParadigm,
    isDarkMode,
    isPhoneSimulatorOpen,
    togglePhoneSimulator,
    chatMessages,
    forceDesktop
  } = useMoralityStore();
  const [isMobileDevice, setIsMobileDevice] = useState<boolean>(detectMobile);
  const isMobile = isMobileDevice && !forceDesktop;
  const [isExploreBannerDismissed, setIsExploreBannerDismissed] = useState<boolean>(false);
  const [isSalienceVisible, setIsSalienceVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('hide_national_salience_strip') !== 'true';
  });
  const [isEmpathyVisible, setIsEmpathyVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('hide_empathy_ticker') !== 'true';
  });

  const handleDismissSalience = () => {
    setIsSalienceVisible(false);
    localStorage.setItem('hide_national_salience_strip', 'true');
  };

  const handleDismissEmpathy = () => {
    setIsEmpathyVisible(false);
    localStorage.setItem('hide_empathy_ticker', 'true');
  };

  useEffect(() => {
    const handleStorageChange = () => {
      setIsSalienceVisible(localStorage.getItem('hide_national_salience_strip') !== 'true');
      setIsEmpathyVisible(localStorage.getItem('hide_empathy_ticker') !== 'true');
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('display_preferences_changed', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('display_preferences_changed', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileDevice(detectMobile());
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'SELECT_NODE' && event.data?.nodeId) {
        const nodeId = event.data.nodeId;
        const targetNode = ENRICHED_MORALITY_NODES.find(n => n.id.toLowerCase() === nodeId.toLowerCase()) || { 
          id: nodeId, 
          title: nodeId, 
          statement: '', 
          actionStatement: '' 
        };
        useMoralityStore.getState().setSelectedNode(targetNode as any);
        useMoralityStore.getState().setActiveDrawer('inspector');
      }
    };
    window.addEventListener('message', handleMessage);
    (window as any).useMoralityStore = useMoralityStore;
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950 text-white' : 'bg-[#e6e4dd] text-slate-900'} font-sans selection:bg-sky-500 selection:text-white transition-colors duration-300`}>


      {/* Top Navbar & Search (Desktop Only - Mobile has its own dedicated header) */}
      {!isMobile && <Navbar isSalienceVisible={isSalienceVisible} />}



      {/* Render Mobile View or Desktop Canvas */}
      {isMobile ? (
        <MobileView />
      ) : (
        <>
          {/* Floating Left AI Agent Chat Bubble Icon */}
          <FloatingChatBubble />

          {/* Progressive Disclosure Discovery Banner (Task 5.2) */}
          {activeParadigm === 'simple_tree' && !isExploreBannerDismissed && chatMessages.length >= 6 && (
            <div className={`absolute ${isSalienceVisible ? 'top-24' : 'top-20'} left-1/2 -translate-x-1/2 z-30 bg-stone-900/95 border border-amber-500/60 rounded-2xl shadow-2xl px-4 py-2.5 flex items-center gap-3 text-xs text-stone-200 backdrop-blur-md animate-fade-in`}>
              <span className="text-base">🌳</span>
              <span className="font-semibold">Ready to explore the full Morality Tree?</span>
              <button
                onClick={() => setActiveParadigm('tree')}
                className="px-3 py-1 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-extrabold rounded-lg shadow transition-all cursor-pointer"
              >
                Explore Full Tree
              </button>
              <button
                onClick={() => setIsExploreBannerDismissed(true)}
                className="text-stone-400 hover:text-stone-200 text-sm ml-1 cursor-pointer"
                title="Dismiss"
              >
                ×
              </button>
            </div>
          )}

          {/* Main Multi-Paradigm Canvas */}
          <main className={`relative w-full overflow-hidden transition-all duration-300 ${isSalienceVisible ? 'h-[calc(100vh-92px)] mt-[92px]' : 'h-[calc(100vh-64px)] mt-16'}`}>
            <ReactFlowProvider>
              {activeParadigm === 'simple_tree' && <iframe src="/view/simple_tree.html" className="w-full h-full border-0" />}
              {activeParadigm === 'dreamer' && <iframe src="/view/dreamer_view.html" className="w-full h-full border-0" />}
              {activeParadigm === 'morality_tracker_3d' && <iframe src="/view/morality_tracker_3d.html" className="w-full h-full border-0" />}
              {activeParadigm === 'tree' && <TreeView />}
              {activeParadigm === 'prism' && <PrismView />}
              {activeParadigm === 'ternary' && <TernaryCanvasView />}
              {activeParadigm === 'schemes' && <SchemeTrackerPage />}
            </ReactFlowProvider>
          </main>

          {/* Desktop-Only Overlay Drawers & Tours (Always accessible across all modes including Child View) */}
          <NodeDetailDrawer />
          <NewsFeedDrawer />
          <ElectorateLegislatureDrawer />
          <HighlightRationaleCard />
          <GuidedTour />

          {/* Fixed Layout Sidebars (Hidden in Simple Goodness Tree to preserve full 3D canvas width) */}
          {activeParadigm !== 'simple_tree' && (
            <>
              <NewsImpactSidebar />
            </>
          )}

          {/* Mobile Dimension Phone Simulator & Debugger Workbench */}
          <PhoneSimulatorWorkbench
            isOpen={isPhoneSimulatorOpen}
            onClose={() => togglePhoneSimulator(false)}
          />
        </>
      )}

      {/* Socrates AI Chatbot Modal (Desktop Floating Modal only) */}
      {!isMobile && <AIChatbotModal />}

      {/* Settings & Portable Context Modal */}
      <SettingsModal />

      {/* Front-Page News & Sentiment Selection (Striation Resolver) */}
      <NewsSelectionModal />

      {/* Fresh Session Workflow / Perspective Selector (Child vs Adult) */}
      <AudienceChoiceModal />
    </div>
  );
};

export default App;
