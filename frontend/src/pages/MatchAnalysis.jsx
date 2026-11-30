import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Target, Layers, MapPin, Eye, Check } from 'lucide-react';

const mockTrackedPlayers = [
  { id: 1, jersey: 7, team: 'Warriors', role: 'Active Chaser', conf: 0.94, dist: '840m', speed: '18.4 km/h' },
  { id: 2, jersey: 10, team: 'Titans', role: 'Defender #1', conf: 0.91, dist: '1,120m', speed: '21.2 km/h' },
  { id: 3, jersey: 4, team: 'Titans', role: 'Defender #2', conf: 0.89, dist: '930m', speed: '19.8 km/h' },
  { id: 4, jersey: 8, team: 'Warriors', role: 'Sitting Chaser', conf: 0.96, dist: '120m', speed: '4.1 km/h' },
];

export default function MatchAnalysis() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Match Analysis • Kho-Kho</span>
          <h1 className="text-xl font-bold text-white">Warriors vs Titans (State Finals)</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showHeatmap
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-navy-900 text-slate-300 border-slate-700 hover:bg-slate-800'
            }`}
          >
            {showHeatmap ? 'Hide Court Heatmap' : 'Show Court Heatmap'}
          </button>
        </div>
      </div>

      {/* Main Analysis Video & Overlay Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <div className="aspect-video bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden flex flex-col justify-between p-4 shadow-2xl">
            {/* Simulation overlay representing CV Bounding Boxes & Trails */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40 pointer-events-none"></div>

            {/* Simulated YOLO + ByteTrack Bounding Boxes */}
            <div className="absolute top-1/4 left-1/3 border-2 border-cyan-400 bg-cyan-500/10 rounded px-2 py-1 text-[10px] font-mono text-cyan-300 shadow-lg">
              <span>#1 Chaser (94%)</span>
            </div>

            <div className="absolute top-1/3 left-1/2 border-2 border-emerald-400 bg-emerald-500/10 rounded px-2 py-1 text-[10px] font-mono text-emerald-300 shadow-lg">
              <span>#2 Defender (91%)</span>
            </div>

            {/* Heatmap overlay representation if enabled */}
            {showHeatmap && (
              <div className="absolute inset-8 border border-dashed border-cyan-500/40 bg-radial-gradient from-red-500/20 via-yellow-500/10 to-transparent pointer-events-none rounded-lg flex items-center justify-center">
                <span className="text-[11px] font-mono text-cyan-300 bg-slate-950/80 px-2 py-1 rounded border border-cyan-500/30">
                  Calibrated Court Heatmap: 27m x 16m
                </span>
              </div>
            )}

            {/* Top Viewport Header */}
            <div className="relative z-10 flex items-center justify-between text-xs text-slate-300">
              <span className="bg-slate-900/80 backdrop-blur px-2.5 py-1 rounded-md border border-slate-800 font-mono">
                Frame: 0420 / 3600 (00:14 / 02:00)
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-md font-mono text-[11px]">
                Inference: ByteTrack (29.4 FPS)
              </span>
            </div>

            {/* Bottom Controls Bar */}
            <div className="relative z-10 flex items-center justify-between bg-slate-900/90 backdrop-blur border border-slate-800 rounded-lg p-2 text-xs">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 rounded-md bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>
                <button className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400">
                  <RotateCcw className="w-4 h-4" />
                </button>
                <span className="font-mono text-slate-400 text-[11px] ml-2">00:14.00</span>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span>Model: <strong className="text-slate-200">YOLOv8n</strong></span>
                <span>•</span>
                <span>Calibrated: <strong className="text-emerald-400">Homography 4-Point</strong></span>
              </div>
            </div>
          </div>

          {/* Timeline & Key Events */}
          <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-4">
            <h3 className="text-xs font-semibold text-slate-300 mb-2">Match Event Suggestions (Requires Coach Verification)</h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800 p-2.5 rounded-lg">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-cyan-400 text-[11px]">00:14</span>
                  <span className="text-slate-200">Potential touch-out tag: Chaser #1 near Defender #2</span>
                </div>
                <button className="px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded text-[10px] font-semibold flex items-center gap-1">
                  <Check className="w-3 h-3" /> Confirm Event
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Player Tracking & Identity Mapping Panel */}
        <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Tracked Players (Multi-Object)</h3>
            <p className="text-xs text-slate-400">Persistent ByteTrack IDs & distance metrics</p>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {mockTrackedPlayers.map((player) => (
              <div
                key={player.id}
                onClick={() => setSelectedPlayer(player)}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedPlayer?.id === player.id
                    ? 'bg-cyan-500/10 border-cyan-500/40'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-slate-800 flex items-center justify-center font-mono text-[10px] text-cyan-300">
                      #{player.jersey}
                    </span>
                    <span className="font-medium text-xs text-white">{player.team}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    {(player.conf * 100).toFixed(0)}% Conf
                  </span>
                </div>

                <div className="text-[11px] text-slate-400 mb-2">{player.role}</div>

                <div className="grid grid-cols-2 gap-2 text-[10px] pt-2 border-t border-slate-800/80">
                  <div>
                    <span className="text-slate-500">Est. Distance:</span>{' '}
                    <span className="text-slate-200 font-mono">{player.dist}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Max Speed:</span>{' '}
                    <span className="text-slate-200 font-mono">{player.speed}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
