import React, { useState } from 'react';
import { Users, Search, Flame, Zap, Compass, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockPlayersData = [
  { id: 1, name: 'Rahul Shinde', sport: 'Kho-Kho', team: 'Pune Warriors', distance: 1420, avgSpeed: 14.8, maxSpeed: 23.4, activePct: 82 },
  { id: 2, name: 'Amit Patil', sport: 'Kho-Kho', team: 'Pune Warriors', distance: 1180, avgSpeed: 13.2, maxSpeed: 21.0, activePct: 76 },
  { id: 3, name: 'Vikram Joshi', sport: 'Kho-Kho', team: 'Mumbai Titans', distance: 1650, avgSpeed: 15.6, maxSpeed: 24.8, activePct: 88 },
  { id: 4, name: 'Sunil Rao', sport: 'Football', team: 'Strikers FC', distance: 8200, avgSpeed: 11.2, maxSpeed: 29.5, activePct: 70 },
  { id: 5, name: 'David Fernandez', sport: 'Football', team: 'Dynamo United', distance: 9400, avgSpeed: 12.1, maxSpeed: 31.2, activePct: 74 },
];

export default function PlayerAnalytics() {
  const [selectedSport, setSelectedSport] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = mockPlayersData.filter((p) => {
    const matchSport = selectedSport === 'All' || p.sport === selectedSport;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.team.toLowerCase().includes(search.toLowerCase());
    return matchSport && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Player Performance Analytics</h1>
        <p className="text-xs text-slate-400">
          Individual tracking telemetry: distance covered, average speed, peak burst speed, and active movement duration.
        </p>
      </div>

      {/* Comparison Chart */}
      <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-1">Top Player Distance Traveled (Meters)</h3>
        <p className="text-xs text-slate-400 mb-4">Calculated via court perspective calibration</p>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={filtered}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="distance" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Distance (m)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filter and Table */}
      <div className="bg-navy-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search athlete..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex gap-2">
            {['All', 'Kho-Kho', 'Football'].map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  selectedSport === sport
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {sport}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[11px] border-b border-slate-800">
              <tr>
                <th className="px-5 py-3 font-medium">Player</th>
                <th className="px-5 py-3 font-medium">Sport</th>
                <th className="px-5 py-3 font-medium">Team</th>
                <th className="px-5 py-3 font-medium">Total Distance</th>
                <th className="px-5 py-3 font-medium">Avg Speed</th>
                <th className="px-5 py-3 font-medium">Max Speed</th>
                <th className="px-5 py-3 font-medium">Active Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-800/30">
                  <td className="px-5 py-3 font-medium text-white">{p.name}</td>
                  <td className="px-5 py-3">
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-[11px] text-cyan-300 font-mono">
                      {p.sport}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-400">{p.team}</td>
                  <td className="px-5 py-3 font-mono text-emerald-400">{p.distance} m</td>
                  <td className="px-5 py-3 font-mono">{p.avgSpeed} km/h</td>
                  <td className="px-5 py-3 font-mono text-cyan-300">{p.maxSpeed} km/h</td>
                  <td className="px-5 py-3 font-mono">{p.activePct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
