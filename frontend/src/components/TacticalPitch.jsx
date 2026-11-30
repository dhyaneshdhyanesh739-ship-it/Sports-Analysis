import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Eye, Compass, Layers } from 'lucide-react';

export default function TacticalPitch({ sport = 'Kho-Kho', activeTrackedPlayers = [] }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showTrails, setShowTrails] = useState(true);
  const [showZones, setShowZones] = useState(true);

  return (
    <div className="bg-navy-900/80 border border-slate-800 rounded-xl p-4 space-y-3">
      {/* Pitch Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-cyan-500/10 text-cyan-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-white uppercase tracking-wider">{sport} 2D Tactical Court</span>
            <span className="text-[10px] text-slate-400 block">Perspective Homography Calibrated Board</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setShowZones(!showZones)}
            className={`px-2.5 py-1 rounded border text-[11px] font-medium transition-colors ${
              showZones ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            Zones
          </button>
          <button
            onClick={() => setShowTrails(!showTrails)}
            className={`px-2.5 py-1 rounded border text-[11px] font-medium transition-colors ${
              showTrails ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            Trails
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>
        </div>
      </div>

      {/* SVG Interactive Court Board */}
      <div className="w-full aspect-[16/9] max-h-[380px] bg-slate-950 rounded-lg border border-slate-800 relative overflow-hidden flex items-center justify-center p-2 shadow-inner">
        {sport === 'Kho-Kho' && (
          <svg viewBox="0 0 800 480" className="w-full h-full select-none">
            {/* Court Outer Boundary (27m x 16m) */}
            <rect x="60" y="40" width="680" height="400" rx="4" fill="#0d1b2a" stroke="#0ea5e9" strokeWidth="2.5" opacity="0.9" />

            {/* Free Zones (1.5m behind each pole) */}
            <rect x="60" y="40" width="65" height="400" fill="#0369a1" opacity="0.15" />
            <rect x="675" y="40" width="65" height="400" fill="#0369a1" opacity="0.15" />
            <line x1="125" y1="40" x2="125" y2="440" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="675" y1="40" x2="675" y2="440" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Central Lane (Length: 24m, Width: 30cm) */}
            <line x1="125" y1="240" x2="675" y2="240" stroke="#38bdf8" strokeWidth="2.5" />

            {/* 8 Cross-Lanes & 8 Sitting Boxes */}
            {[180, 245, 310, 375, 425, 490, 555, 620].map((xPos, idx) => (
              <g key={idx}>
                {/* Cross-lane line */}
                <line x1={xPos} y1="40" x2={xPos} y2="440" stroke="#0284c7" strokeWidth="1.5" opacity="0.6" />
                {/* Sitting Chaser Box (35cm x 30cm) */}
                <rect x={xPos - 14} y="226" width="28" height="28" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" rx="2" />
                {/* Sitting Chaser Marker */}
                <circle cx={xPos} cy="240" r="8" fill="#f59e0b" opacity="0.85" />
                <text x={xPos} y="243" fontSize="8" fill="#0f172a" textAnchor="middle" fontWeight="bold">
                  {idx + 1}
                </text>
              </g>
            ))}

            {/* Poles at (125, 240) and (675, 240) */}
            <circle cx="125" cy="240" r="8" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
            <circle cx="675" cy="240" r="8" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
            <text x="125" y="222" fontSize="9" fill="#f43f5e" textAnchor="middle" fontWeight="bold">Pole 1</text>
            <text x="675" y="222" fontSize="9" fill="#f43f5e" textAnchor="middle" fontWeight="bold">Pole 2</text>

            {/* Active Chaser (Dynamic Position) */}
            {showTrails && (
              <path d="M 280 180 Q 320 140 375 190 T 430 160" fill="none" stroke="#06b6d4" strokeWidth="2" strokeDasharray="3 3" opacity="0.7" />
            )}
            <g className={isPlaying ? "animate-pulse" : ""}>
              <circle cx="430" cy="160" r="11" fill="#06b6d4" stroke="#ffffff" strokeWidth="2" />
              <text x="430" y="164" fontSize="10" fill="#020617" textAnchor="middle" fontWeight="bold">C1</text>
              <text x="430" y="142" fontSize="9" fill="#38bdf8" textAnchor="middle" fontWeight="semibold">Active Chaser #7</text>
            </g>

            {/* 3 Active Defenders */}
            <g>
              <circle cx="460" cy="120" r="10" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
              <text x="460" y="124" fontSize="9" fill="#020617" textAnchor="middle" fontWeight="bold">D1</text>
              <text x="460" y="104" fontSize="8" fill="#34d399" textAnchor="middle">Defender #4</text>
            </g>
            <g>
              <circle cx="330" cy="320" r="10" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
              <text x="330" y="324" fontSize="9" fill="#020617" textAnchor="middle" fontWeight="bold">D2</text>
            </g>
            <g>
              <circle cx="580" cy="340" r="10" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
              <text x="580" y="344" fontSize="9" fill="#020617" textAnchor="middle" fontWeight="bold">D3</text>
            </g>
          </svg>
        )}

        {sport === 'Football' && (
          <svg viewBox="0 0 800 480" className="w-full h-full select-none">
            {/* Pitch boundary */}
            <rect x="50" y="40" width="700" height="400" rx="4" fill="#064e3b" stroke="#34d399" strokeWidth="2" opacity="0.9" />
            {/* Halfway line & Center Circle */}
            <line x1="400" y1="40" x2="400" y2="440" stroke="#34d399" strokeWidth="1.5" />
            <circle cx="400" cy="240" r="60" fill="none" stroke="#34d399" strokeWidth="1.5" />
            <circle cx="400" cy="240" r="3" fill="#34d399" />
            {/* Left Penalty Area */}
            <rect x="50" y="130" width="120" height="220" fill="none" stroke="#34d399" strokeWidth="1.5" />
            <rect x="50" y="175" width="45" height="130" fill="none" stroke="#34d399" strokeWidth="1.5" />
            {/* Right Penalty Area */}
            <rect x="630" y="130" width="120" height="220" fill="none" stroke="#34d399" strokeWidth="1.5" />
            <rect x="705" y="175" width="45" height="130" fill="none" stroke="#34d399" strokeWidth="1.5" />
            {/* Sample Player Dots (4-3-3 vs 4-4-2) */}
            <circle cx="320" cy="240" r="8" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            <circle cx="250" cy="140" r="8" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            <circle cx="250" cy="340" r="8" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            <circle cx="480" cy="220" r="8" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="560" cy="180" r="8" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
          </svg>
        )}

        {sport === 'Basketball' && (
          <svg viewBox="0 0 800 480" className="w-full h-full select-none">
            {/* Basketball court */}
            <rect x="60" y="50" width="680" height="380" rx="4" fill="#78350f" stroke="#fbbf24" strokeWidth="2" opacity="0.9" />
            <line x1="400" y1="50" x2="400" y2="430" stroke="#fbbf24" strokeWidth="1.5" />
            <circle cx="400" cy="240" r="45" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
            {/* Keys / Paint Area */}
            <rect x="60" y="170" width="130" height="140" fill="#92400e" stroke="#fbbf24" strokeWidth="1.5" />
            <rect x="610" y="170" width="130" height="140" fill="#92400e" stroke="#fbbf24" strokeWidth="1.5" />
            {/* 3-Point Arcs */}
            <path d="M 60 90 L 160 90 A 150 150 0 0 1 160 390 L 60 390" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
            <path d="M 740 90 L 640 90 A 150 150 0 0 0 640 390 L 740 390" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
            {/* Player dots */}
            <circle cx="210" cy="240" r="8" fill="#06b6d4" stroke="#fff" strokeWidth="1.5" />
            <circle cx="180" cy="180" r="8" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
          </svg>
        )}

        {sport === 'Volleyball' && (
          <svg viewBox="0 0 800 480" className="w-full h-full select-none">
            <rect x="80" y="60" width="640" height="360" rx="4" fill="#1e1b4b" stroke="#a855f7" strokeWidth="2" opacity="0.9" />
            {/* Center Net Line */}
            <line x1="400" y1="60" x2="400" y2="420" stroke="#e0e7ff" strokeWidth="3" />
            {/* Attack Lines (3m from net) */}
            <line x1="290" y1="60" x2="290" y2="420" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="5 5" />
            <line x1="510" y1="60" x2="510" y2="420" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="5 5" />
            {/* Team rotations */}
            <circle cx="340" cy="150" r="8" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            <circle cx="340" cy="330" r="8" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            <circle cx="460" cy="150" r="8" fill="#ec4899" stroke="#fff" strokeWidth="1.5" />
            <circle cx="460" cy="330" r="8" fill="#ec4899" stroke="#fff" strokeWidth="1.5" />
          </svg>
        )}

        {sport === 'Cricket' && (
          <svg viewBox="0 0 800 480" className="w-full h-full select-none">
            {/* Cricket Ground Oval */}
            <ellipse cx="400" cy="240" rx="340" ry="190" fill="#064e3b" stroke="#10b981" strokeWidth="2" opacity="0.9" />
            {/* 30-Yard Circle */}
            <ellipse cx="400" cy="240" rx="200" ry="110" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 4" />
            {/* 22-Yard Pitch Strip */}
            <rect x="365" y="195" width="70" height="90" fill="#d97706" stroke="#fbbf24" strokeWidth="1.5" />
            {/* Bowler, Batsman, Fielders */}
            <circle cx="400" cy="210" r="6" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            <circle cx="400" cy="270" r="6" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="280" cy="200" r="6" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            <circle cx="520" cy="280" r="6" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
            <circle cx="620" cy="160" r="6" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
          </svg>
        )}
      </div>

      {/* Legend & Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            Chaser / Offense
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            Defender
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            Sitting Box
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            Poles / Goalposts
          </span>
        </div>

        <span className="font-mono text-cyan-300">
          Scale: {sport === 'Kho-Kho' ? '27m x 16m' : sport === 'Football' ? '105m x 68m' : 'Standard'}
        </span>
      </div>
    </div>
  );
}
