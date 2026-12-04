import React, { useState, useRef, useCallback, useMemo, useEffect } from 'react';
import { useMoralityStore } from '../../store/useMoralityStore';
import { TernaryPosition, TERNARY_VERTICES, VertexKey } from '../../types/ternary';
import { INDIAN_DEMOGRAPHIC_COHORTS, DemographicCohort } from '../../data/demographicCohorts';
import { TriadicDialoguePanel } from '../dialogue/TriadicDialoguePanel';
import { 
  Sparkles, 
  RotateCcw, 
  Compass, 
  ShieldCheck, 
  Users, 
  Layers, 
  Info, 
  ArrowRight,
  TrendingUp,
  Activity
} from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../../config';

// Equilateral Triangle Coordinates in SVG ViewBox (0 0 600 520)
const V_A = { x: 300, y: 45 };   // Top: State Capacity / Order
const V_B = { x: 65, y: 455 };   // Bottom-Left: Civil Liberty
const V_C = { x: 535, y: 455 };  // Bottom-Right: Living Commons

const TRIANGLE_AREA = 96350; // Exact geometric area of ABC

const cartesianToBarycentric = (x: number, y: number): TernaryPosition => {
  // Clamp y between apex (45) and base (455)
  const clampedY = Math.max(45, Math.min(455, y));
  const alpha = (455 - clampedY) / 410; // weight of apex A (State Capacity)

  if (alpha >= 0.999) {
    return { state: 1, liberty: 0, commons: 0 };
  }

  // Calculate triangle width at height clampedY
  const leftX = 300 - 235 * ((clampedY - 45) / 410);
  const rightX = 300 + 235 * ((clampedY - 45) / 410);
  const width = rightX - leftX;

  if (width <= 0) {
    return { state: 1, liberty: 0, commons: 0 };
  }

  // Clamp x between left edge and right edge at this height
  const clampedX = Math.max(leftX, Math.min(rightX, x));
  const gammaProp = (clampedX - leftX) / width; // proportion towards vertex C (Commons)
  const remaining = 1 - alpha;
  const commons = remaining * gammaProp;
  const liberty = remaining - commons;

  return { state: alpha, liberty, commons };
};

const barycentricToCartesian = (pos: TernaryPosition) => {
  const x = pos.state * V_A.x + pos.liberty * V_B.x + pos.commons * V_C.x;
  const y = pos.state * V_A.y + pos.liberty * V_B.y + pos.commons * V_C.y;
  return { x, y };
};

const PRESET_TOPICS = [
  'PM-KISAN DBT & Farmer Income',
  'Uniform Civil Code & Pluralist Personal Laws',
  'Digital Personal Data Protection Act & Surveillance',
  'Forest Rights Act & Commercial Mining Clearances',
  'Aadhaar Welfare Mandatory Verification'
];

export const TernaryCanvasView: React.FC = () => {
  const { 
    isDarkMode, 
    activeCohortLens, 
    setActiveCohortLens,
    setActiveParadigm,
    toggleChat,
    setChatInputPrompt,
    updateRigidityIndex
  } = useMoralityStore();

  const [topicQuery, setTopicQuery] = useState<string>('PM-KISAN DBT & Farmer Income');
  const [barycentricPos, setBarycentricPos] = useState<TernaryPosition>({
    state: 0.333,
    liberty: 0.333,
    commons: 0.334
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [activeHoverVertex, setActiveHoverVertex] = useState<VertexKey | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const currentCartesian = useMemo(() => {
    return barycentricToCartesian(barycentricPos);
  }, [barycentricPos]);

  // Handle pointer drag on the Puck
  const handlePointerDown = (e: React.PointerEvent<SVGGElement>) => {
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    e.stopPropagation();
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGGElement>) => {
    if (!isDragging) return;
    updatePositionFromPointer(e as any);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGGElement>) => {
    (e.currentTarget as Element).releasePointerCapture(e.pointerId);
    setIsDragging(false);
  };

  const updatePositionFromPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    // Scale to SVG viewBox (600 x 520)
    const scaleX = 600 / rect.width;
    const scaleY = 520 / rect.height;

    const svgX = clientX * scaleX;
    const svgY = clientY * scaleY;

    const newBary = cartesianToBarycentric(svgX, svgY);
    setBarycentricPos(newBary);
  };

  const handlePresetSelect = (preset: string) => {
    setTopicQuery(preset);
  };

  const handleResetEquilibrium = () => {
    setBarycentricPos({ state: 0.333, liberty: 0.333, commons: 0.334 });
    updateRigidityIndex(-1);
  };

  // Calculate cohort alignment scores in real-time
  const cohortScores = useMemo(() => {
    return INDIAN_DEMOGRAPHIC_COHORTS.map((cohort) => {
      const primaryWeight = cohort.vertexTendency === 'state' 
        ? barycentricPos.state 
        : cohort.vertexTendency === 'liberty' 
        ? barycentricPos.liberty 
        : barycentricPos.commons;

      // Balance bonus prevents extreme alienation
      const maxVal = Math.max(barycentricPos.state, barycentricPos.liberty, barycentricPos.commons);
      const balanceBonus = (1 - maxVal) * 0.3;
      const rawScore = Math.min(100, Math.max(10, Math.round((primaryWeight * 0.75 + balanceBonus) * 100)));

      return {
        ...cohort,
        satisfaction: rawScore
      };
    });
  }, [barycentricPos]);

  return (
    <div className={`relative w-full h-full flex flex-col justify-between overflow-hidden select-none ${
      isDarkMode ? 'bg-stone-950 text-stone-100' : 'bg-[#faf8f5] text-stone-900'
    }`}>
      {/* Top Header & Topic Bar */}
      <div className={`px-4 py-3 border-b backdrop-blur-md z-20 flex flex-wrap items-center justify-between gap-3 ${
        isDarkMode ? 'bg-stone-900/90 border-amber-900/40' : 'bg-[#f0ece4]/90 border-orange-900/20'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-600 to-purple-600 flex items-center justify-center text-white text-base shadow-md font-bold">
            🔺
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-black font-serif-axiom tracking-tight bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Equilibrium Balance Canvas
              </h2>
              <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 bg-purple-950/80 border border-purple-800/60 px-2 py-0.5 rounded-full font-bold">
                Living Commons Balance
              </span>
            </div>
            <p className="text-[11px] text-stone-400 hidden sm:block">
              Drag or tap the Conscience Puck to balance State Capacity, Civil Liberty, and Living Commons.
            </p>
          </div>
        </div>

        {/* Preset Selector & Equilibrium Reset */}
        <div className="flex items-center gap-2">
          <select
            value={topicQuery}
            onChange={(e) => handlePresetSelect(e.target.value)}
            className={`text-xs font-semibold rounded-lg px-2.5 py-1.5 border focus:outline-none cursor-pointer ${
              isDarkMode ? 'bg-stone-800 border-amber-900/40 text-stone-200' : 'bg-white border-amber-300 text-stone-800'
            }`}
          >
            {PRESET_TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleResetEquilibrium}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 transition-all shadow active:scale-95"
            title="Reset Puck to Centered Golden Mean (33% / 33% / 34%)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Center Mean</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Grid (Triangle SVG on Left, Demographic Real-time Impact on Right) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden relative">
        {/* Left Column: Interactive Ternary Triangle (8 Cols) */}
        <div className="lg:col-span-8 flex items-center justify-center p-2 sm:p-4 relative">
          <svg
            ref={svgRef}
            viewBox="0 0 600 520"
            className="w-full max-w-[560px] max-h-[460px] touch-none cursor-crosshair drop-shadow-2xl"
          >
            <defs>
              <linearGradient id="gradientOrder" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="gradientLiberty" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="gradientCommons" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
              </linearGradient>
              <filter id="puckGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#f59e0b" floodOpacity="0.6" />
              </filter>
            </defs>

            {/* Triangle Background Mesh */}
            <polygon
              points={`${V_A.x},${V_A.y} ${V_B.x},${V_B.y} ${V_C.x},${V_C.y}`}
              fill={isDarkMode ? '#1c1917' : '#f5f5f4'}
              stroke={isDarkMode ? '#44403c' : '#d6d3d1'}
              strokeWidth="2"
            />

            {/* Barycentric Shading Zones */}
            <polygon
              points={`${V_A.x},${V_A.y} ${V_B.x},${V_B.y} 300,318`}
              fill="rgba(245, 158, 11, 0.08)"
            />
            <polygon
              points={`${V_B.x},${V_B.y} ${V_C.x},${V_C.y} 300,318`}
              fill="rgba(14, 165, 233, 0.08)"
            />
            <polygon
              points={`${V_C.x},${V_C.y} ${V_A.x},${V_A.y} 300,318`}
              fill="rgba(16, 185, 129, 0.08)"
            />

            {/* Median Guide Lines */}
            <line x1={V_A.x} y1={V_A.y} x2={300} y2={455} stroke={isDarkMode ? '#292524' : '#e7e5e4'} strokeDasharray="4 4" strokeWidth="1.5" />
            <line x1={V_B.x} y1={V_B.y} x2={417.5} y2={250} stroke={isDarkMode ? '#292524' : '#e7e5e4'} strokeDasharray="4 4" strokeWidth="1.5" />
            <line x1={V_C.x} y1={V_C.y} x2={182.5} y2={250} stroke={isDarkMode ? '#292524' : '#e7e5e4'} strokeDasharray="4 4" strokeWidth="1.5" />

            {/* Equilateral Triangle Border */}
            <polygon
              points={`${V_A.x},${V_A.y} ${V_B.x},${V_B.y} ${V_C.x},${V_C.y}`}
              fill="none"
              stroke="#e11d48"
              strokeWidth="2.5"
              strokeOpacity="0.4"
            />

            {/* Barycentric Force Vector from Center */}
            <line
              x1="300"
              y1="318"
              x2={currentCartesian.x}
              y2={currentCartesian.y}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="2 2"
              opacity="0.8"
            />

            {/* Vertex Anchor A: State Capacity / Order (Top) */}
            <g transform={`translate(${V_A.x}, ${V_A.y})`} className="cursor-pointer" onClick={() => setBarycentricPos({ state: 0.8, liberty: 0.1, commons: 0.1 })}>
              <circle r="22" fill="#78350f" stroke="#f59e0b" strokeWidth="2.5" />
              <text y="5" textAnchor="middle" fontSize="16">🏛️</text>
              <text y="-28" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
                State Capacity ({Math.round(barycentricPos.state * 100)}%)
              </text>
              <text y="-14" textAnchor="middle" fill="#a8a29e" fontSize="9" fontFamily="monospace">
                Sovereign Order &amp; Compliance
              </text>
            </g>

            {/* Vertex Anchor B: Civil Liberty (Bottom-Left) */}
            <g transform={`translate(${V_B.x}, ${V_B.y})`} className="cursor-pointer" onClick={() => setBarycentricPos({ state: 0.1, liberty: 0.8, commons: 0.1 })}>
              <circle r="22" fill="#0c4a6e" stroke="#0ea5e9" strokeWidth="2.5" />
              <text y="5" textAnchor="middle" fontSize="16">🗽</text>
              <text y="38" textAnchor="middle" fill="#0ea5e9" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
                Civil Liberty ({Math.round(barycentricPos.liberty * 100)}%)
              </text>
              <text y="50" textAnchor="middle" fill="#a8a29e" fontSize="9" fontFamily="monospace">
                Autonomy &amp; Voluntary Choice
              </text>
            </g>

            {/* Vertex Anchor C: Living Commons (Bottom-Right) */}
            <g transform={`translate(${V_C.x}, ${V_C.y})`} className="cursor-pointer" onClick={() => setBarycentricPos({ state: 0.1, liberty: 0.1, commons: 0.8 })}>
              <circle r="22" fill="#064e3b" stroke="#10b981" strokeWidth="2.5" />
              <text y="5" textAnchor="middle" fontSize="16">🌍</text>
              <text y="38" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
                Living Commons ({Math.round(barycentricPos.commons * 100)}%)
              </text>
              <text y="50" textAnchor="middle" fill="#a8a29e" fontSize="9" fontFamily="monospace">
                Ecological &amp; Informal Substrate
              </text>
            </g>

            {/* Dynamic Draggable Conscience Puck */}
            <g 
              transform={`translate(${currentCartesian.x}, ${currentCartesian.y})`} 
              filter="url(#puckGlow)"
              className={`cursor-grab active:cursor-grabbing select-none ${isDragging ? '' : 'transition-transform duration-75'}`}
              style={{ touchAction: 'none' }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              {/* Invisible large hit target (radius 36px) to make grabbing easy on all screens */}
              <circle r="36" fill="transparent" />
              {/* Outer pulsing ring */}
              <circle 
                r={isDragging ? 26 : 22} 
                fill="none" 
                stroke="#f59e0b" 
                strokeWidth={isDragging ? 3 : 2} 
                strokeDasharray={isDragging ? 'none' : '4 2'}
                className={isDragging ? 'animate-pulse' : ''}
                opacity={isDragging ? 1 : 0.6}
              />
              {/* Solid inner puck */}
              <circle 
                r={isDragging ? 20 : 18} 
                fill="#f59e0b" 
                stroke="#ffffff" 
                strokeWidth="3" 
                className="drop-shadow-lg transition-all"
              />
              <circle r="6" fill="#1c1917" />
              {/* Label */}
              <text 
                y="-28" 
                textAnchor="middle" 
                fill="#f59e0b" 
                fontSize="11" 
                fontWeight="900" 
                fontFamily="monospace"
                className="drop-shadow-md select-none"
              >
                ⚖️ PUCK ({Math.round(barycentricPos.state * 100)}/{Math.round(barycentricPos.liberty * 100)}/{Math.round(barycentricPos.commons * 100)})
              </text>
            </g>
          </svg>

          {/* 4 Quick Equilibrium Presets (Cognitive Shortcuts) */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2 pb-1">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mr-1">Presets:</span>
            <button
              type="button"
              onClick={() => setBarycentricPos({ state: 0.333, liberty: 0.333, commons: 0.334 })}
              className="px-2.5 py-1 rounded-lg text-[10.5px] font-bold bg-amber-950/70 border border-amber-600/60 text-amber-300 hover:bg-amber-900 transition-colors cursor-pointer"
            >
              ⚖️ Centered (33/33/34)
            </button>
            <button
              type="button"
              onClick={() => setBarycentricPos({ state: 0.70, liberty: 0.15, commons: 0.15 })}
              className="px-2.5 py-1 rounded-lg text-[10.5px] font-bold bg-amber-950/50 border border-amber-800/60 text-amber-200 hover:bg-amber-900 transition-colors cursor-pointer"
            >
              🏛️ State Order (70/15/15)
            </button>
            <button
              type="button"
              onClick={() => setBarycentricPos({ state: 0.15, liberty: 0.70, commons: 0.15 })}
              className="px-2.5 py-1 rounded-lg text-[10.5px] font-bold bg-sky-950/50 border border-sky-800/60 text-sky-200 hover:bg-sky-900 transition-colors cursor-pointer"
            >
              🗽 Civil Liberty (15/70/15)
            </button>
            <button
              type="button"
              onClick={() => setBarycentricPos({ state: 0.15, liberty: 0.15, commons: 0.70 })}
              className="px-2.5 py-1 rounded-lg text-[10.5px] font-bold bg-emerald-950/50 border border-emerald-800/60 text-emerald-200 hover:bg-emerald-900 transition-colors cursor-pointer"
            >
              🌍 Commons (15/15/70)
            </button>
          </div>

          {/* Quick Barycentric Floating Card */}
          <div className="absolute top-4 left-4 bg-stone-900/90 border border-stone-800 p-2.5 rounded-xl shadow-lg backdrop-blur-md hidden sm:block">
            <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold mb-1">
              Barycentric Equilibrium
            </div>
            <div className="space-y-1 text-xs font-mono">
              <div className="flex items-center justify-between gap-3 text-amber-400">
                <span>α (State):</span>
                <span className="font-bold">{barycentricPos.state.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between gap-3 text-sky-400">
                <span>β (Liberty):</span>
                <span className="font-bold">{barycentricPos.liberty.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between gap-3 text-emerald-400">
                <span>γ (Commons):</span>
                <span className="font-bold">{barycentricPos.commons.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Real-Time Demographic Impact (4 Cols) */}
        <div className={`lg:col-span-4 p-3 sm:p-4 border-l overflow-y-auto space-y-3 ${
          isDarkMode ? 'border-amber-900/30 bg-stone-900/40' : 'border-amber-900/15 bg-white/60'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
              <Users className="w-3.5 h-3.5" />
              <span>Demographic Cohort Impact</span>
            </div>
            <span className="text-[10px] text-stone-400 font-mono">7 Segments</span>
          </div>
          <p className="text-[11px] text-stone-400 leading-tight">
            Real-time sociological satisfaction recalculated as the Conscience Puck moves across the three vertices.
          </p>

          <div className="space-y-2 pt-1">
            {cohortScores.map((cohort) => {
              const isSelected = activeCohortLens === cohort.id;
              const isHighSatisfaction = cohort.satisfaction > 80;
              const barColor = cohort.satisfaction > 70 
                ? 'bg-emerald-500' 
                : cohort.satisfaction > 40 
                ? 'bg-amber-500' 
                : 'bg-rose-500';

              return (
                <div
                  key={cohort.id}
                  onClick={() => setActiveCohortLens(isSelected ? null : cohort.id)}
                  style={{ opacity: isSelected ? 1 : Math.max(0.3, cohort.satisfaction / 100) }}
                  className={`p-2.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isSelected 
                      ? 'bg-amber-950/60 border-amber-500 shadow-md scale-[1.01] ring-1 ring-amber-400/60' 
                      : isHighSatisfaction
                      ? isDarkMode
                        ? 'bg-stone-900/90 border-emerald-500/50 ring-1 ring-emerald-500/30 shadow-sm'
                        : 'bg-white border-emerald-400/80 ring-1 ring-emerald-400/40 shadow-sm'
                      : isDarkMode 
                      ? 'bg-stone-900/80 border-stone-800 hover:border-stone-700' 
                      : 'bg-white border-stone-200 hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm">{cohort.icon}</span>
                      <span className="text-xs font-bold text-stone-200">{cohort.shortName}</span>
                      <span className="text-[10px] font-mono text-stone-500">({cohort.populationSharePct}%)</span>
                    </div>
                    <span className={`text-xs font-mono font-black ${
                      cohort.satisfaction > 70 ? 'text-emerald-400' : cohort.satisfaction > 40 ? 'text-amber-400' : 'text-rose-400'
                    }`}>
                      {cohort.satisfaction}%
                    </span>
                  </div>

                  {/* Visual Impact Progress Bar */}
                  <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden mb-1">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{ width: `${cohort.satisfaction}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-stone-400">
                    <span className="truncate max-w-[170px]">{cohort.corePriorities[0]}</span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-stone-500">
                      Bias: {cohort.vertexTendency}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Docked Triadic Dialogue Panel at Bottom */}
      <TriadicDialoguePanel
        topicQuery={topicQuery}
        barycentricPosition={barycentricPos}
        onOpenFullChat={() => {}}
      />
    </div>
  );
};

export default TernaryCanvasView;
