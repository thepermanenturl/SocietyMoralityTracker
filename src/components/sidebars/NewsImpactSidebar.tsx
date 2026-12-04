import React from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { X, ExternalLink, Play, AlertTriangle, Users, HeartCrack, Activity } from 'lucide-react';

import { getDetailedImpactProfile } from '../../data/humanImpactData';

export const NewsImpactSidebar: React.FC = () => {
  const { selectedNewsItem, setSelectedNewsItem, isDarkMode } = useMoralityStore();

  const rawImpact = selectedNewsItem?.human_impact_profile;
  const detailed = getDetailedImpactProfile(selectedNewsItem?.id || '', selectedNewsItem?.title || '');

  const impact = {
    ...detailed,
    ...rawImpact,
    value_of_human_life_assigned: rawImpact?.value_of_human_life_assigned || detailed?.value_of_human_life_assigned || '₹0 - ₹5 Lakhs (~$0-$6,000)',
    life_valuation_formula: rawImpact?.life_valuation_formula || detailed?.life_valuation_formula,
    life_valuation_why: rawImpact?.life_valuation_why || detailed?.life_valuation_why,
    demographic_hurt: (rawImpact?.demographic_hurt && !rawImpact.demographic_hurt.startsWith('A') && !rawImpact.demographic_hurt.startsWith('['))
      ? rawImpact.demographic_hurt 
      : (detailed?.demographic_hurt || rawImpact?.demographic_hurt || 'Marginalized Minorities & Local Communities'),
    demographic_benefited: detailed?.demographic_benefited || rawImpact?.demographic_benefited || 'Executive Administration & Commercial Beneficiaries',
    hurt_percentage: detailed?.hurt_percentage || rawImpact?.hurt_percentage || 35,
    benefited_percentage: detailed?.benefited_percentage || rawImpact?.benefited_percentage || 45,
    media_evidence: (rawImpact?.media_evidence && rawImpact.media_evidence.length > 0)
      ? rawImpact.media_evidence
      : (detailed?.media_evidence || [])
  };

  const cleanTitle = (selectedNewsItem?.title || '').replace(/^\[.*?\]\s*/, '').replace(/\s*[-|–—:].*$/, '').trim();

  const activeDrawer = useMoralityStore(s => s.activeDrawer);

  return (
    <div className={`fixed top-16 w-96 ${activeDrawer === 'news' ? 'right-[440px]' : 'right-0'} h-[calc(100vh-64px)] overflow-y-auto border-l shadow-2xl transition-transform duration-300 z-40 ${
      selectedNewsItem ? 'translate-x-0' : 'translate-x-full'
    } ${
      isDarkMode 
        ? 'bg-stone-950/95 border-stone-800 text-stone-200 backdrop-blur-xl' 
        : 'bg-[#f4f1ea]/95 border-[#d6d3c9] text-stone-900 backdrop-blur-xl'
    }`}>
      <div className="sticky top-0 z-10 flex flex-col p-4 border-b border-stone-800/60 bg-stone-950/95 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-amber-500" />
            <h2 className="font-serif-axiom font-bold text-stone-100">Human Cost Analysis</h2>
          </div>
          <button 
            onClick={() => setSelectedNewsItem(null)}
            className="p-1.5 rounded-md text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {impact?.value_of_human_life_assigned && (
          <div className="mt-2.5 flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-amber-950/50 border border-amber-800/50 text-[11px]">
            <span className="text-stone-400 font-medium">Assigned Valuation:</span>
            <span className="text-amber-300 font-bold">{impact.value_of_human_life_assigned}</span>
          </div>
        )}
      </div>

      <div className="p-5 space-y-6">
        {/* Story Title */}
        <div>
          <h3 className="text-sm font-black text-amber-400 mb-2 uppercase tracking-widest">{selectedNewsItem?.category || "General"}</h3>
          <p className="font-bold text-lg leading-snug">{selectedNewsItem?.title}</p>
          <p className="text-xs text-stone-400 mt-2 line-clamp-3">{selectedNewsItem?.summary}</p>
        </div>

        {/* Moral Cost & Human Life Valuation */}
        <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 shadow-inner space-y-3">
          <h4 className="flex items-center gap-2 text-xs font-black uppercase text-stone-400 tracking-wider">
            <HeartCrack className="w-4 h-4 text-red-400" />
            The True Moral Cost
          </h4>
          <p className="text-sm text-stone-300 italic">"{impact?.human_cost || 'Displacement and economic disenfranchisement of local populations.'}"</p>
          
          <div className="pt-3 border-t border-stone-800/80 space-y-2 text-xs">
            <div className="flex justify-between items-start gap-2">
              <span className="text-stone-400 text-[11px] font-medium">Value of Human Life Assigned:</span>
              <span className="text-amber-300 font-bold text-right text-[11px]">{impact?.value_of_human_life_assigned}</span>
            </div>

            {impact?.life_valuation_formula && (
              <div className="bg-stone-950/80 p-2.5 rounded-lg border border-stone-800/90 text-[11px] text-amber-200/90 leading-relaxed font-mono">
                <span className="text-stone-500 block text-[9px] uppercase tracking-wider mb-1 font-sans font-bold">Actuarial Metric / Calculation:</span>
                {impact.life_valuation_formula}
              </div>
            )}

            {impact?.life_valuation_why && (
              <div className="text-[11px] text-stone-400 leading-normal bg-stone-950/40 p-2 rounded border border-stone-800/50">
                <span className="text-stone-300 font-semibold">Why this valuation: </span>
                {impact.life_valuation_why}
              </div>
            )}
          </div>
        </div>

        {/* Demographic Impact */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-black uppercase text-stone-400 mb-3 tracking-wider">
            <Users className="w-4 h-4 text-cyan-400" />
            Demographic Impact
          </h4>
          
          <div className="space-y-4">
            {/* Hurt */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-red-400">Severely Hurt Demographics</span>
                <span className="font-bold text-red-400">{impact?.hurt_percentage}%</span>
              </div>
              <div className="w-full bg-stone-800 rounded-full h-1.5 mb-1.5 overflow-hidden">
                <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${impact?.hurt_percentage}%` }}></div>
              </div>
              <p className="text-xs text-stone-300 font-medium leading-relaxed">{impact?.demographic_hurt}</p>
            </div>

            {/* Benefited */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-emerald-400">Benefited Demographics</span>
                <span className="font-bold text-emerald-400">{impact?.benefited_percentage}%</span>
              </div>
              <div className="w-full bg-stone-800 rounded-full h-1.5 mb-1.5 overflow-hidden">
                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${impact?.benefited_percentage}%` }}></div>
              </div>
              <p className="text-xs text-stone-300 font-medium leading-relaxed">{impact?.demographic_benefited}</p>
            </div>
          </div>
        </div>

        {/* Ground Reality / Reels */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-black uppercase text-stone-400 mb-3 tracking-wider">
            <Play className="w-4 h-4 text-orange-400" />
            Ground Reality (Social Media)
          </h4>
          <div className="flex flex-col gap-3">
            {(impact?.media_evidence || []).length > 0 && (
              impact.media_evidence.map((media: any, idx: number) => (
                <a 
                  key={idx}
                  href={media.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 p-3 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 hover:bg-stone-800/80 transition-all group"
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${media.type === 'reel' ? 'bg-red-950/50 text-red-500' : 'bg-orange-950/50 text-orange-500'}`}>
                    {media.type === 'reel' ? <Play className="w-5 h-5 fill-current" /> : <ExternalLink className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-stone-200 line-clamp-2 group-hover:text-amber-400 transition-colors">{media.title}</p>
                    <p className="text-[10px] text-stone-500 mt-1 uppercase">{media.platform} • Proximity: {Math.round((media.proximity_score || 0.8) * 100)}%</p>
                  </div>
                </a>
              ))
            )}

            {/* Always Available Direct YouTube Ground Reel Search */}
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(cleanTitle + ' ground report shorts')}&sp=EgIYAQ%253D%253D`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3 rounded-xl bg-red-950/40 border border-red-800/60 hover:bg-red-900/40 hover:border-red-500 transition-all text-xs text-red-200 font-semibold group"
            >
              <div className="flex items-center gap-2.5">
                <Play className="w-4 h-4 text-red-400 fill-current group-hover:scale-110 transition-transform" />
                <span>Watch YouTube Ground Shorts for this Issue</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-red-400 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Action / Conflict Memory */}
        <div className="mt-8 p-4 rounded-xl bg-amber-950/20 border border-amber-900/40">
           <h4 className="flex items-center gap-2 text-xs font-black uppercase text-amber-500 mb-2 tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            Conflict Logged
          </h4>
          <p className="text-[11px] text-amber-200/70">
            This human impact profile and media footprint has been permanently written to Neo4j graph memory to preserve historical continuity of state vs citizen conflict.
          </p>
        </div>

      </div>
    </div>
  );
};
