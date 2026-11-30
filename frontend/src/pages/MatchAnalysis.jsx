import React, { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Target,
  Layers,
  MapPin,
  Eye,
  Check,
  Compass,
  Sliders,
  UserCheck,
  X,
  Sparkles
} from 'lucide-react';
import TacticalPitch from '../components/TacticalPitch';

const initialTrackedPlayers = [
  { id: 1, trackId: 1, jersey: 7, name: 'Rahul Shinde', team: 'Pune Warriors', role: 'Active Chaser', conf: 0.94, dist: '1,420 m', speed: '23.4 km/h' },
  { id: 2, trackId: 2, jersey: 10, name: 'Amit Patil', team: 'Pune Warriors', role: 'Sitting Chaser', conf: 0.96, dist: '1,180 m', speed: '21.0 km/h' },
  { id: 3, trackId: 3, jersey: 4, name: 'Vikram Joshi', team: 'Mumbai Titans', role: 'Defender #1', conf: 0.91, dist: '1,650 m', speed: '24.8 km/h' },
  { id: 4, trackId: 4, jersey: 8, name: 'Suresh Raina', team: 'Mumbai Titans', role: 'Defender #2', conf: 0.89, dist: '940 m', speed: '20.2 km/h' },
];

export default function MatchAnalysis() {
  const [activeTab, setActiveTab] = useState('video'); // 'video' | 'tactical'
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [isCalibrated, setIsCalibrated] = useState(true);
  const [players, setPlayers] = useState(initialTrackedPlayers);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [eventConfirmed, setEventConfirmed] = useState(false);

  // Calibration Modal State
  const [showCalibModal, setShowCalibModal] = useState(false);
  const [calibPoints, setCalibPoints] = useState([
    { x: 100, y: 100 },
    { x: 1000, y: 100 },
    { x: 1100, y: 700 },
    { x: 50, y: 700 },
  ]);

  // Re-identification Modal State
  const [showReidentModal, setShowReidentModal] = useState(false);
  const [reidentTarget, setReidentTarget] = useState(null);
  const [chosenPlayerName, setChosenPlayerName] = useState('');

  const handleCalibrateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/analytics/calibrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          match_id: 1,
          sport: 'Kho-Kho',
          points: calibPoints.map((p) => [p.x, p.y])
        })
      });
      if (res.ok) {
        setIsCalibrated(true);
        setShowCalibModal(false);
      }
    } catch (err) {
      console.error(err);
      setShowCalibModal(false);
    }
  };

  const handleReassignSubmit = async (e) => {
    e.preventDefault();
    if (!reidentTarget || !chosenPlayerName) return;

    setPlayers((prev) =>
      prev.map((p) => (p.id === reidentTarget.id ? { ...p, name: chosenPlayerName } : p))
    );
    setShowReidentModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Bar with Sport Info and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Match Analysis • Kho-Kho</span>
          <h1 className="text-xl font-bold text-white">Pune Warriors vs Mumbai Titans (Championship Finals)</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Toggle */}
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-lg flex items-center">
            <button
              onClick={() => setActiveTab('video')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                activeTab === 'video' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Camera Video
            </button>
            <button
              onClick={() => setActiveTab('tactical')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'tactical' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              2D Tactical Board
            </button>
          </div>

          <button
            onClick={() => setShowCalibModal(true)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>Court Calibration</span>
          </button>

          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showHeatmap
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-navy-900 text-slate-300 border-slate-700 hover:bg-slate-800'
            }`}
          >
            {showHeatmap ? 'Hide Heatmap' : 'Show Heatmap'}
          </button>
        </div>
      </div>

      {/* Main Analysis Display: Video or 2D Tactical Pitch */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {activeTab === 'video' ? (
            <div className="aspect-video bg-slate-950 border border-slate-800 rounded-2xl relative overflow-hidden flex flex-col justify-between p-4 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40 pointer-events-none"></div>

              {/* Simulated YOLO + ByteTrack Bounding Boxes */}
              <div className="absolute top-1/4 left-1/3 border-2 border-cyan-400 bg-cyan-500/10 rounded px-2 py-1 text-[10px] font-mono text-cyan-300 shadow-lg">
                <span>#7 Chaser (94%)</span>
              </div>

              <div className="absolute top-1/3 left-1/2 border-2 border-emerald-400 bg-emerald-500/10 rounded px-2 py-1 text-[10px] font-mono text-emerald-300 shadow-lg">
                <span>#4 Defender (91%)</span>
              </div>

              {/* Heatmap overlay if enabled */}
              {showHeatmap && (
                <div className="absolute inset-8 border border-dashed border-cyan-500/40 bg-gradient-to-tr from-rose-500/20 via-amber-500/10 to-transparent pointer-events-none rounded-lg flex items-center justify-center">
                  <span className="text-[11px] font-mono text-cyan-300 bg-slate-950/80 px-2.5 py-1 rounded border border-cyan-500/30">
                    Calibrated Spatial Density: 27m x 16m
                  </span>
                </div>
              )}

              {/* Top Viewport Header */}
              <div className="relative z-10 flex items-center justify-between text-xs text-slate-300">
                <span className="bg-slate-900/80 backdrop-blur px-2.5 py-1 rounded-md border border-slate-800 font-mono">
                  Frame: 0420 / 3600 (00:14 / 02:00)
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-md font-mono text-[11px]">
                  YOLOv8 + ByteTrack (29.4 FPS)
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
                  <span>Court Scale: <strong className="text-emerald-400">{isCalibrated ? '27m x 16m Calibrated' : 'Pixel Approximation'}</strong></span>
                </div>
              </div>
            </div>
          ) : (
            <TacticalPitch sport="Kho-Kho" />
          )}

          {/* Timeline & Key Events */}
          <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-4">
            <h3 className="text-xs font-semibold text-slate-300 mb-2">Match Event Suggestions (Coach Verification Protocol)</h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800 p-2.5 rounded-lg">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-cyan-400 text-[11px]">00:14</span>
                  <span className="text-slate-200">
                    Potential touch-out tag: Active Chaser #7 (Rahul Shinde) near Defender #4 (Vikram Joshi)
                  </span>
                </div>

                {eventConfirmed ? (
                  <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded text-[10px] font-semibold flex items-center gap-1">
                    <Check className="w-3 h-3" /> Coach Confirmed
                  </span>
                ) : (
                  <button
                    onClick={() => setEventConfirmed(true)}
                    className="px-2.5 py-1 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded text-[10px] font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Check className="w-3 h-3" /> Confirm Tag Event
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Player Tracking & Identity Mapping Panel */}
        <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Tracked Athletes</h3>
              <p className="text-xs text-slate-400">Persistent IDs & physical telemetry</p>
            </div>
            <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-cyan-400 font-mono">
              Phase 5 Identity Mgmt
            </span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {players.map((player) => (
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
                    <span className="font-medium text-xs text-white">{player.name}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setReidentTarget(player);
                      setChosenPlayerName(player.name);
                      setShowReidentModal(true);
                    }}
                    className="text-[10px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 bg-cyan-500/10 px-1.5 py-0.5 rounded"
                  >
                    <UserCheck className="w-3 h-3" /> Re-ID
                  </button>
                </div>

                <div className="text-[11px] text-slate-400 mb-2">
                  <span>{player.team}</span> • <span className="text-slate-300">{player.role}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px] pt-2 border-t border-slate-800/80">
                  <div>
                    <span className="text-slate-500">Calibrated Distance:</span>{' '}
                    <span className="text-emerald-400 font-mono font-semibold">{player.dist}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Max Velocity:</span>{' '}
                    <span className="text-cyan-300 font-mono font-semibold">{player.speed}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4-Point Court Calibration Modal */}
      {showCalibModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">4-Point Court Homography Calibration</h3>
                <p className="text-xs text-slate-400">Map camera coordinates into physical standard meters</p>
              </div>
              <button onClick={() => setShowCalibModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCalibrateSubmit} className="space-y-4 text-xs">
              <p className="text-slate-300">
                Corner markers define the perspective transformation matrix:
              </p>

              <div className="grid grid-cols-2 gap-3">
                {calibPoints.map((pt, i) => (
                  <div key={i} className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1.5">
                    <span className="font-semibold text-slate-300 block">Corner {i + 1} (X, Y)</span>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={pt.x}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value) || 0;
                          setCalibPoints((pts) => pts.map((p, idx) => (idx === i ? { ...p, x: val } : p)));
                        }}
                        className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white font-mono"
                      />
                      <input
                        type="number"
                        value={pt.y}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value) || 0;
                          setCalibPoints((pts) => pts.map((p, idx) => (idx === i ? { ...p, y: val } : p)));
                        }}
                        className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-white font-mono"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                Standard Kho-Kho dimensions applied: <strong>27.0m Length x 16.0m Width</strong>. Quality score: <strong>0.95</strong>.
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCalibModal(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold"
                >
                  Save & Apply Homography
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manual Player Re-identification Modal */}
      {showReidentModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-navy-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Manual Player Identity Correction</h3>
                <p className="text-xs text-slate-400">Re-assign computer vision track ID to confirmed athlete</p>
              </div>
              <button onClick={() => setShowReidentModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleReassignSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Tracked Athlete ID</label>
                <input
                  type="text"
                  value={`Track #${reidentTarget?.trackId} (${reidentTarget?.role})`}
                  disabled
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-400"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Assign Confirmed Athlete Name</label>
                <input
                  type="text"
                  value={chosenPlayerName}
                  onChange={(e) => setChosenPlayerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReidentModal(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold"
                >
                  Confirm Identity Mapping
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
