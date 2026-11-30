import React from 'react';
import { BarChart3, Shield, Users, Compass } from 'lucide-react';

export default function TeamAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Team Collective Analytics</h1>
        <p className="text-xs text-slate-400">
          Spatial field control, tactical formations, defensive lines, and team-level stamina metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-semibold text-white text-sm">Pune Warriors (Kho-Kho)</h3>
            <span className="text-xs font-mono text-cyan-400">Chasing Efficiency: 89%</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Avg Chase Turn Duration</span>
              <span className="font-mono text-white font-semibold">38.4 sec</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Pole Turn Execution Velocity</span>
              <span className="font-mono text-white font-semibold">19.2 km/h</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Central Lane Spatial Pressure</span>
              <span className="font-mono text-emerald-400 font-semibold">High (74%)</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Total Distance Run (Active Turn)</span>
              <span className="font-mono text-cyan-300 font-semibold">12,480 meters</span>
            </div>
          </div>
        </div>

        <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-semibold text-white text-sm">Mumbai Titans (Kho-Kho)</h3>
            <span className="text-xs font-mono text-cyan-400">Defense Survival: 92%</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Batch Survival Time</span>
              <span className="font-mono text-white font-semibold">4m 12s</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Zig-Zag Evasion Frequency</span>
              <span className="font-mono text-white font-semibold">28 maneuvers</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Lobby Boundary Proximity Warning</span>
              <span className="font-mono text-amber-400 font-semibold">Moderate</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Total Distance Run (Defense)</span>
              <span className="font-mono text-cyan-300 font-semibold">14,100 meters</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
