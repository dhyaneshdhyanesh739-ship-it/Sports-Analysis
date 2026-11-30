import React, { useState } from 'react';
import { Layers, Shield, ArrowRight, Activity, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import TacticalPitch from '../components/TacticalPitch';

const sportsProfiles = [
  {
    name: 'Kho-Kho',
    status: 'Primary Initial Sport',
    dimensions: '27m x 16m Court',
    features: ['Chaser & Defender Trajectories', 'Chase Turn Duration', 'Sitting Box Detection', 'Touch-Out Suggestions'],
    badgeColor: 'border-cyan-500/40 text-cyan-400 bg-cyan-500/10'
  },
  {
    name: 'Football',
    status: 'Primary Initial Sport',
    dimensions: '105m x 68m Pitch',
    features: ['Player Heatmaps', 'High-Intensity Sprints', 'Team Formations', 'Optional Ball Tracking'],
    badgeColor: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
  },
  {
    name: 'Basketball',
    status: 'Supported Module',
    dimensions: '28m x 15m Court',
    features: ['Paint & Perimeter Occupancy', 'Fast-Break Transitions', 'Pace / Possessions', 'Defensive Spacing'],
    badgeColor: 'border-amber-500/40 text-amber-400 bg-amber-500/10'
  },
  {
    name: 'Volleyball',
    status: 'Supported Module',
    dimensions: '18m x 9m Court',
    features: ['Front/Back Row Coverage', 'Rotation Formations', 'Court Coverage Index', 'Net Proximity'],
    badgeColor: 'border-purple-500/40 text-purple-400 bg-purple-500/10'
  },
  {
    name: 'Cricket',
    status: 'Supported Module',
    dimensions: '137m Diameter / 20.12m Pitch',
    features: ['30-Yard Circle Density', 'Bowler Run-Up Tracking', 'Boundary Patrol Coverage', 'Fielder Spatial Metrics'],
    badgeColor: 'border-blue-500/40 text-blue-400 bg-blue-500/10'
  }
];

export default function SportsSelection() {
  const [activePreviewSport, setActivePreviewSport] = useState('Kho-Kho');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Supported Multi-Sport Profiles</h1>
        <p className="text-xs text-slate-400">
          The shared computer vision engine powers detection & tracking, while sport-specific rules engines compute tailored metrics.
        </p>
      </div>

      {/* Sport Profile Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sportsProfiles.map((sport) => (
          <div
            key={sport.name}
            onClick={() => setActivePreviewSport(sport.name)}
            className={`bg-navy-900/60 border rounded-xl p-5 flex flex-col justify-between cursor-pointer transition-all shadow-lg ${
              activePreviewSport === sport.name
                ? 'border-cyan-500/60 ring-1 ring-cyan-500/40'
                : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${sport.badgeColor}`}>
                  {sport.status}
                </span>
                <span className="text-[11px] font-mono text-slate-400">{sport.dimensions}</span>
              </div>

              <h2 className="text-base font-bold text-white mb-2">{sport.name}</h2>

              <ul className="space-y-1.5 mb-6 text-xs text-slate-400">
                {sport.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePreviewSport(sport.name);
                }}
                className="flex-1 py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Preview Board</span>
              </button>
              <Link
                to="/upload"
                className="py-1.5 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
              >
                <span>Upload</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive 2D Tactical Preview */}
      <div className="pt-2">
        <TacticalPitch sport={activePreviewSport} />
      </div>
    </div>
  );
}
