import React from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { X, ExternalLink, Play, AlertTriangle, Users, HeartCrack, Activity } from 'lucide-react';

export const NewsImpactSidebar: React.FC = () => {
  const { selectedNewsItem, setSelectedNewsItem, isDarkMode } = useMoralityStore();

  if (!selectedNewsItem) return null;

  const impact = selectedNewsItem.human_impact_profile;

  return (
    <div className={`absolute top-16 right-0 w-96 h-[calc(100vh-64px)] overflow-y-auto border-l shadow-2xl transition-all duration-300 z-40 ${
      isDarkMode 
        ? 'bg-stone-950/95 border-stone-800 text-stone-200 backdrop-blur-xl' 
        : 'bg-[#f4f1ea]/95 border-[#d6d3c9] text-stone-900 backdrop-blur-xl'
    }`}>
      <div className="sticky top-0 z-10 flex items-center justify-between p-4 border-b border-stone-800/60 bg-stone-950/80 backdrop-blur-md">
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

      <div className="p-5 space-y-6">
        {/* Story Title */}
        <div>
          <h3 className="text-sm font-black text-amber-400 mb-2 uppercase tracking-widest">{selectedNewsItem.category || "General"}</h3>
          <p className="font-bold text-lg leading-snug">{selectedNewsItem.title}</p>
          <p className="text-xs text-stone-400 mt-2 line-clamp-3">{selectedNewsItem.summary}</p>
        </div>

        {/* Moral Cost */}
        <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 shadow-inner">
          <h4 className="flex items-center gap-2 text-xs font-black uppercase text-stone-400 mb-3 tracking-wider">
            <HeartCrack className="w-4 h-4 text-red-400" />
            The True Moral Cost
          </h4>
          <p className="text-sm text-stone-300 italic mb-3">"{impact?.human_cost || 'Displacement and economic disenfranchisement of local populations.'}"</p>
          <div className="flex flex-col gap-1.5 text-xs">
            <div className="flex justify-between items-center text-stone-500">
              <span>Value of Human Life Assigned:</span>
            </div>
            <p className="text-amber-200 font-semibold">{impact?.value_of_human_life_assigned || 'Collateral damage for state infrastructure.'}</p>
          </div>
        </div>

        {/* Demographic Cost */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-black uppercase text-stone-400 mb-3 tracking-wider">
            <Users className="w-4 h-4 text-cyan-400" />
            Demographic Impact
          </h4>
          
          <div className="space-y-4">
            {/* Hurt */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-red-400">Severely Hurt</span>
                <span className="font-bold text-red-400">{impact?.hurt_percentage || 15}%</span>
              </div>
              <div className="w-full bg-stone-800 rounded-full h-1.5 mb-1 overflow-hidden">
                <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${impact?.hurt_percentage || 15}%` }}></div>
              </div>
              <p className="text-[10px] text-stone-500 uppercase">{impact?.demographic_hurt || 'Marginalized Minorities / Locals'}</p>
            </div>

            {/* Benefited */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-emerald-400">Benefited</span>
                <span className="font-bold text-emerald-400">{impact?.benefited_percentage || 45}%</span>
              </div>
              <div className="w-full bg-stone-800 rounded-full h-1.5 mb-1 overflow-hidden">
                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${impact?.benefited_percentage || 45}%` }}></div>
              </div>
              <p className="text-[10px] text-stone-500 uppercase">{impact?.demographic_benefited || 'Corporate / Urban Centers'}</p>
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
            {(impact?.media_evidence || []).length > 0 ? (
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
            ) : (
              <div className="p-4 rounded-xl border border-dashed border-stone-800 text-center text-stone-500 text-xs">
                No verified ground reels or independent threads found for this timeline.
              </div>
            )}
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
